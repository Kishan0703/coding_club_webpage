'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, Eye, Filter, ArrowRight, Link2, Code2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_PROJECTS } from '@/lib/mock-data';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  
  const domains = ['All', 'Web Dev', 'AI/ML', 'App Dev', 'Cybersecurity', 'Open Source'];

  const filteredProjects = MOCK_PROJECTS.filter(p => {
    const matchesFilter = filter === 'All' || p.domain === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase()) ||
                          p.techStack.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch && p.status !== 'rejected';
  });

  const featuredProjects = filteredProjects.filter(p => p.status === 'featured');
  const otherProjects = filteredProjects.filter(p => p.status !== 'featured');

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary border-b border-default">
        <div className="container">
          <div className="flex items-end justify-between mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
            <div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>PROJECTS</h1>
              <p className="text-lg text-muted mt-2">Innovative projects built by our members, with the full story behind each build.</p>
            </div>
            <Link href="/projects/submit" className="btn btn-primary btn-lg">Submit Your Project</Link>
          </div>

          <div className="grid-3 mb-8" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <Code2 size={18} className="mb-2" />
              <div className="font-semibold">Readable stories</div>
              <p className="text-sm text-muted">Every project now has a proper write-up, not just a title card.</p>
            </div>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <Link2 size={18} className="mb-2" />
              <div className="font-semibold">Useful links</div>
              <p className="text-sm text-muted">Source, demo, and team links are surfaced where they matter.</p>
            </div>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <ArrowRight size={18} className="mb-2" />
              <div className="font-semibold">Better details</div>
              <p className="text-sm text-muted">The detail view now shows who built it, why it exists, and what came next.</p>
            </div>
          </div>

          <div className="flex-col gap-4" style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <div className="search-bar w-full max-w-2xl">
              <Search size={18} className="text-muted" />
              <input 
                type="text" 
                placeholder="Search by title, description, or tech stack..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-chips">
              {domains.map(d => (
                <div 
                  key={d} 
                  className={`chip ${filter === d ? 'active' : ''}`}
                  onClick={() => setFilter(d)}
                >
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {featuredProjects.length > 0 && filter === 'All' && search === '' && (
            <div className="mb-16" style={{ marginBottom: 'var(--space-16)' }}>
              <h2 className="section-title mb-6">Featured Projects</h2>
              <div className="grid-2">
                {featuredProjects.map(project => (
                  <div key={project.id} className="card flex flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="flex justify-between items-start mb-4" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div className="badge badge-blue">{project.domain}</div>
                      <div className="badge badge-success text-xs">FEATURED</div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted mb-6 flex-1" style={{ flex: 1 }}>{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                      {project.techStack.map(tech => <span key={tech} className="chip">{tech}</span>)}
                    </div>

                    <div className="divider" style={{ margin: 'var(--space-4) 0' }} />

                    <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div className="flex" style={{ display: 'flex' }}>
                        {project.team.map((member, i) => (
                          <div key={member.userId} className="avatar avatar-sm border-2 border-card" style={{ marginLeft: i > 0 ? -10 : 0, border: '2px solid var(--bg-card-solid)', zIndex: 10 - i }}>
                            {member.name.charAt(0)}
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-4" style={{ display: 'flex', gap: 'var(--space-4)' }}>
                        <Link href={`/projects/${project.id}`} className="btn btn-secondary btn-sm">View Details <ArrowRight size={14} /></Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-6" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-6)' }}>
            <h2 className="text-2xl font-bold">All Projects</h2>
            <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <Filter size={16} /> Sort by: Latest
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">{'< />'}</div>
              <div className="empty-state-title">No projects found</div>
              <div className="empty-state-desc">Try adjusting your filters or search query.</div>
            </div>
          ) : (
            <div className="grid-3">
              {(filter === 'All' && search === '' ? otherProjects : filteredProjects).map(project => (
                <div key={project.id} className="card flex flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="badge badge-outline mb-3 w-fit" style={{ width: 'fit-content' }}>{project.domain}</div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted mb-4 flex-1 line-clamp-2" style={{ flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {project.techStack.slice(0, 3).map(tech => <span key={tech} className="badge badge-muted text-xs" style={{ fontSize: '0.65rem' }}>{tech}</span>)}
                    {project.techStack.length > 3 && <span className="badge badge-muted text-xs" style={{ fontSize: '0.65rem' }}>+{project.techStack.length - 3}</span>}
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-default" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-default)' }}>
                    <div className="flex" style={{ display: 'flex' }}>
                      {project.team.slice(0, 3).map((member, i) => (
                        <div key={member.userId} className="avatar avatar-sm border-2 border-card" style={{ marginLeft: i > 0 ? -10 : 0, border: '2px solid var(--bg-card-solid)', zIndex: 10 - i, width: 28, height: 28, fontSize: '0.65rem' }}>
                          {member.name.charAt(0)}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3 text-xs text-muted" style={{ display: 'flex', gap: 'var(--space-3)' }}>
                      <span className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Heart size={14} /> {project.likes}</span>
                      <span className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={14} /> {project.views}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Link href={`/projects/${project.id}`} className="btn btn-primary w-full">View Details <ArrowRight size={14} /></Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
