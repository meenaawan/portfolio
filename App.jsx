import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import SEOCaseStudy from './components/SEOCaseStudy';
import GrowthJourney from './components/GrowthJourney';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ProjectModal from './components/ProjectModal';
import { featuredProject } from './data/portfolioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(featuredProject);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setProjectModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-blue selection:text-white">
      
      {/* 1. Cinematic Loading Screen */}
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}

      {/* 2. Sticky Glass Navigation */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* 3. Main Content Sections */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects onOpenProjectModal={handleOpenProject} />
        <SEOCaseStudy />
        <GrowthJourney />
        <WhyWorkWithMe />
        <ResumeSection onOpenResume={() => setResumeModalOpen(true)} />
        <Contact />
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Modals */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      <ProjectModal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        project={selectedProject}
      />
    </div>
  );
}
