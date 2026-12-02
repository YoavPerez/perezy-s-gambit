// Publishes an update to GitHub Releases (see README "Updates").
//   npm run ota:publish   web-code patch: build, zip dist/, release "web-v<version>" with latest.json
//   npm run apk:publish   native change: also builds the APK and releases it as "apk-v<versionCode>" first
// Needs package.json "ota.repo" ("owner/repo") and a GITHUB_TOKEN env var with Contents read/write on that repo.
import { execFileSync, execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const repo = pkg.ota?.repo;
const token = process.env.GITHUB_TOKEN;
const withApk = process.argv.includes('--apk');
const version = pkg.version;
const versionCode = Number(readFileSync(join(root, 'android/app/build.gradle'), 'utf8').match(/versionCode\s+(\d+)/)[1]);

const fail = (msg) => {
  console.error(`\n✗ ${msg}\n`);
  process.exit(1);
};
if (!repo) fail('Set "ota": { "repo": "<github-user>/<repo>" } in package.json.');
if (!process.env.FEEDBACK_TOKEN) {
  console.warn('\n! FEEDBACK_TOKEN is not set: "Suggest a fix" in this build will open GitHub instead of sending directly.\n');
}
if (!token) fail('Set the GITHUB_TOKEN environment variable (a GitHub token with Contents read/write on the repo).');

const api = async (path, opts = {}) => {
  const url = path.startsWith('http') ? path : `https://api.github.com/repos/${repo}${path}`;
  const init = { ...opts, headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', ...opts.headers } };
  // GitHub closes idle connections during the long APK build; Node then fails once on the reused one, so retry.
  let res;
  for (let attempt = 1; ; attempt++) {
    try {
      res = await fetch(url, init);
      break;
    } catch (e) {
      if (attempt >= 3) throw e;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
  if (!res.ok && res.status !== 404) fail(`GitHub ${opts.method ?? 'GET'} ${path}: ${res.status} ${await res.text()}`);
  return res.status === 404 ? null : res.json();
};

const run = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: 'inherit' });

// Uploads go through curl: Node 18's fetch fails with EPIPE on large uploads to uploads.github.com.
// The token is passed on stdin so it never shows up in the process list.
function upload(uploadUrl, file, label, type) {
  const url = uploadUrl.replace(/\{.*\}$/, `?name=${encodeURIComponent(label)}`);
  const out = execFileSync(
    'curl',
    ['-sS', '-X', 'POST', '-H', '@-', '-H', `Content-Type: ${type}`, '--data-binary', `@${file}`, url],
    { input: `Authorization: Bearer ${token}\n`, maxBuffer: 1 << 24 },
  );
  const res = JSON.parse(out.toString());
  if (res.state !== 'uploaded') fail(`Upload of ${label} failed: ${out}`);
  console.log(`  uploaded ${label}`);
}

/** Creates the release (or reuses one a failed run left behind) and uploads whichever assets it's missing. */
async function release(tag, name, latest, assets) {
  const rel =
    (await api(`/releases/tags/${tag}`)) ??
    (await api('/releases', { method: 'POST', body: JSON.stringify({ tag_name: tag, name, make_latest: latest ? 'true' : 'false' }) }));
  const have = new Set(rel.assets.map((a) => a.name));
  for (const [file, label, type] of assets) if (!have.has(label)) upload(rel.upload_url, file, label, type);
  if (latest) await api(`/releases/${rel.id}`, { method: 'PATCH', body: JSON.stringify({ make_latest: 'true' }) });
  return rel;
}

// GitHub can't make releases in an empty repo, so give a brand-new one a README first.
const repoInfo = await api('');
if (!repoInfo) fail(`Repo ${repo} not found, or the token can't see it.`);
if (repoInfo.size === 0 && !(await api('/contents/README.md'))) {
  const text = "# Perezy's Gambit\n\nApp releases: the latest APK and over-the-air updates are under Releases.\n";
  await api('/contents/README.md', {
    method: 'PUT',
    body: JSON.stringify({ message: 'Add README', content: Buffer.from(text).toString('base64') }),
  });
}

const webTag = `web-v${version}`;
const apkTag = `apk-v${versionCode}`;
const apkName = 'perezys-gambit.apk';
if (await api(`/releases/tags/${webTag}`)) fail(`Version ${version} is already published. Bump it first: npm version patch`);

const out = join(root, 'release');
rmSync(out, { recursive: true, force: true });
mkdirSync(out);

const apkRelease = await api(`/releases/tags/${apkTag}`);
if (withApk && apkRelease?.assets.some((a) => a.name === apkName)) {
  fail(`APK versionCode ${versionCode} is already published. Bump versionCode in android/app/build.gradle.`);
}
if (withApk) {
  run('npm run android:apk');
  await release(apkTag, `App ${versionCode} (APK)`, false, [
    [join(root, 'android/app/build/outputs/apk/debug/app-debug.apk'), apkName, 'application/vnd.android.package-archive'],
  ]);
} else {
  run('npm run build');
  if (!apkRelease) {
    console.warn(`\n! No ${apkTag} release yet. If this versionCode's APK isn't published, run npm run apk:publish instead.\n`);
  }
}

const zip = join(out, `bundle-${version}.zip`);
run(`zip -qr "${zip}" .`, join(root, 'dist'));
const manifest = {
  version,
  url: `https://github.com/${repo}/releases/download/${webTag}/bundle-${version}.zip`,
  minNativeVersion: versionCode,
  apkUrl: `https://github.com/${repo}/releases/download/${apkTag}/${apkName}`,
  // The updater plugin refuses bundles without a SHA-256 checksum of the zip.
  checksum: createHash('sha256').update(readFileSync(zip)).digest('hex'),
};
writeFileSync(join(out, 'latest.json'), JSON.stringify(manifest, null, 2));
// The newest release also carries the current APK, so .../releases/latest/download/perezys-gambit.apk always works.
const apkCopy = join(out, apkName);
execFileSync('curl', ['-sSfL', '-o', apkCopy, manifest.apkUrl]);
await release(webTag, `Update ${version}`, true, [
  [zip, `bundle-${version}.zip`, 'application/zip'],
  [join(out, 'latest.json'), 'latest.json', 'application/json'],
  [apkCopy, apkName, 'application/vnd.android.package-archive'],
]);
console.log(`\n✓ Published ${version}. Installed apps pick it up on their next launch (applies the launch after).`);
