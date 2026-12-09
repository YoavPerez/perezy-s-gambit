import { Suspense, lazy } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { TopBar } from './components/ui';
import ErrorBoundary, { ScreenLoading } from './components/ErrorBoundary';
import Home from './screens/Home';

// Home loads with the app; every other screen is fetched the first time it's opened, so start-up stays quick.
const OpeningScreen = lazy(() => import('./screens/OpeningScreen'));
const LessonScreen = lazy(() => import('./screens/LessonScreen'));
const QuizScreen = lazy(() => import('./screens/QuizScreen'));
const ReviewScreen = lazy(() => import('./screens/ReviewScreen'));
const PlayScreen = lazy(() => import('./screens/PlayScreen'));
const DrillScreen = lazy(() => import('./screens/DrillScreen'));
const ProfileScreen = lazy(() => import('./screens/ProfileScreen'));
const GamesScreen = lazy(() => import('./screens/GamesScreen'));
const GameReviewScreen = lazy(() => import('./screens/GameReviewScreen'));

export default function App() {
  return (
    <HashRouter>
      <TopBar />
      <main className="pb-16">
        <Screens />
      </main>
    </HashRouter>
  );
}

function Screens() {
  // A new screen gets a fresh error boundary, so leaving a crashed screen clears the error.
  const { pathname } = useLocation();
  return (
    <ErrorBoundary key={pathname}>
      <Suspense fallback={<ScreenLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/opening/:openingId" element={<OpeningScreen />} />
          <Route path="/lesson/:lessonId" element={<LessonScreen />} />
          <Route path="/quiz/:openingId/:tier" element={<QuizScreen />} />
          <Route path="/review" element={<ReviewScreen />} />
          <Route path="/play" element={<PlayScreen />} />
          <Route path="/drill/:mode" element={<DrillScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/games" element={<GamesScreen />} />
          <Route path="/games/:gameId" element={<GameReviewScreen />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
