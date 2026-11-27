import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectPortfolio } from './components/ProjectPortfolio';
import { AboutFounder } from './components/AboutFounder';
import { TechnicalSkills } from './components/TechnicalSkills';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ServicesSection } from './components/ServicesSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { InteractiveCV } from './components/InteractiveCV';
import { InteractiveLiveBackground } from './components/InteractiveLiveBackground';
import { LowerSectionLiveWallpaper } from './components/LowerSectionLiveWallpaper';
import { ScrollReveal } from './components/ScrollReveal';
import { MotionMarquee } from './components/MotionMarquee';
import { PROJECTS_DATA, FOUNDER_INFO } from './data/cvData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectedProject = PROJECTS_DATA.find((p) => p.id === selectedProjectId) || null;

  const handleSelectService = (serviceTitle: string) => {
    const cleanPhone = FOUNDER_INFO.phone.replace(/\D/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi Divine Favour, I would like to inquire about ${serviceTitle}.`)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans antialiased selection:bg-red-600 selection:text-white relative overflow-x-hidden">
      {/* Live Interactive Background Wallpaper (Movement + Cursor Reaction) */}
      <InteractiveLiveBackground />

      {/* Foreground Content */}
      <div className="relative z-10">
        {/* Header Navigation Bar */}
        <Header
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenCvModal={() => setIsCvModalOpen(true)}
        />

        {/* Main Page Content with Scroll Reveal Animations */}
        <main>
          {/* 1. Hero Section */}
          <ScrollReveal animation="fade-up" duration={800}>
            <Hero
              onNavigate={handleNavigate}
              onOpenCvModal={() => setIsCvModalOpen(true)}
            />
          </ScrollReveal>

          {/* Continuous Motion Studio Marquee Ticker */}
          <MotionMarquee />

          {/* LOWER APP SECTIONS WITH LIQUID CRIMSON LIVE WALLPAPER (FROM PROJECT PORTFOLIO DOWN) */}
          <LowerSectionLiveWallpaper>
            {/* 2. Reusable Project Portfolio with Left/Right In Animations */}
            <ProjectPortfolio
              onSelectProject={(id) => setSelectedProjectId(id)}
            />

            {/* 3. About the Founder */}
            <ScrollReveal animation="fade-up" duration={700}>
              <AboutFounder />
            </ScrollReveal>

            {/* 4. Technical Skills Matrix */}
            <ScrollReveal animation="fade-up" duration={700}>
              <TechnicalSkills />
            </ScrollReveal>

            {/* 5. Career Experience Timeline */}
            <ScrollReveal animation="fade-up" duration={700}>
              <ExperienceTimeline />
            </ScrollReveal>

            {/* 8. Engineering Services */}
            <ScrollReveal animation="fade-up" duration={700}>
              <ServicesSection onSelectService={handleSelectService} />
            </ScrollReveal>

            {/* Footer */}
            <Footer
              onNavigate={handleNavigate}
              onOpenCvModal={() => setIsCvModalOpen(true)}
            />
          </LowerSectionLiveWallpaper>
        </main>
      </div>

      {/* Floating WhatsApp Quick Connect Button */}
      <FloatingWhatsAppButton />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />

      {isCvModalOpen && (
        <InteractiveCV
          isOpenModal={true}
          onCloseModal={() => setIsCvModalOpen(false)}
        />
      )}
    </div>
  );
}
