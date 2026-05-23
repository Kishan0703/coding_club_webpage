'use client';
import { Trophy, Medal, Search, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { LEADERBOARD } from '@/lib/mock-data';

export default function LeaderboardPage() {
  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);

  // Rearrange top 3 for podium: 2nd, 1st, 3rd
  const podium = [top3[1], top3[0], top3[2]];

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary min-h-screen">
        <div className="container">
          
          <div className="text-center mb-16" style={{ marginBottom: 'var(--space-16)' }}>
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>LEADERBOARD</h1>
            <p className="text-lg text-muted mt-2">Top contributors shaping our community.</p>
          </div>

          {/* Podium */}
          <div className="flex justify-center items-end gap-4 mb-16" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 'var(--space-4)', marginBottom: 'var(--space-16)' }}>
            {podium.map((user, index) => {
              if (!user) return null;
              const isFirst = index === 1;
              const isSecond = index === 0;
              const height = isFirst ? '200px' : isSecond ? '160px' : '140px';
              const color = isFirst ? '#D97706' : isSecond ? '#6B7280' : '#92400E';
              const rank = isFirst ? 1 : isSecond ? 2 : 3;
              
              return (
                <div key={user.id} className="flex-col items-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '140px' }}>
                  <div className="avatar mb-4" style={{ width: isFirst ? 80 : 64, height: isFirst ? 80 : 64, fontSize: '1.5rem', border: `3px solid ${color}`, boxShadow: `0 0 20px ${color}40` }}>
                    {user.name.charAt(0)}
                  </div>
                  <div className="font-bold text-center mb-1 truncate w-full" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
                  <div className="text-xs font-semibold mb-3" style={{ color }}>{user.points} pts</div>
                  
                  <div className="w-full flex-col items-center justify-start pt-4 rounded-t-lg" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 'var(--space-4)', borderRadius: '12px 12px 0 0', height, background: isFirst ? 'var(--text-primary)' : 'var(--bg-card-solid)', border: '1px solid var(--border-default)', borderBottom: 'none' }}>
                    <div style={{ fontSize: isFirst ? '2.5rem' : '1.5rem', fontWeight: 900, color: isFirst ? 'var(--bg-primary)' : 'var(--text-muted)' }}>{rank}</div>
                    {isFirst && <Trophy size={24} className="mt-2" style={{ color: 'var(--bg-primary)' }} />}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card max-w-4xl mx-auto" style={{ padding: 0, overflow: 'hidden', maxWidth: '896px', margin: '0 auto' }}>
            <div className="p-4 border-b border-default flex justify-between items-center" style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border-default)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="search-bar" style={{ width: '240px' }}>
                <Search size={16} className="text-muted" />
                <input type="text" placeholder="Search members..." />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Filter size={16} /> All Time
              </div>
            </div>

            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th style={{ width: '80px', textAlign: 'center' }}>Rank</th>
                    <th>Member</th>
                    <th>Domain</th>
                    <th style={{ textAlign: 'right' }}>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {rest.map((user, i) => (
                    <tr key={user.id}>
                      <td style={{ textAlign: 'center', fontWeight: 600, color: 'var(--text-muted)' }}>{i + 4}</td>
                      <td>
                        <div className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                          <div className="avatar avatar-sm">{user.name.charAt(0)}</div>
                          <div>
                            <div className="font-semibold">{user.name}</div>
                            <div className="text-xs text-muted">{user.role}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {user.domain.map(d => <span key={d} className="badge badge-outline text-xs" style={{ fontSize: '0.65rem' }}>{d}</span>)}
                        </div>
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 600 }}>{user.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
