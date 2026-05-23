'use client';
import { TrendingUp, Users, Calendar, FileText, Award, Plus, FileSpreadsheet, Send, MessageSquare } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import { DASHBOARD_STATS, MOCK_EVENTS, MOCK_SUBMISSIONS } from '@/lib/mock-data';
import Link from 'next/link';

export default function AdminDashboard() {
  const stats = DASHBOARD_STATS;
  const recentEvents = MOCK_EVENTS.slice(0, 4);
  const recentSubmissions = MOCK_SUBMISSIONS.slice(0, 5);

  return (
    <AdminLayout>
      <div className="p-8" style={{ padding: 'var(--space-8)' }}>
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="flex gap-3" style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button className="btn btn-secondary">Download Report</button>
            <Link href="/admin/events" className="btn btn-primary"><Plus size={16} /> New Event</Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid-4 mb-8" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
          <div className="stat-card">
            <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="stat-label flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Users size={16}/> Total Members</div>
              <div className="stat-change up"><TrendingUp size={14}/> 12%</div>
            </div>
            <div className="stat-value mt-2">{stats.totalMembers}</div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="stat-label flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={16}/> Active Events</div>
              <div className="stat-change up"><TrendingUp size={14}/> 2</div>
            </div>
            <div className="stat-value mt-2">{stats.eventsThisMonth}</div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="stat-label flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FileText size={16}/> Pending Reviews</div>
              <div className="stat-change down"><TrendingUp size={14} style={{ transform: 'scaleY(-1)' }}/> 4</div>
            </div>
            <div className="stat-value mt-2 text-warning">{stats.pendingReviews}</div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="stat-label flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Award size={16}/> Certificates Issued</div>
              <div className="stat-change up"><TrendingUp size={14}/> 45</div>
            </div>
            <div className="stat-value mt-2">{stats.certificatesIssued}</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-8)' }}>
          
          {/* Left Col */}
          <div className="flex-col gap-8" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            
            {/* Recent Events Table */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="p-4 border-b border-default flex justify-between items-center" style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border-default)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="font-bold">Upcoming Events</h3>
                <Link href="/admin/events" className="text-sm text-blue hover:underline">View All</Link>
              </div>
              <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Event Name</th>
                      <th>Date</th>
                      <th>Registered</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentEvents.map(event => (
                      <tr key={event.id}>
                        <td className="font-semibold">{event.title}</td>
                        <td className="text-muted">{new Date(event.date).toLocaleDateString()}</td>
                        <td>
                          <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ flex: 1, height: 4, background: 'var(--bg-tertiary)', borderRadius: 2 }}>
                              <div style={{ height: '100%', background: 'var(--accent-blue)', borderRadius: 2, width: `${event.maxSeats ? (event.registeredCount/event.maxSeats)*100 : 0}%` }} />
                            </div>
                            <span className="text-xs text-muted">{event.registeredCount}</span>
                          </div>
                        </td>
                        <td><span className={`badge ${event.status === 'upcoming' ? 'badge-new' : 'badge-muted'}`}>{event.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chart Placeholder */}
            <div className="card">
              <h3 className="font-bold mb-6">Membership Growth</h3>
              <div className="dot-matrix rounded flex items-center justify-center text-muted" style={{ height: '240px', background: 'var(--bg-secondary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Chart Visualization (Recharts)
              </div>
            </div>

          </div>

          {/* Right Col */}
          <div className="flex-col gap-8" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            
            {/* Quick Actions */}
            <div className="card">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="grid-2" style={{ gap: 'var(--space-3)' }}>
                <button className="btn btn-secondary flex-col items-center justify-center h-24 gap-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '96px', gap: '8px' }}>
                  <Calendar size={20} className="text-muted" />
                  <span className="text-xs">Create Event</span>
                </button>
                <button className="btn btn-secondary flex-col items-center justify-center h-24 gap-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '96px', gap: '8px' }}>
                  <FileSpreadsheet size={20} className="text-muted" />
                  <span className="text-xs">Export Data</span>
                </button>
                <button className="btn btn-secondary flex-col items-center justify-center h-24 gap-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '96px', gap: '8px' }}>
                  <MessageSquare size={20} className="text-muted" />
                  <span className="text-xs">Review Feedback</span>
                </button>
                <button className="btn btn-secondary flex-col items-center justify-center h-24 gap-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '96px', gap: '8px' }}>
                  <Send size={20} className="text-muted" />
                  <span className="text-xs">Send Alert</span>
                </button>
              </div>
            </div>

            {/* Pending Reviews */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="p-4 border-b border-default flex justify-between items-center" style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border-default)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="font-bold flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Pending Reviews <span className="badge badge-error">{stats.pendingReviews}</span>
                </h3>
              </div>
              <div className="flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
                {recentSubmissions.filter(s => s.status === 'in-review').map(sub => (
                  <div key={sub.id} className="p-4 border-b border-default hover:bg-secondary transition-fast cursor-pointer" style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border-default)' }}>
                    <div className="font-semibold text-sm mb-1">{sub.projectTitle}</div>
                    <div className="flex items-center justify-between text-xs text-muted" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>By {sub.userId}</span>
                      <span>{new Date(sub.submittedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center border-t border-default" style={{ padding: 'var(--space-3)', textAlign: 'center', borderTop: '1px solid var(--border-default)' }}>
                <Link href="/admin/submissions" className="text-sm text-blue hover:underline">Review All</Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </AdminLayout>
  );
}
