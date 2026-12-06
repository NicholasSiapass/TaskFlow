import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthPage } from './Login';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) { e.preventDefault(); setError(''); setBusy(true); try { await register(form.name, form.email, form.password); navigate('/dashboard'); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <AuthPage title="Create your account" subtitle="Start organizing your work today."><form className="auth-form" onSubmit={submit}><label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" minLength="2" maxLength="50" required/></label><label>Email address<input type="email" autoComplete="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required/></label><label>Password<input type="password" autoComplete="new-password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters" minLength="8" required/></label>{error && <div className="alert-error">{error}</div>}<button className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Creating account...' : 'Create account'}</button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></AuthPage>;
}
