'use client';
import { useState, use } from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Users, User, ChevronLeft, Share2, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_EVENTS } from '@/lib/mock-data';

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const event = MOCK_EVENTS.find(e => e.id === resolvedParams.id) || MOCK_EVENTS[0];
  const [activeTab, setActiveTab] = useState('Overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const dateObj = new Date(event.date);
  const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const progress = event.maxSeats ? (event.registeredCount / event.maxSeats) * 100 : 0;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistered(true);
    setTimeout(() => setIsModalOpen(false), 1500);
  };

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      {/* Event Hero */}
      <div className="section-sm dot-matrix" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-default)' }}>
        <div className="container">
          <Link href="/events" className="flex items-center gap-2 text-sm text-muted hover:text-primary mb-6" style={{ display: 'inline-flex' }}>
            <ChevronLeft size={16} /> Back to Events
          </Link>
          
          <div className="flex items-start justify-between flex-wrap gap-6" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 600px' }}>
              <div className="flex gap-2 mb-4" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <div className="badge badge-new">{event.type.toUpperCase()}</div>
                <div className="badge badge-outline">{event.domain}</div>
              </div>
              <h1 className="text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>{event.title}</h1>
              
              <div className="flex flex-wrap gap-6 text-sm text-secondary" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)' }}>
                <div className="flex items-center gap-2" style={{ display: 'flex' }}><Calendar size={18} className="text-muted" /> {formattedDate}</div>
                <div className="flex items-center gap-2" style={{ display: 'flex' }}><Clock size={18} className="text-muted" /> {event.time}</div>
                <div className="flex items-center gap-2" style={{ display: 'flex' }}><MapPin size={18} className="text-muted" /> {event.mode === 'online' ? 'Online' : event.venue}</div>
              </div>
            </div>

            {/* Desktop Registration Card - absolute positioned conceptually or just flex order */}
            <div className="hidden lg:block card" style={{ width: '340px', background: 'var(--bg-card-solid)', display: 'block' }}>
              <div className="text-xl font-bold mb-4">Registration</div>
              
              {event.status === 'upcoming' ? (
                <>
                  {event.maxSeats && (
                    <div className="mb-6" style={{ marginBottom: 'var(--space-6)' }}>
                      <div className="flex justify-between text-sm mb-2" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span className="text-muted">Seats Filled</span>
                        <span className="font-semibold">{event.registeredCount} / {event.maxSeats}</span>
                      </div>
                      <div className="progress-bar"><div className="progress-fill blue" style={{ width: `${progress}%` }}></div></div>
                    </div>
                  )}
                  {isRegistered ? (
                    <button className="btn w-full btn-lg" style={{ background: 'var(--success)', color: 'white', cursor: 'default' }}>
                      <Check size={18} /> Registered
                    </button>
                  ) : (
                    <button className="btn btn-primary w-full btn-lg" onClick={() => setIsModalOpen(true)}>RSVP NOW</button>
                  )}
                  <p className="text-xs text-center text-muted mt-3">Free for club members</p>
                </>
              ) : (
                <div className="text-center p-4 bg-secondary rounded text-muted">This event has ended</div>
              )}

              <div className="divider" style={{ margin: 'var(--space-4) 0' }} />
              
              <div className="flex items-center justify-between text-sm" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Organized by:</span>
                <span className="font-medium flex items-center gap-2" style={{ display: 'flex' }}><User size={14}/> {event.organizer}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 'var(--space-8)' }}>
            <div style={{ maxWidth: '800px' }}>
              <div className="tabs" style={{ marginBottom: 'var(--space-8)' }}>
                {['Overview', 'Agenda', 'Speakers'].map(t => (
                  <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>
                ))}
              </div>

              {activeTab === 'Overview' && (
                <div className="animate-fade-in">
                  <h3 className="text-xl font-bold mb-4">About the event</h3>
                  <p className="text-secondary leading-relaxed mb-8" style={{ fontSize: '1rem', lineHeight: 1.8 }}>
                    {event.description}
                    <br/><br/>
                    Join us for this comprehensive session where we will dive deep into the core concepts and practical applications. Whether you are a beginner looking to get started or an intermediate developer wanting to sharpen your skills, this event has something for you.
                  </p>

                  {event.requirements && event.requirements.length > 0 && (
                    <>
                      <h3 className="text-lg font-bold mb-3">Prerequisites</h3>
                      <ul className="text-secondary mb-8" style={{ listStyleType: 'disc', paddingLeft: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        {event.requirements.map((req, i) => <li key={i}>{req}</li>)}
                      </ul>
                    </>
                  )}

                  <h3 className="text-lg font-bold mb-3">Tags</h3>
                  <div className="flex gap-2" style={{ display: 'flex' }}>
                    {event.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
                  </div>
                </div>
              )}

              {activeTab === 'Agenda' && (
                <div className="animate-fade-in timeline" style={{ marginTop: 'var(--space-4)' }}>
                  {event.agenda ? event.agenda.map((item, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-line">
                        <div className="timeline-dot active"></div>
                        {i < event.agenda!.length - 1 && <div className="timeline-connector"></div>}
                      </div>
                      <div className="timeline-content" style={{ paddingBottom: 'var(--space-6)' }}>
                        <div className="badge badge-outline mb-2">{item.time}</div>
                        <h4 className="text-lg font-bold">{item.title}</h4>
                        {item.description && <p className="text-secondary text-sm mt-1">{item.description}</p>}
                      </div>
                    </div>
                  )) : (
                    <div className="empty-state">
                      <div className="empty-state-icon"><Clock size={24} /></div>
                      <div className="empty-state-title">Agenda to be announced</div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'Speakers' && (
                <div className="animate-fade-in grid-2">
                  {event.speakers ? event.speakers.map((speaker, i) => (
                    <div key={i} className="card flex items-center gap-4" style={{ display: 'flex' }}>
                      <div className="avatar avatar-lg">{speaker.name.charAt(0)}</div>
                      <div>
                        <h4 className="font-bold">{speaker.name}</h4>
                        <p className="text-sm text-muted">{speaker.title}</p>
                      </div>
                    </div>
                  )) : (
                    <p className="text-muted">Speakers will be announced soon.</p>
                  )}
                </div>
              )}
            </div>
            
            {/* Mobile Registration Card */}
            <div className="lg:hidden card mt-8" style={{ background: 'var(--bg-secondary)' }}>
              {isRegistered ? (
                <button className="btn w-full btn-lg" style={{ background: 'var(--success)', color: 'white', cursor: 'default' }}>
                  <Check size={18} /> Registered
                </button>
              ) : (
                <button className="btn btn-primary w-full btn-lg" onClick={() => setIsModalOpen(true)}>RSVP NOW</button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* RSVP Modal */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="flex justify-between items-center mb-6" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2 className="text-2xl font-bold">Register for Event</h2>
              <button className="btn-icon-sm btn-ghost" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            
            {isRegistered ? (
              <div className="empty-state py-8" style={{ padding: 'var(--space-8) 0' }}>
                <div className="empty-state-icon" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}><Check size={32} /></div>
                <h3 className="text-xl font-bold mt-4">Registration Successful!</h3>
                <p className="text-muted text-center mt-2">You're all set for {event.title}. A confirmation email has been sent to you.</p>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="flex-col gap-4" style={{ display: 'flex' }}>
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input type="text" className="input" defaultValue="Arjun Sharma" required />
                </div>
                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <input type="email" className="input" defaultValue="arjun@example.com" required />
                </div>
                <div className="grid-2">
                  <div className="input-group">
                    <label className="input-label">Year</label>
                    <select className="select" required>
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option defaultValue="3rd Year">3rd Year</option>
                      <option>4th Year</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Branch</label>
                    <input type="text" className="input" defaultValue="CSE" required />
                  </div>
                </div>
                {event.requirements && (
                  <div className="mt-2 p-3 bg-secondary rounded text-sm text-secondary" style={{ padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                    <strong>Note:</strong> Please ensure you meet the prerequisites for this event before registering.
                  </div>
                )}
                <div className="flex justify-end gap-3 mt-4" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-4)' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Confirm Registration</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
