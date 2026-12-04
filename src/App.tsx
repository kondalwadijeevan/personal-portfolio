import { lazy, Suspense, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { viewerProfiles, type Project, type SectionId, type ViewerId } from './data/portfolio';
import { useReducedMotion } from './hooks/useMedia';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import About from './components/About';
import Achievements from './components/Achievements';
import CustomCursor from './components/CustomCursor';
import FinalCTA from './components/FinalCTA';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import OpeningSequence from './components/OpeningSequence';
import Originals from './components/Originals';
import ProfileSelector from './components/ProfileSelector';
import Seasons from './components/Seasons';
import Skills from './components/Skills';

const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

type Stage = 'opening' | 'profile' | 'home';

export default function App() {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<Stage>('opening');
  const [viewer, setViewer] = useState<ViewerId>('recruiter');
  const [intro, setIntro] = useState(false);
  const [resume, setResume] = useState(false);
  const [project, setProject] = useState<Project | null>(null);

  useSmoothScroll(stage === 'home' && !reduced);

  const order = useMemo<SectionId[]>(() => (viewerProfiles.find((p) => p.id === viewer) ?? viewerProfiles[0]).order, [viewer]);

  const sections: Record<SectionId, JSX.Element> = {
    about: <About key="about" />,
    journey: <Seasons key="journey" />,
    projects: <Originals key="projects" onOpen={setProject} />,
    skills: <Skills key="skills" />,
    achievements: <Achievements key="achievements" />,
  };

  return (
    <div className="grain">
      <CustomCursor />
      <AnimatePresence>
        {stage === 'opening' && <OpeningSequence key="opening" onDone={() => setStage('profile')} />}
        {stage === 'profile' && (
          <ProfileSelector
            key="profile"
            onSelect={(id) => {
              setViewer(id);
              setStage('home');
            }}
          />
        )}
      </AnimatePresence>

      {stage === 'home' && (
        <>
          <Navbar order={order} viewer={viewer} onViewer={setViewer} onResume={() => setResume(true)} />
          <main>
            <Hero onPlay={() => setIntro(true)} onResume={() => setResume(true)} />
            {order.map((s) => sections[s])}
            <FinalCTA onResume={() => setResume(true)} />
          </main>
        </>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{intro && <PlayIntro key="intro" onClose={() => setIntro(false)} />}</AnimatePresence>
        <AnimatePresence>{project && <ProjectModal key={project.id} project={project} onClose={() => setProject(null)} />}</AnimatePresence>
        <AnimatePresence>{resume && <ResumeModal key="resume" onClose={() => setResume(false)} />}</AnimatePresence>
      </Suspense>
    </div>
  );
}
