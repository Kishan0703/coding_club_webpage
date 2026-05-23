'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Globe, Smartphone, Brain, Shield, GitBranch, BarChart2, MapPin, Heart, Eye, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_EVENTS, MOCK_PROJECTS, DOMAINS } from '@/lib/mock-data';

export default function Home() {
  const [stats, setStats] = useState({ members: 0, events: 0, projects: 0, domains: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({ members: 500, events: 40, projects: 25, domains: 10 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const upcomingEvents = MOCK_EVENTS.filter(e => e.status === 'upcoming').slice(0, 3);
  const featuredProjects = MOCK_PROJECTS.filter(p => p.status === 'featured').slice(0, 2);

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      {/* HERO SECTION */}
      <section className="section relative dot-matrix" style={{ minHeight: '92vh', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-default)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top left, rgba(255,255,255,0.08), transparent 35%), radial-gradient(circle at bottom right, rgba(59,130,246,0.14), transparent 30%)', pointerEvents: 'none' }} />
        <div className="container relative z-10" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 'var(--space-12)', alignItems: 'center' }}>
          <div>
            <div className="badge badge-outline mb-4" style={{ width: 'fit-content' }}>Student developer collective</div>
            <h1 className="hero-title animate-fade-in-up" style={{ marginBottom: 'var(--space-5)', fontFamily: '"DotGothic16", sans-serif', letterSpacing: '0.12em', fontSize: 'clamp(3.2rem, 6.2vw, 5.8rem)', textTransform: 'uppercase', lineHeight: 0.95 }}>
              <span className="dot-text">CODE.</span><br />
              <span className="dot-text">CREATE.</span><br />
              <span className="dot-text">COLLABORATE.</span>
            </h1>
            <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '100ms', marginBottom: 'var(--space-8)', maxWidth: 620 }}>
              A community of curious minds building the future through tech. Learn, ship, and collaborate on real projects with people who actually build.
            </p>
            <div className="flex gap-4 animate-fade-in-up" style={{ animationDelay: '200ms', display: 'flex', flexWrap: 'wrap' }}>
              <Link href="/apply" className="btn btn-primary btn-lg">JOIN US</Link>
              <Link href="/events" className="btn btn-secondary btn-lg">EXPLORE EVENTS</Link>
              <Link href="/projects" className="btn btn-outline btn-lg">SEE PROJECTS</Link>
            </div>
            
            <div className="flex items-center gap-8 mt-12 animate-fade-in-up" style={{ display: 'flex', gap: 'var(--space-8)', marginTop: 'var(--space-12)', animationDelay: '300ms' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stats.members}+</div>
                <div className="text-xs text-muted font-semibold uppercase tracking-wider">Members</div>
              </div>
              <div style={{ width: 1, height: 32, background: 'var(--border-default)' }} />
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stats.events}+</div>
                <div className="text-xs text-muted font-semibold uppercase tracking-wider">Events</div>
              </div>
              <div style={{ width: 1, height: 32, background: 'var(--border-default)' }} />
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stats.projects}+</div>
                <div className="text-xs text-muted font-semibold uppercase tracking-wider">Projects</div>
              </div>
            </div>
          </div>

          {/* Hero Abstract Graphic */}
          <div className="hidden md:flex relative" style={{ height: '520px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-card" style={{ position: 'absolute', top: '4%', left: '8%', width: 180, padding: 'var(--space-4)', zIndex: 1 }}>
              <div className="text-xs uppercase tracking-widest text-muted mb-2">Next session</div>
              <div className="text-sm font-semibold">Build Night</div>
              <div className="text-xs text-muted mt-1">Design, code, ship together</div>
            </div>
            <div className="glass-card animate-float" style={{ position: 'absolute', top: '10%', right: '10%', width: 200, padding: 'var(--space-4)', zIndex: 3 }}>
              <div className="badge badge-success mb-2">New Event</div>
              <div className="text-sm font-semibold">HackClub 2026</div>
              <div className="text-xs text-muted mt-1">Registrations open now!</div>
            </div>
            <div className="glass-card animate-float" style={{ position: 'absolute', bottom: '20%', left: '0%', width: 240, padding: 'var(--space-4)', zIndex: 2, animationDelay: '1s' }}>
              <div className="flex items-center gap-3 mb-2" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <div className="avatar avatar-sm">AS</div>
                <div className="text-sm font-semibold">Arjun submitted StudyBuddy</div>
              </div>
              <div className="text-xs text-muted">Domain: AI/ML • 2 hours ago</div>
            </div>
            <div className="glass-card animate-float" style={{ position: 'absolute', bottom: '8%', right: '0%', width: 220, padding: 'var(--space-4)', zIndex: 2, animationDelay: '1.4s' }}>
              <div className="flex items-center gap-2 mb-2" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Sparkles size={16} />
                <span className="text-sm font-semibold">Live collaboration</span>
              </div>
              <div className="text-xs text-muted">Mentorship, reviews, and project demos every week.</div>
            </div>
            {/* Center decorative element */}
            <div style={{ width: 320, height: 320, border: '1px solid var(--border-default)', borderRadius: '50%', position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))' }}>
              <div style={{ width: 200, height: 200, border: '1px dashed var(--text-muted)', borderRadius: '50%', animation: 'spin 20s linear infinite' }} />
              <div style={{ position: 'absolute', width: 100, height: 100, background: 'var(--bg-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 900 }}>CC</div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <div className="section-label">ABOUT US</div>
              <h2 className="section-title">Building more than code.<br/>Building community.</h2>
              <p className="text-lg text-muted mt-6" style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
                We are a group of students who love coding and want to learn, build, and make an impact together. From workshops and hackathons to real-world projects, we provide the platform for you to grow.
              </p>
              <div className="grid-2" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                <div className="card" style={{ padding: 'var(--space-4)' }}>
                  <div className="text-sm font-semibold mb-2">Build in public</div>
                  <div className="text-sm text-muted">Share progress, get feedback, and ship with a community watching your work.</div>
                </div>
                <div className="card" style={{ padding: 'var(--space-4)' }}>
                  <div className="text-sm font-semibold mb-2">Mentorship that sticks</div>
                  <div className="text-sm text-muted">Pair with seniors, leads, and alumni who help you move from idea to release.</div>
                </div>
              </div>
              <Link href="/about" className="btn btn-outline border-strong">Read Our Story</Link>
            </div>
            <div className="glass-card dot-matrix" style={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--text-primary)', opacity: 0.1, position: 'absolute', whiteSpace: 'nowrap', transform: 'rotate(-10deg)' }}>HELLO WORLD HELLO WORLD</div>
              <div style={{ background: 'var(--bg-card-solid)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)', zIndex: 10, textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>EST. 2019</div>
                <div className="text-sm font-semibold uppercase tracking-widest text-muted mt-2">Empowering Developers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12" style={{ marginBottom: 'var(--space-12)' }}>
            <div className="section-label">OUR DOMAINS</div>
            <h2 className="section-title">Find your niche</h2>
            <p className="section-subtitle mx-auto" style={{ margin: 'var(--space-4) auto 0' }}>Explore different fields of technology through our specialized subgroups.</p>
          </div>
          
          <div className="grid-3">
            {DOMAINS.map(domain => {
              const Icon = {
                'Web Development': Globe,
                'App Development': Smartphone,
                'AI / ML': Brain,
                'Cybersecurity': Shield,
                'Open Source': GitBranch,
                'Data Science': BarChart2
              }[domain.name] || Globe;

              return (
                <div key={domain.name} className="domain-card">
                  <div className="domain-icon"><Icon size={24} /></div>
                  <h3 className="text-lg font-bold mt-2">{domain.name}</h3>
                  <p className="text-sm text-muted">{domain.desc}</p>
                  <div className="badge badge-muted mt-2">{domain.count} Members</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="section bg-secondary border-y border-default">
        <div className="container">
          <div className="flex items-end justify-between mb-10" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-10)' }}>
            <div>
              <div className="section-label">UPCOMING EVENTS</div>
              <h2 className="section-title">Don&apos;t miss what&apos;s next</h2>
            </div>
            <Link href="/events" className="btn btn-secondary hidden md:flex">View All Events</Link>
          </div>

          <div className="grid-3">
            {upcomingEvents.map(event => {
              const dateObj = new Date(event.date);
              const month = dateObj.toLocaleString('en-US', { month: 'short' });
              const day = dateObj.getDate();
              
              return (
                <div key={event.id} className="event-card">
                  <div className="event-card-date">
                    <div className="event-date-block">
                      <span className="event-month">{month}</span>
                      <span className="event-day">{day}</span>
                    </div>
                    <div className="badge badge-new">{event.type.toUpperCase()}</div>
                  </div>
                  <div className="p-6" style={{ padding: 'var(--space-6)' }}>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-sm text-muted mb-4 line-clamp-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {event.description}
                    </p>
                    <div className="flex-col gap-2 mb-6" style={{ display: 'flex' }}>
                      <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex' }}>
                        <MapPin size={16} /> {event.mode === 'online' ? 'Online' : event.venue}
                      </div>
                    </div>
                    <Link href={`/events/${event.id}`} className="btn btn-primary w-full">RSVP NOW</Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12" style={{ marginBottom: 'var(--space-12)' }}>
            <div className="section-label">PROJECTS SHOWCASE</div>
            <h2 className="section-title">Built by our members</h2>
          </div>

          <div className="grid-2">
            {featuredProjects.map(project => (
              <div key={project.id} className="card flex-col" style={{ display: 'flex' }}>
                <div className="flex justify-between items-start mb-4" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div className="badge badge-blue mb-2">{project.domain}</div>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                  </div>
                  <div className="badge badge-success">FEATURED</div>
                </div>
                
                <p className="text-muted mb-6" style={{ marginBottom: 'var(--space-6)', flex: 1 }}>{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6" style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}>
                  {project.techStack.map(tech => (
                    <span key={tech} className="chip">{tech}</span>
                  ))}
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
                  <div className="flex gap-4 text-sm text-muted" style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <span className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Heart size={14} /> {project.likes}</span>
                    <span className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={14} /> {project.views}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10" style={{ marginTop: 'var(--space-10)', textAlign: 'center' }}>
            <Link href="/projects" className="btn btn-secondary">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section border-t border-default dot-matrix" style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="flex-col items-center text-center max-w-lg mx-auto" style={{ display: 'flex', alignItems: 'center', textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--bg-primary)' }}>Stay in the loop</h2>
            <p className="text-muted mb-8" style={{ color: 'var(--bg-secondary)', opacity: 0.8, marginBottom: 'var(--space-8)' }}>Subscribe to our newsletter for the latest events, hackathons, and tech resources delivered to your inbox.</p>
            <div className="flex w-full gap-2 mb-8" style={{ display: 'flex', width: '100%', gap: 'var(--space-2)' }}>
              <input type="email" placeholder="Enter your email address" className="input flex-1" style={{ flex: 1, padding: '12px 16px', background: 'var(--bg-card)', color: 'var(--text-primary)' }} />
              <button className="btn btn-blue btn-lg">Subscribe</button>
            </div>
            <div className="flex gap-4" style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <Link href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-icon-sm hover:text-blue transition-fast" style={{ color: 'var(--bg-secondary)' }} aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </Link>
              <Link href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn-icon-sm hover:text-blue transition-fast" style={{ color: 'var(--bg-secondary)' }} aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </Link>
              <Link href="https://github.com" target="_blank" rel="noreferrer" className="btn-icon-sm hover:text-blue transition-fast" style={{ color: 'var(--bg-secondary)' }} aria-label="GitHub">
                <GitBranch size={24} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
