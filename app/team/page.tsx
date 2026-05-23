'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { GitBranch, Mail, Sparkles, ShieldCheck } from 'lucide-react';

const TEAM_CORE = [
  { id: 1, name: 'Arjun Sharma', role: 'President', initials: 'AS', bio: 'Leads the club, project showcases, and cross-domain collaborations.' },
  { id: 2, name: 'Priya Patel', role: 'Vice President', initials: 'PP', bio: 'Coordinates teams, mentorship, and weekly build sessions.' },
];

const TEAM_LEADS = [
  { id: 3, name: 'Rahul Kumar', role: 'Technical Lead', initials: 'RK', bio: 'Owns architecture, code quality, and technical demos.' },
  { id: 4, name: 'Neha Singh', role: 'Events Head', initials: 'NS', bio: 'Runs workshops, speaker sessions, and club logistics.' },
  { id: 5, name: 'Vikram Mehta', role: 'Design Head', initials: 'VM', bio: 'Shapes visual identity and product storytelling.' },
  { id: 6, name: 'Aditi Desai', role: 'PR & Outreach', initials: 'AD', bio: 'Drives communications, partnerships, and community growth.' },
];

const TEAM_ADVISORS = [
  { id: 7, name: 'Dr. Suresh Rao', role: 'Faculty Advisor', initials: 'SR' },
  { id: 8, name: 'Meera Reddy', role: 'Alumni Mentor', initials: 'MR' },
];

const TEAM_PILLARS = [
  { title: 'Build', text: 'Members ship projects in public and learn by shipping.' },
  { title: 'Review', text: 'Every project gets feedback, not just approval.' },
  { title: 'Support', text: 'Mentors, alumni, and leads help with blockers and direction.' },
];

export default function TeamPage() {
  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />
      <section className="section bg-secondary min-h-screen">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>OUR TEAM</h1>
            <p className="text-lg text-muted mt-2">The minds behind the club, the sessions, and the projects.</p>
          </div>
          <div className="grid-3 mb-12" style={{ gap: 'var(--space-4)' }}>
            {TEAM_PILLARS.map(pillar => (
              <div key={pillar.title} className="card" style={{ padding: 'var(--space-5)' }}>
                <div className="badge badge-blue mb-3">{pillar.title}</div>
                <p className="text-sm text-muted">{pillar.text}</p>
              </div>
            ))}
          </div>
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Core Board</h2>
            <div className="grid-2 max-w-3xl mx-auto">
              {TEAM_CORE.map(member => (
                <div key={member.id} className="card flex-col items-center text-center border-strong" style={{ display: 'flex', boxShadow: 'var(--shadow-md)' }}>
                  <div className="avatar mb-4" style={{ width: 96, height: 96, fontSize: '2rem', border: '2px solid var(--text-primary)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                    {member.initials}
                  </div>
                  <h3 className="text-2xl font-bold">{member.name}</h3>
                  <div className="text-sm font-semibold mt-1 mb-4" style={{ color: 'var(--text-secondary)' }}>{member.role}</div>
                  <p className="text-sm text-muted mb-4">{member.bio}</p>
                  <div className="flex gap-2 justify-center" style={{ display: 'flex' }}>
                    <button className="btn-sm btn-primary">Connect</button>
                    <button className="btn-sm btn-secondary">View Profile</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Domain Leads</h2>
            <div className="grid-4">
              {TEAM_LEADS.map(member => (
                <div key={member.id} className="card flex-col items-center text-center" style={{ display: 'flex' }}>
                  <div className="avatar mb-4" style={{ width: 80, height: 80, fontSize: '1.5rem', border: '1px solid var(--border-default)' }}>
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <div className="text-xs text-muted font-semibold mt-1 mb-4">{member.role}</div>
                  <p className="text-sm text-muted">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Advisors & Mentors</h2>
            <div className="grid-2 max-w-2xl mx-auto">
              {TEAM_ADVISORS.map(member => (
                <div key={member.id} className="card flex items-center gap-4" style={{ display: 'flex' }}>
                  <div className="avatar" style={{ width: 64, height: 64, fontSize: '1.25rem' }}>
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{member.name}</h3>
                    <div className="text-sm text-muted">{member.role}</div>
                    <div className="flex gap-3 mt-3" style={{ display: 'flex' }}>
                      <span className="text-xs text-muted flex items-center gap-1" style={{ display: 'flex' }}><Mail size={12} /> Mentor contact</span>
                      <span className="text-xs text-muted flex items-center gap-1" style={{ display: 'flex' }}><ShieldCheck size={12} /> Guidance</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card max-w-4xl mx-auto" style={{ padding: 'var(--space-6)' }}>
            <div className="flex items-center justify-between flex-wrap gap-4" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <div className="badge badge-success mb-2">Stay connected</div>
                <h3 className="text-2xl font-bold">Follow the people behind the club</h3>
              </div>
              <div className="flex gap-3" style={{ display: 'flex' }}>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm"><GitBranch size={16} /> GitHub</a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  LinkedIn
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm"><Sparkles size={16} /> Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
