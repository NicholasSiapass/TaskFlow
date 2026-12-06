import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ListTodo, UserRound, Users, LogOut, CheckSquare, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const links = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/tasks', label: 'My tasks', icon: ListTodo },
    { to: '/profile', label: 'My profile', icon: UserRound },
    ...(user?.role === 'admin' ? [{ to: '/users', label: 'Users', icon: Users }] : [])
  ];
  function signOut() { logout(); navigate('/'); }
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><span className="brand-icon"><CheckSquare size={20}/></span><span>taskflow<span className="brand-dot">.</span></span></div>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18}/><span>{label}</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="user-mini"><div className="avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div><div className="user-mini-info"><strong>{user?.name}</strong><span>{user?.email}</span></div></div>
          <button className="nav-link logout-link" onClick={signOut}><LogOut size={18}/><span>Sign out</span></button>
        </div>
      </aside>
      {mobileOpen && <button className="mobile-overlay" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
          <div className="topbar-spacer" />
          <span className="topbar-date">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          <div className="avatar avatar-small">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div>
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
