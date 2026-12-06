import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, CircleDashed, Clock3, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';

export default function Dashboard() {
  const { user } = useAuth(); const [tasks,setTasks] = useState([]); const [error,setError] = useState(''); const [modal,setModal] = useState(false); const [editing,setEditing] = useState(null); const [saving,setSaving] = useState(false);
  async function load() { try { const data=await api('/tasks'); setTasks(data.tasks || []); setError(''); } catch(e) { setError(e.message); } }
  useEffect(()=>{load();},[]);
  const stats = useMemo(()=>({ total:tasks.length, pending:tasks.filter(t=>t.status==='Pending').length, progress:tasks.filter(t=>t.status==='In Progress').length, completed:tasks.filter(t=>t.status==='Completed').length }),[tasks]);
  const recent = [...tasks].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);
  async function save(payload) { setSaving(true); try { if(editing) await api(`/tasks/${editing._id}`,{method:'PUT',body:JSON.stringify(payload)}); else await api('/tasks',{method:'POST',body:JSON.stringify(payload)}); setModal(false);setEditing(null);await load(); } catch(e){setError(e.message);} finally{setSaving(false);} }
  async function remove(task) { if(!window.confirm(`Delete "${task.title}"?`))return; try{await api(`/tasks/${task._id}`,{method:'DELETE'});await load();}catch(e){setError(e.message);} }
  async function status(task,next) { try{await api(`/tasks/${task._id}`,{method:'PUT',body:JSON.stringify({status:next})});await load();}catch(e){setError(e.message);} }
  return <><div className="page-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h1>Good {new Date().getHours()<12?'morning':new Date().getHours()<18?'afternoon':'evening'}, {user?.name?.split(' ')[0]} <span className="wave">✦</span></h1><p>Here's a snapshot of what you're working on.</p></div><button className="btn btn-primary" onClick={()=>{setEditing(null);setModal(true);}}><Plus size={17}/> New task</button></div>
    {error && <div className="alert-error page-alert">{error}</div>}
    <div className="stats-grid"><Stat icon={CircleDashed} label="Total tasks" value={stats.total} note="Across your workspace"/><Stat icon={Clock3} label="In progress" value={stats.progress} note="Work underway"/><Stat icon={CheckCircle2} label="Completed" value={stats.completed} note="Tasks finished"/></div>
    <div className="dashboard-grid"><section className="panel task-panel"><div className="panel-heading"><div><h2>Recent tasks</h2><p>Your latest activity</p></div><Link to="/tasks" className="text-link">View all <ArrowRight size={15}/></Link></div>{recent.length ? <div className="task-list">{recent.map(t=><TaskItem key={t._id} task={t} onEdit={t=>{setEditing(t);setModal(true);}} onDelete={remove} onStatus={status}/>)}</div> : <Empty onAdd={()=>setModal(true)}/>}</section>
      <aside className="panel focus-panel"><div className="focus-icon"><Sparkles size={20}/></div><span className="eyebrow">YOUR PROGRESS</span><h2>Small steps.<br/>Real momentum.</h2><p>You've completed <strong>{stats.completed}</strong> {stats.completed===1?'task':'tasks'} so far. Keep building that momentum.</p><div className="progress-track"><span style={{width:`${stats.total ? stats.completed/stats.total*100 : 0}%`}}/></div><div className="progress-caption"><span>Completion rate</span><strong>{stats.total ? Math.round(stats.completed/stats.total*100) : 0}%</strong></div><Link to="/tasks" className="btn btn-dark btn-full">Go to my tasks <ArrowRight size={16}/></Link></aside></div>
    {modal && <TaskForm task={editing} onClose={()=>{setModal(false);setEditing(null);}} onSave={save} saving={saving}/>}</>;
}
function Stat({icon:Icon,label,value,note}){return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={18}/></span></div><strong>{value}</strong><small>{note}</small></div>}
function Empty({onAdd}){return <div className="empty-state"><div className="empty-icon"><CheckCircle2 size={25}/></div><h3>Your task list is clear</h3><p>Create your first task and start making progress.</p><button className="btn btn-primary" onClick={onAdd}><Plus size={16}/> Create a task</button></div>}
