'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Calendar, Clock, Filter, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MOCK_EVENTS } from '@/lib/mock-data';

export default function EventsPage() {
  const [filter, setFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('upcoming');
  const [search, setSearch] = useState('');

  const types = ['All', 'Workshops', 'Hackathons', 'Seminars', 'Meetups', 'Competitions'];
  const statuses = ['All', 'Upcoming', 'Ongoing', 'Past'];

  const filteredEvents = MOCK_EVENTS.filter(event => {
    const matchesFilter = filter === 'All' || event.type.toLowerCase() === filter.toLowerCase().slice(0, -1);
    const matchesStatus = statusFilter.toLowerCase() === 'all' || event.status === statusFilter.toLowerCase();
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase()) || event.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesStatus && matchesSearch;
  });

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary border-b border-default">
        <div className="container">
          <div className="flex items-end justify-between mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
            <div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>ALL EVENTS</h1>
              <p className="text-lg text-muted mt-2">Discover and RSVP to upcoming events.</p>
            </div>
            <div className="hidden md:flex badge badge-blue text-lg px-4 py-2" style={{ display: 'flex', padding: '8px 16px', fontSize: '1rem' }}>
              {MOCK_EVENTS.length} Total Events
            </div>
          </div>

          <div className="flex-col gap-4" style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <div className="search-bar w-full max-w-2xl">
              <Search size={18} className="text-muted" />
              <input 
                type="text" 
                placeholder="Search events..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <Filter size={18} className="text-muted" />
            </div>

            <div className="flex justify-between items-center flex-wrap gap-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div className="tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
                {types.map(t => (
                  <button 
                    key={t} 
                    className={`tab-btn ${filter === t ? 'active' : ''}`}
                    onClick={() => setFilter(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="filter-chips">
                {statuses.map(s => (
                  <div 
                    key={s} 
                    className={`chip ${statusFilter === s ? 'active' : ''}`}
                    onClick={() => setStatusFilter(s)}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {filteredEvents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><Calendar size={24} /></div>
              <div className="empty-state-title">No events found</div>
              <div className="empty-state-desc">Try adjusting your filters or search query.</div>
            </div>
          ) : (
            <div className="grid-2">
              {filteredEvents.map(event => {
                const dateObj = new Date(event.date);
                const month = dateObj.toLocaleString('en-US', { month: 'short' });
                const day = dateObj.getDate();
                const progress = event.maxSeats ? (event.registeredCount / event.maxSeats) * 100 : 0;
                
                return (
                  <div key={event.id} className="event-card flex flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="event-card-date">
                      <div className="event-date-block">
                        <span className="event-month">{month}</span>
                        <span className="event-day">{day}</span>
                      </div>
                      <div className="flex gap-2" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        <div className={`badge ${event.status === 'upcoming' ? 'badge-new' : event.status === 'ongoing' ? 'badge-success' : 'badge-muted'}`}>
                          {event.status.toUpperCase()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col" style={{ padding: 'var(--space-6)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div className="badge badge-outline mb-3 w-fit" style={{ width: 'fit-content', marginBottom: 'var(--space-3)' }}>{event.domain}</div>
                      <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                      <p className="text-sm text-muted mb-6 flex-1">{event.description}</p>
                      
                      <div className="grid-2 mb-6" style={{ marginBottom: 'var(--space-6)', rowGap: 'var(--space-2)' }}>
                        <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex' }}><Clock size={16} /> {event.time}</div>
                        <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex' }}><MapPin size={16} /> {event.mode === 'online' ? 'Online' : event.venue}</div>
                      </div>

                      {event.maxSeats && event.status === 'upcoming' && (
                        <div className="mb-6" style={{ marginBottom: 'var(--space-6)' }}>
                          <div className="flex justify-between text-xs text-muted mb-2" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                            <span><Users size={12} className="inline mr-1" /> {event.registeredCount} Registered</span>
                            <span>{event.maxSeats - event.registeredCount} Spots Left</span>
                          </div>
                          <div className="progress-bar">
                            <div className="progress-fill blue" style={{ width: `${progress}%` }}></div>
                          </div>
                        </div>
                      )}

                      <div className="mt-auto" style={{ marginTop: 'auto' }}>
                        {event.status === 'upcoming' ? (
                          <Link href={`/events/${event.id}`} className="btn btn-primary w-full">RSVP NOW</Link>
                        ) : (
                          <Link href={`/events/${event.id}`} className="btn btn-secondary w-full">View Details</Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {filteredEvents.length > 0 && (
            <div className="pagination">
              <button disabled>&lt;</button>
              <button className="active">1</button>
              <button>2</button>
              <button>&gt;</button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
