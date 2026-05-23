'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Calendar, Users, FileText, Award, Image, Bell, MessageSquare, Settings, LogOut } from 'lucide-react';
import { CURRENT_USER } from '@/lib/mock-data';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = CURRENT_USER;

  const navGroups = [
    {
      label: 'Main',
      items: [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
      ]
    },
    {
      label: 'Manage',
      items: [
        { name: 'Events', path: '/admin/events', icon: Calendar },
        { name: 'Users', path: '/admin/users', icon: Users },
        { name: 'Submissions', path: '/admin/submissions', icon: FileText },
        { name: 'Certificates', path: '/admin/certificates', icon: Award },
      ]
    },
    {
      label: 'Content',
      items: [
        { name: 'Gallery', path: '/admin/gallery', icon: Image },
        { name: 'Announcements', path: '/admin/announcements', icon: Bell },
        { name: 'Feedback', path: '/admin/feedback', icon: MessageSquare },
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-secondary" style={{ display: 'flex', height: '100vh', background: 'var(--bg-secondary)', overflow: 'hidden' }}>
      
      {/* SIDEBAR */}
      <aside className="sidebar" style={{ width: 'var(--sidebar-w)', flexShrink: 0, height: '100%', borderRight: '1px solid var(--border-default)', background: 'var(--bg-card-solid)', display: 'flex', flexDirection: 'column' }}>
        
        {/* Brand */}
        <div className="p-6 border-b border-default mb-4" style={{ padding: 'var(--space-6)', borderBottom: '1px solid var(--border-default)', marginBottom: 'var(--space-4)' }}>
          <Link href="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', position: 'relative', width: 24, height: 24 }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 16, height: 16, border: '2px solid var(--text-primary)' }} />
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, border: '2px solid var(--text-primary)', background: 'var(--bg-card)' }} />
            </div>
            <span style={{ fontWeight: 800, letterSpacing: '0.05em', fontSize: '0.875rem' }}>ADMIN PANEL</span>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4" style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-4)' }}>
          {navGroups.map((group, i) => (
            <div key={i} className="mb-6" style={{ marginBottom: 'var(--space-6)' }}>
              <div className="sidebar-section-label" style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-subtle)', padding: 'var(--space-2) 12px', marginBottom: 'var(--space-2)' }}>
                {group.label}
              </div>
              <div className="flex-col gap-1" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = pathname === item.path;
                  return (
                    <Link key={item.name} href={item.path} className={`sidebar-item ${isActive ? 'active' : ''}`} style={{ position: 'relative' }}>
                      <Icon size={18} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mb-6" style={{ marginBottom: 'var(--space-6)' }}>
            <div className="sidebar-section-label" style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-subtle)', padding: 'var(--space-2) 12px', marginBottom: 'var(--space-2)' }}>System</div>
            <div className="flex-col gap-1" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <Link href="/settings" className={`sidebar-item ${pathname === '/settings' ? 'active' : ''}`}><Settings size={18} /> Settings</Link>
              <Link href="/" className="sidebar-item text-error hover:bg-error-bg hover:text-error" style={{ color: 'var(--error)' }}><LogOut size={18} /> Exit Admin</Link>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-default mt-auto" style={{ padding: 'var(--space-4)', borderTop: '1px solid var(--border-default)', marginTop: 'auto' }}>
          <div className="flex items-center gap-3 p-2 rounded hover:bg-secondary cursor-pointer transition-fast" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: '8px', borderRadius: 'var(--radius-md)' }}>
            <div className="avatar avatar-sm">{user.name.charAt(0)}</div>
            <div className="flex-1 overflow-hidden" style={{ flex: 1, overflow: 'hidden' }}>
              <div className="text-sm font-semibold truncate" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
              <div className="text-xs text-muted capitalize">{user.role}</div>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto" style={{ flex: 1, overflowY: 'auto' }}>
        {children}
      </main>

    </div>
  );
}
