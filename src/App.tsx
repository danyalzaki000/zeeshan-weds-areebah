import React, { useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { SCREEN_ORDER, ScreenId } from './data/invitation';
import { BackdropWatermark } from './components/BotanicalMotifs';
import { AmbientPetals } from './components/AmbientPetals';
import { StationeryFrame } from './components/StationeryFrame';
import { ChapterSweepTransition } from './components/ChapterSweepTransition';
import { BackgroundMusic } from './components/BackgroundMusic';
import { CoverPage } from './pages/CoverPage';
import { WelcomePage } from './pages/WelcomePage';
import { NikahPage } from './pages/NikahPage';
import { WalimaPage } from './pages/WalimaPage';
import { FinalWelcomePage } from './pages/FinalWelcomePage';
import { EndCardPage } from './pages/EndCardPage';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('cover');
  const [direction, setDirection] = useState<number>(1);
  const [nikahScratched, setNikahScratched] = useState<boolean>(false);
  const [sweepingToWelcome, setSweepingToWelcome] = useState<boolean>(false);

  const navigateTo = useCallback(
    (target: ScreenId) => {
      const currIdx = SCREEN_ORDER.indexOf(currentScreen);
      const nextIdx = SCREEN_ORDER.indexOf(target);
      setDirection(nextIdx >= currIdx ? 1 : -1);
      setCurrentScreen(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentScreen]
  );

  // Trigger the 3-second left-to-right "N & T" transition when moving from Cover -> Welcome
  const handleCoverOpenStart = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setSweepingToWelcome(true);

    const swapAt = prefersReduced ? 200 : 1400;
    const endAt = prefersReduced ? 550 : 3050;

    setTimeout(() => {
      setDirection(1);
      setCurrentScreen('welcome');
    }, swapAt);

    setTimeout(() => {
      setSweepingToWelcome(false);
    }, endAt);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'cover':
        return <CoverPage onOpenStart={handleCoverOpenStart} />;
      case 'welcome':
        return <WelcomePage onNext={() => navigateTo('nikah')} />;
      case 'nikah':
        return (
          <NikahPage
            isScratched={nikahScratched}
            onScratchReveal={() => setNikahScratched(true)}
            onBack={() => navigateTo('welcome')}
            onNext={() => navigateTo('walima')}
          />
        );
      case 'walima':
        return (
          <WalimaPage
            onBack={() => navigateTo('nikah')}
            onNext={() => navigateTo('final-welcome')}
          />
        );
      case 'final-welcome':
        return (
          <FinalWelcomePage
            onBack={() => navigateTo('walima')}
            onNext={() => navigateTo('end-card')}
          />
        );
      case 'end-card':
        return (
          <EndCardPage
            onBack={() => navigateTo('final-welcome')}
            onReplay={() => navigateTo('cover')}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        id="app"
        className="relative min-h-dvh w-full flex items-center justify-center px-3 py-3 sm:px-6 sm:py-6 overflow-x-hidden"
      >
        {/* Ambient corner botanical watermarks */}
        <BackdropWatermark className="fixed -top-12 -left-10 w-44 h-44 sm:w-56 sm:h-56 -rotate-[25deg]" />
        <BackdropWatermark className="fixed -bottom-16 -right-9 w-44 h-44 sm:w-56 sm:h-56 rotate-[25deg]" />

        {/* Rose petals from all directions on initial cover load + gentle ambient drift */}
        <AmbientPetals showCoverBurst={currentScreen === 'cover'} />

        {/* Background instrumental music (loops 0:00 – 1:05) */}
        <BackgroundMusic />

        {/* 3-second left-to-right "N & T" transition from Cover to Welcome */}
        <ChapterSweepTransition active={sweepingToWelcome} />

        {/* 3D Perspective Stationery Stage */}
        <div className="card-stage relative z-10 w-full flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <StationeryFrame pageKey={currentScreen} direction={direction}>
              {renderScreen()}
            </StationeryFrame>
          </AnimatePresence>
        </div>
      </main>
    </MotionConfig>
  );
};

export default App;
