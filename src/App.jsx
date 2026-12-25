import React from 'react';
import { ProfileProvider } from './context/ProfileContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { EditProfileModal } from './components/EditProfileModal';
import { AssetPreviewModal } from './components/AssetPreviewModal';
import { Toast } from './components/Toast';
import { ScrollProgress } from './components/ScrollProgress';
import { Reveal } from './components/Reveal';

export function App() {
  return (
    <ProfileProvider>
      <ScrollProgress />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Ambient deep-dark atmosphere */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb--one" />
        <div className="ambient-orb ambient-orb--two" />
        <div className="ambient-orb ambient-orb--three" />
        <div className="ambient-grid" />
      </div>

      <div className="app-shell">
        <Navbar />

        <main id="main-content">
          <Hero />
          <Reveal variant="divider" className="section-divider" />
          <About />
          <Reveal variant="divider" className="section-divider" />
          <Skills />
          <Reveal variant="divider" className="section-divider" />
          <Projects />
          <Reveal variant="divider" className="section-divider" />
          <Education />
          <Reveal variant="divider" className="section-divider" />
          <Resume />
          <Reveal variant="divider" className="section-divider" />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Persistent Edit Profile Dashboard, Lightboxes & Toast */}
      <EditProfileModal />
      <AssetPreviewModal />
      <Toast />
    </ProfileProvider>
  );
}

export default App;
