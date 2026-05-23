'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FileText, Clock, CheckCircle, XCircle, Search, Eye } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_SUBMISSIONS } from '@/lib/mock-data';

export default function MySubmissionsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const tabs = ['All', 'In Review', 'Accepted', 'Completed', 'Rejected'];

  const filteredSubmissions = MOCK_SUBMISSIONS.filter(sub => {
    const matchesTab = activeTab === 'All' || sub.status.toLowerCase().replace('-', ' ') === activeTab.toLowerCase();
    const matchesSearch = sub.projectTitle.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-review': return <Clock size={16} className="text-info" />;
      case 'accepted': return <CheckCircle size={16} className="text-success" />;
      case 'completed': return <CheckCircle size={16} className="text-muted" />;
      case 'rejected': return <XCircle size={16} className="text-error" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-review': return <span className="badge badge-info flex gap-1 items-center" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>In Review</span>;
      case 'accepted': return <span className="badge badge-success flex gap-1 items-center" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Accepted</span>;
      case 'completed': return <span className="badge badge-muted flex gap-1 items-center" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Completed</span>;
      case 'rejected': return <span className="badge badge-error flex gap-1 items-center" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Rejected</span>;
      default: return null;
    }
  };

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary min-h-screen">
        <div className="container">
          <div className="flex items-center justify-between mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
            <div>
              <h1 className="text-3xl font-bold">My Submissions</h1>
              <p className="text-muted mt-2">Track the status of your project submissions.</p>
            </div>
            <Link href="/projects/submit" className="btn btn-primary">+ New Submission</Link>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr 300px', gap: 'var(--space-8)', alignItems: 'start' }}>
            
            <div className="flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              {/* Stats Row */}
              <div className="grid-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                <div className="stat-card">
                  <div className="stat-label">Total Submissions</div>
                  <div className="stat-value">{MOCK_SUBMISSIONS.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">In Review</div>
                  <div className="stat-value" style={{ color: 'var(--info)' }}>{MOCK_SUBMISSIONS.filter(s => s.status === 'in-review').length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Accepted</div>
                  <div className="stat-value" style={{ color: 'var(--success)' }}>{MOCK_SUBMISSIONS.filter(s => s.status === 'accepted').length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Rejected</div>
                  <div className="stat-value" style={{ color: 'var(--error)' }}>{MOCK_SUBMISSIONS.filter(s => s.status === 'rejected').length}</div>
                </div>
              </div>

              {/* Main Card */}
              <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="flex items-center justify-between p-4 border-b border-default" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-4)', borderBottom: '1px solid var(--border-default)' }}>
                  <div className="tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
                    {tabs.map(t => (
                      <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>
                    ))}
                  </div>
                  <div className="search-bar" style={{ width: '240px' }}>
                    <Search size={16} className="text-muted" />
                    <input type="text" placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)} />
                  </div>
                </div>

                <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Project Title</th>
                        <th>Status</th>
                        <th>Submitted On</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSubmissions.length > 0 ? (
                        filteredSubmissions.map(sub => (
                          <tr key={sub.id}>
                            <td className="font-semibold">{sub.projectTitle}</td>
                            <td>{getStatusBadge(sub.status)}</td>
                            <td className="text-muted">{new Date(sub.submittedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                            <td>
                              <button className="btn-secondary btn-sm" style={{ padding: '6px 12px' }}>View</button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="text-center py-8 text-muted" style={{ padding: 'var(--space-8) 0', textAlign: 'center' }}>
                            <div className="empty-state">
                              <div className="empty-state-icon"><FileText size={24} /></div>
                              <div className="empty-state-title">No submissions found</div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar Timeline */}
            <div className="card">
              <h3 className="font-bold mb-6">Recent Activity</h3>
              <div className="timeline">
                {MOCK_SUBMISSIONS.slice(0, 4).map((sub, i) => (
                  <div key={sub.id} className="timeline-item">
                    <div className="timeline-line">
                      <div className="timeline-dot active"></div>
                      {i < 3 && <div className="timeline-connector"></div>}
                    </div>
                    <div className="timeline-content">
                      <div className="text-sm font-semibold">{sub.projectTitle}</div>
                      <div className="flex items-center gap-1 text-xs mt-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {getStatusIcon(sub.status)}
                        <span className="text-muted capitalize">{sub.status.replace('-', ' ')}</span>
                        <span className="text-subtle mx-1">•</span>
                        <span className="text-subtle">{new Date(sub.submittedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
