'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'Projects', path: '/projects' },
    { name: 'Resources', path: '/resources' },
    { name: 'Team', path: '/team' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 'var(--navbar-h)',
      background: 'var(--bg-glass)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--bg-glass-border)', zIndex: 200,
      display: 'flex', alignItems: 'center'
    }}>
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', position: 'relative', width: 24, height: 24 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: 16, height: 16, border: '2px solid var(--text-primary)' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, border: '2px solid var(--text-primary)', background: 'var(--bg-card)' }} />
          </div>
          <span style={{ fontWeight: 800, letterSpacing: '0.05em', fontSize: '1rem' }}>CODING CLUB</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6" style={{ display: 'none' }}>
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.path}
              style={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: pathname === link.path ? 'var(--text-primary)' : 'var(--text-muted)',
                transition: 'color var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = pathname === link.path ? 'var(--text-primary)' : 'var(--text-muted)'}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 768px) {
            .md\\:flex { display: flex !important; }
            .md\\:hidden { display: none !important; }
          }
        `}} />

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div style={{ position: 'relative' }}>
            <button className="btn-icon btn-ghost" onClick={() => setNotificationsOpen(!notificationsOpen)}>
              <Bell size={20} />
              <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, background: 'var(--error)', borderRadius: '50%' }} />
            </button>
            {notificationsOpen && (
              <div style={{
                position: 'absolute', top: '100%', right: 0, marginTop: '8px',
                width: 320, background: 'var(--bg-card-solid)', border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', padding: 'var(--space-4)',
                display: 'flex', flexDirection: 'column', gap: 'var(--space-2)'
              }}>
                <span className="text-sm font-semibold mb-2">Notifications</span>
                <div style={{ padding: 'var(--space-2)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                  <span className="text-xs text-muted block mb-1">2 hours ago</span>
                  <span className="text-sm">Your project "DevConnect" was accepted!</span>
                </div>
                <div style={{ padding: 'var(--space-2)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                  <span className="text-xs text-muted block mb-1">Yesterday</span>
                  <span className="text-sm">HackClub 2026 registrations are open.</span>
                </div>
              </div>
            )}
          </div>

          <button className="btn-icon btn-ghost" onClick={toggle}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <Link href="/apply" className="hidden md:flex btn btn-primary btn-sm">JOIN US</Link>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden btn-icon btn-ghost" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'var(--bg-card-solid)', borderBottom: '1px solid var(--border-default)',
          padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)',
          boxShadow: 'var(--shadow-md)'
        }}>
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.path}
              style={{
                fontSize: '1rem',
                fontWeight: 500,
                color: pathname === link.path ? 'var(--text-primary)' : 'var(--text-secondary)',
                padding: 'var(--space-2) 0',
                borderBottom: '1px solid var(--border-subtle)'
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/apply" className="btn btn-primary" style={{ marginTop: 'var(--space-2)' }} onClick={() => setMobileMenuOpen(false)}>
            JOIN US
          </Link>
        </div>
      )}
    </nav>
  );
}
