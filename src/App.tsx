/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Capabilities} from './components/Capabilities';
import {CaseStudyModal} from './components/CaseStudyModal';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import {Testimonials} from './components/Testimonials';
import type {PortfolioProject, ProjectScope} from './data/agencyData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [contactScope, setContactScope] = useState<ProjectScope>('Web Application');
  const [prefillNote, setPrefillNote] = useState('');

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectScope = (scope: ProjectScope) => {
    setContactScope(scope);
    setPrefillNote(`Interested in scoping a ${scope.toLowerCase()} engagement.`);
    scrollToContact();
  };

  const handleRequestSimilar = (scope: ProjectScope, projectTitle: string) => {
    setSelectedProject(null);
    setContactScope(scope);
    setPrefillNote(
      `We are planning a project with similar requirements to ${projectTitle}.`,
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onStartProject={scrollToContact} />

      <main className="flex-1">
        <Hero onScheduleCall={scrollToContact} />
        <Capabilities onSelectScope={handleSelectScope} />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <Testimonials onOpenProject={setSelectedProject} />
        <ContactSection
          selectedScope={contactScope}
          prefillNote={prefillNote}
          onScopeChange={setContactScope}
        />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
