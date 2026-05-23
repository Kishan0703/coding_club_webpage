'use client';
import { useState } from 'react';
import { Image as ImageIcon, Search, Calendar } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Mock Gallery Data
const ALBUMS = [
  { id: '1', title: 'HackClub 2026', date: '2026-03-15', count: 45, cover: 'bg-primary' },
  { id: '2', title: 'Web Dev Bootcamp', date: '2026-02-10', count: 24, cover: 'bg-blue' },
  { id: '3', title: 'AI Workshop', date: '2026-01-22', count: 32, cover: 'bg-card-solid' },
  { id: '4', title: 'Annual Meetup 2025', date: '2025-12-05', count: 120, cover: 'bg-secondary' },
  { id: '5', title: 'Cybersecurity Seminar', date: '2025-11-18', count: 18, cover: 'bg-primary' },
  { id: '6', title: 'Open Source Day', date: '2025-10-30', count: 56, cover: 'bg-blue' }
];

export default function GalleryPage() {
  const [search, setSearch] = useState('');

  const filteredAlbums = ALBUMS.filter(a => a.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary border-b border-default">
        <div className="container">
          <div className="flex items-end justify-between mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
            <div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>GALLERY</h1>
              <p className="text-lg text-muted mt-2">Memories from our past events and workshops.</p>
            </div>
          </div>

          <div className="search-bar w-full max-w-2xl">
            <Search size={18} className="text-muted" />
            <input 
              type="text" 
              placeholder="Search albums..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section min-h-screen">
        <div className="container">
          
          {filteredAlbums.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><ImageIcon size={24} /></div>
              <div className="empty-state-title">No albums found</div>
            </div>
          ) : (
            <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
              {filteredAlbums.map(album => (
                <div key={album.id} className="card cursor-pointer hover:-translate-y-1 transition-fast flex flex-col" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                  
                  {/* Mock Image Cover */}
                  <div className={`h-48 flex items-center justify-center border-b border-default ${album.cover === 'bg-primary' || album.cover === 'bg-blue' ? 'text-bg-primary' : 'text-muted'}`} style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-default)', background: `var(--${album.cover.replace('bg-', '') === 'card-solid' ? 'bg-card-solid' : album.cover.replace('bg-', '') === 'secondary' ? 'bg-secondary' : album.cover.replace('bg-', '') === 'primary' ? 'text-primary' : 'accent-blue'})` }}>
                    <ImageIcon size={48} opacity={0.5} />
                  </div>

                  <div className="p-5" style={{ padding: 'var(--space-5)' }}>
                    <h3 className="text-xl font-bold mb-2">{album.title}</h3>
                    <div className="flex justify-between items-center text-sm text-muted" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {new Date(album.date).toLocaleDateString()}</span>
                      <span className="badge badge-outline">{album.count} photos</span>
                    </div>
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
