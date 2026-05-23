'use client';
import { use } from 'react';
import Link from 'next/link';
import { ChevronLeft, ExternalLink, Heart, Eye, GitBranch, Rocket } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_PROJECTS } from '@/lib/mock-data';

export default function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const project = MOCK_PROJECTS.find(p => p.id === resolvedParams.id) || MOCK_PROJECTS[0];

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary border-b border-default min-h-[50vh]">
        <div className="container">
          <Link href="/projects" className="flex items-center gap-2 text-sm text-muted hover:text-primary mb-6" style={{ display: 'inline-flex' }}>
            <ChevronLeft size={16} /> Back to Projects
          </Link>
          
          <div className="flex justify-between items-start flex-wrap gap-6" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 600px' }}>
              <div className="flex gap-2 mb-4" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <div className="badge badge-blue">{project.domain}</div>
                {project.status === 'featured' && <div className="badge badge-success">FEATURED</div>}
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
              <p className="text-xl text-secondary mb-6">{project.description}</p>
              <p className="text-muted mb-8" style={{ maxWidth: 760, lineHeight: 1.8 }}>
                {project.longDescription || project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8" style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {project.techStack.map(tech => (
                  <span key={tech} className="chip">{tech}</span>
                ))}
              </div>

              <div className="flex gap-4" style={{ display: 'flex', gap: 'var(--space-4)' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <GitBranch size={18} /> View Source
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
              </div>
            </div>

            <div className="card" style={{ width: '340px' }}>
              <h3 className="font-bold mb-4">Project Snapshot</h3>
              <div className="flex justify-between mb-4 text-sm" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Likes</span>
                <span className="font-semibold flex items-center gap-1" style={{ display: 'flex', alignItems: 'center' }}><Heart size={14} className="text-error" /> {project.likes}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Views</span>
                <span className="font-semibold flex items-center gap-1" style={{ display: 'flex', alignItems: 'center' }}><Eye size={14} /> {project.views}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Submitted</span>
                <span className="font-semibold">{new Date(project.submittedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Built for</span>
                <span className="font-semibold">{project.event || 'Club showcase'}</span>
              </div>
              
              <div className="divider" style={{ margin: 'var(--space-4) 0' }} />
              
              <h3 className="font-bold mb-4">Team</h3>
              <p className="text-xs text-muted mb-4">Who built it and what they handled.</p>
              <div className="flex-col gap-3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {project.team.map((member, i) => (
                  <div key={i} className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div className="avatar avatar-md">{member.name.charAt(0)}</div>
                    <div>
                      <div className="font-semibold text-sm">{member.name}</div>
                      <div className="text-xs text-muted">{member.role}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="divider" style={{ margin: 'var(--space-4) 0' }} />
              <div className="flex-col gap-3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-primary" style={{ display: 'inline-flex' }}>
                    <GitBranch size={14} /> Source repo
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-primary" style={{ display: 'inline-flex' }}>
                    <Rocket size={14} /> Deployed app
                  </a>
                )}
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-primary" style={{ display: 'inline-flex' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  Team LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-4xl" style={{ margin: '0 auto', maxWidth: '896px' }}>
          <h2 className="text-2xl font-bold mb-6">About the Project</h2>
          <div className="prose text-secondary leading-relaxed" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
            <p className="mb-6">
              This project was built to solve a common problem faced by many students. We noticed that tracking progress and maintaining a consistent schedule can be difficult when managing multiple courses.
            </p>
            <p className="mb-6">
              By leveraging modern web technologies, we were able to create a highly responsive and intuitive application that simplifies the user experience. The backend is built to scale, handling thousands of concurrent requests efficiently.
            </p>
            <h3 className="text-xl font-bold mt-8 mb-4 text-primary">Why we built it</h3>
            <p className="mb-6">
              The team wanted something that felt useful to students immediately, so the focus was on clarity, fast onboarding, and a workflow that could actually be maintained after launch.
            </p>
            <h3 className="text-xl font-bold mt-8 mb-4 text-primary">What makes it work</h3>
            <ul className="mb-6" style={{ listStyleType: 'disc', paddingLeft: 'var(--space-6)' }}>
              <li className="mb-2">Clear roles for each team member so the project stayed organized.</li>
              <li className="mb-2">Deploy-first thinking with source, live app, and documentation links.</li>
              <li className="mb-2">A structure that supports future contributors instead of locking them out.</li>
            </ul>
            <h3 className="text-xl font-bold mt-8 mb-4 text-primary">Challenges Faced</h3>
            <ul className="mb-6" style={{ listStyleType: 'disc', paddingLeft: 'var(--space-6)' }}>
              <li className="mb-2">Integrating real-time data synchronization across multiple devices.</li>
              <li className="mb-2">Optimizing database queries to ensure minimal load times.</li>
              <li className="mb-2">Designing an accessible and inclusive user interface.</li>
            </ul>
            <h3 className="text-xl font-bold mt-8 mb-4 text-primary">Future Enhancements</h3>
            <p>
              We plan to introduce AI-driven recommendations, richer analytics, and mobile applications for iOS and Android in the coming months.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
