import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) { e.preventDefault(); setError(''); setBusy(true); try { await login(form.email, form.password); navigate('/dashboard'); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <AuthPage title="Welcome back" subtitle="Pick up where you left off."><form className="auth-form" onSubmit={submit}><label>Email address<input type="email" autoComplete="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required/></label><label>Password<input type="password" autoComplete="current-password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Enter your password" required/></label>{error && <div className="alert-error">{error}</div>}<button className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button></form><p className="auth-switch">New to TaskFlow? <Link to="/register">Create an account</Link></p></AuthPage>;
}

export function AuthPage({ children, title, subtitle }) {
  return <div className="auth-page"><Link to="/" className="auth-back"><ArrowLeft size={16}/> Back to home</Link><div className="auth-card"><Link to="/" className="brand auth-brand"><span className="brand-icon"><CheckSquare size={20}/></span><span>taskflow<span className="brand-dot">.</span></span></Link><div className="auth-heading"><h1>{title}</h1><p>{subtitle}</p></div>{children}</div><p className="auth-foot">A little progress adds up.</p></div>;
}
