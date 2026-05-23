'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, Award, Star, Activity, Settings, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CURRENT_USER } from '@/lib/mock-data';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const user = CURRENT_USER;

  const tabs = ['Overview', 'Submissions', 'Certificates', 'Settings'];

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary min-h-screen">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '300px 1fr', gap: 'var(--space-8)', alignItems: 'start' }}>
            
            {/* Sidebar Profile Info */}
            <div className="card flex-col items-center text-center" style={{ display: 'flex', position: 'sticky', top: 'calc(var(--navbar-h) + var(--space-8))' }}>
              <div className="avatar" style={{ width: 120, height: 120, fontSize: '3rem', marginBottom: 'var(--space-4)', border: '4px solid var(--bg-card-solid)', boxShadow: 'var(--shadow-md)' }}>
                {user.name.charAt(0)}
              </div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <div className="text-muted mb-2">{user.email}</div>
              
              <div className="badge badge-blue mb-4 uppercase tracking-widest text-xs">{user.role}</div>

              <p className="text-sm text-secondary mb-6">{user.bio}</p>

              <div className="flex gap-3 mb-6" style={{ display: 'flex', justifyContent: 'center' }}>
                {user.github && <a href={`https://github.com/${user.github}`} className="btn-sm btn-secondary">GitHub</a>}
              </div>

              <div className="divider w-full" style={{ margin: 'var(--space-4) 0', width: '100%' }} />

              <div className="w-full flex-col gap-3 text-sm text-left" style={{ display: 'flex', width: '100%' }}>
                <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-muted">Rank</span>
                  <span className="font-bold flex items-center gap-1" style={{ display: 'flex' }}><Award size={14} className="text-warning"/> #{user.rank}</span>
                </div>
                <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-muted">Points</span>
                  <span className="font-bold">{user.points}</span>
                </div>
                <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-muted">Year / Branch</span>
                  <span className="font-medium">{user.year}yr {user.branch}</span>
                </div>
                <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-muted">Joined</span>
                  <span className="font-medium">{new Date(user.joinedAt).getFullYear()}</span>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div>
              <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 'var(--space-6)' }}>
                <div className="tabs" style={{ padding: '0 var(--space-4)', margin: 0, borderBottom: '1px solid var(--border-default)' }}>
                  {tabs.map(t => (
                    <button key={t} className={`tab-btn py-4 ${activeTab === t ? 'active' : ''}`} style={{ padding: '16px' }} onClick={() => setActiveTab(t)}>{t}</button>
                  ))}
                </div>
                
                <div className="p-8" style={{ padding: 'var(--space-8)' }}>
                  
                  {activeTab === 'Overview' && (
                    <div className="animate-fade-in flex-col gap-8" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                      
                      {/* Domains */}
                      <div>
                        <h3 className="text-lg font-bold mb-4">Domains of Interest</h3>
                        <div className="flex flex-wrap gap-2" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                          {user.domain.map(d => <span key={d} className="badge badge-outline">{d}</span>)}
                        </div>
                      </div>

                      {/* Badges */}
                      <div>
                        <h3 className="text-lg font-bold mb-4">Achievements</h3>
                        <div className="flex flex-wrap gap-3" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
                          {user.badges.map((b, i) => (
                            <div key={i} className="flex items-center gap-2 px-3 py-2 bg-secondary border border-default rounded-md text-sm font-medium" style={{ display: 'flex', padding: '8px 12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
                              {b}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recent Activity */}
                      <div>
                        <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
                        <div className="timeline">
                          <div className="timeline-item">
                            <div className="timeline-line"><div className="timeline-dot active"></div><div className="timeline-connector"></div></div>
                            <div className="timeline-content pb-4">
                              <p className="text-sm font-medium">Submitted project "StudyBuddy"</p>
                              <span className="text-xs text-muted">2 days ago</span>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-line"><div className="timeline-dot"></div><div className="timeline-connector"></div></div>
                            <div className="timeline-content pb-4">
                              <p className="text-sm font-medium">Earned "Hackathon Winner" badge</p>
                              <span className="text-xs text-muted">1 week ago</span>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-line"><div className="timeline-dot"></div></div>
                            <div className="timeline-content pb-4">
                              <p className="text-sm font-medium">Attended Web Dev Workshop</p>
                              <span className="text-xs text-muted">2 weeks ago</span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                  {activeTab === 'Settings' && (
                    <div className="animate-fade-in flex-col gap-6 max-w-2xl" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '600px' }}>
                      <h3 className="text-lg font-bold mb-2">Profile Settings</h3>
                      <div className="input-group">
                        <label className="input-label">Bio</label>
                        <textarea className="textarea" defaultValue={user.bio}></textarea>
                      </div>
                      <div className="grid-2">
                        <div className="input-group">
                          <label className="input-label">GitHub Username</label>
                          <input type="text" className="input" defaultValue={user.github} />
                        </div>
                        <div className="input-group">
                          <label className="input-label">LinkedIn Username</label>
                          <input type="text" className="input" defaultValue={user.linkedin} />
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-default" style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-default)' }}>
                        <button className="btn btn-primary">Save Changes</button>
                      </div>
                    </div>
                  )}

                  {(activeTab === 'Submissions' || activeTab === 'Certificates') && (
                    <div className="empty-state py-12" style={{ padding: 'var(--space-12) 0' }}>
                      <div className="empty-state-icon"><Activity size={24} /></div>
                      <div className="empty-state-title">View dedicated page</div>
                      <div className="empty-state-desc">Head over to the {activeTab} section to view these items.</div>
                      <Link href={`/${activeTab.toLowerCase()}`} className="btn btn-secondary mt-4" style={{ marginTop: 'var(--space-4)' }}>Go to {activeTab}</Link>
                    </div>
                  )}

                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
