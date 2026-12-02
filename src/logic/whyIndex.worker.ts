import { buildWhyIndex } from './whyIndex';

// Builds the why-note lookup off the main thread: it replays thousands of moves, which froze the screen on phones.
postMessage(buildWhyIndex());
