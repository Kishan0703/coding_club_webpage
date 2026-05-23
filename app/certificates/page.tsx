'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Award, Download, ExternalLink, ShieldCheck, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_CERTIFICATES, MOCK_EVENTS } from '@/lib/mock-data';

export default function CertificatesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'participation': return <span className="badge badge-muted">Participation</span>;
      case 'achievement': return <span className="badge badge-blue">Achievement</span>;
      case 'winner': return <span className="badge" style={{ background: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A' }}>Winner 🏆</span>;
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
              <h1 className="text-3xl font-bold">My Certificates</h1>
              <p className="text-muted mt-2">View and download your earned certificates.</p>
            </div>
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Generate New</button>
          </div>

          {/* Stats Row */}
          <div className="grid-4 mb-8" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 'var(--space-8)' }}>
            <div className="stat-card">
              <div className="stat-label">Total Certificates</div>
              <div className="stat-value">{MOCK_CERTIFICATES.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Participation</div>
              <div className="stat-value text-muted">{MOCK_CERTIFICATES.filter(c => c.type === 'participation').length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Achievement</div>
              <div className="stat-value text-blue">{MOCK_CERTIFICATES.filter(c => c.type === 'achievement').length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Winner</div>
              <div className="stat-value" style={{ color: '#D97706' }}>{MOCK_CERTIFICATES.filter(c => c.type === 'winner').length}</div>
            </div>
          </div>

          {/* Certificates Grid */}
          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
            {MOCK_CERTIFICATES.map(cert => (
              <div key={cert.id} className="card flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="flex justify-between items-start mb-4" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div className="avatar" style={{ width: 48, height: 48, background: 'var(--bg-secondary)' }}><Award size={24} className={cert.type === 'winner' ? 'text-warning' : 'text-primary'} /></div>
                  {getTypeBadge(cert.type)}
                </div>
                
                <h3 className="font-bold text-lg mb-1">{cert.eventTitle}</h3>
                <p className="text-sm text-muted mb-4">Event Date: {cert.eventDate}</p>
                
                <div className="p-3 bg-secondary rounded border border-default mb-4" style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-default)' }}>
                  <div className="text-xs text-muted uppercase mb-1" style={{ fontSize: '10px' }}>Verification Code</div>
                  <div className="font-mono text-sm">{cert.verificationCode}</div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-default" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-default)' }}>
                  <span className="text-xs text-muted">Issued: {new Date(cert.issuedAt).toLocaleDateString()}</span>
                  <div className="flex gap-2" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <button className="btn-icon-sm btn-ghost tooltip-trigger" title="Download PDF"><Download size={16} /></button>
                    <Link href={`/certificates/verify/${cert.verificationCode}`} className="btn-icon-sm btn-ghost tooltip-trigger" title="Verify / Share"><ExternalLink size={16} /></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Generate Modal */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="flex justify-between items-center mb-6" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2 className="text-2xl font-bold">Generate Certificate</h2>
              <button className="btn-icon-sm btn-ghost" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            
            <form className="flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              
              {/* Process indicator */}
              <div className="flex justify-between mb-2 text-sm font-medium" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 12, left: 20, right: 20, height: 2, background: 'var(--border-default)', zIndex: 0 }}></div>
                <div className="flex-col items-center gap-2 relative z-10 bg-card-solid px-2 text-primary" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--bg-card-solid)', padding: '0 8px' }}>
                  <div className="step-indicator" style={{ background: 'var(--text-primary)', color: 'white', borderColor: 'var(--text-primary)' }}>1</div>
                  <span className="text-xs">Select Event</span>
                </div>
                <div className="flex-col items-center gap-2 relative z-10 bg-card-solid px-2 text-muted" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--bg-card-solid)', padding: '0 8px' }}>
                  <div className="step-indicator">2</div>
                  <span className="text-xs">Verify</span>
                </div>
                <div className="flex-col items-center gap-2 relative z-10 bg-card-solid px-2 text-muted" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--bg-card-solid)', padding: '0 8px' }}>
                  <div className="step-indicator">3</div>
                  <span className="text-xs">Download</span>
                </div>
              </div>

              <div className="input-group mt-4" style={{ marginTop: 'var(--space-4)' }}>
                <label className="input-label">Select attended event</label>
                <select className="select">
                  <option>Select an event...</option>
                  {MOCK_EVENTS.filter(e => e.status === 'past').map(e => (
                    <option key={e.id}>{e.title}</option>
                  ))}
                </select>
                <p className="text-xs text-muted mt-1">Only past events where you were marked present are eligible.</p>
              </div>
              
              <div className="p-4 bg-info-bg text-info text-sm rounded border border-info flex items-start gap-3" style={{ padding: '16px', background: 'var(--info-bg)', color: 'var(--info)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(14, 165, 233, 0.3)', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <ShieldCheck size={20} className="shrink-0" style={{ flexShrink: 0 }} />
                <p>Generating a certificate will cryptographically sign it and add it to the public verification ledger.</p>
              </div>

              <div className="flex justify-end gap-3 mt-2" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="button" className="btn btn-primary">Continue</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
