import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, ListTodo } from 'lucide-react';
import { api } from '../services/api';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';

export default function Tasks() {
  const [tasks,setTasks]=useState([]);const [filter,setFilter]=useState('All');const [search,setSearch]=useState('');const [modal,setModal]=useState(false);const [editing,setEditing]=useState(null);const [saving,setSaving]=useState(false);const [error,setError]=useState('');
  async function load(){try{const d=await api('/tasks');setTasks(d.tasks||[]);setError('');}catch(e){setError(e.message);}}
  useEffect(()=>{load();},[]);
  const visible=useMemo(()=>tasks.filter(t=>(filter==='All'||t.status===filter)&&`${t.title} ${t.description||''}`.toLowerCase().includes(search.toLowerCase())),[tasks,filter,search]);
  async function save(payload){setSaving(true);try{if(editing)await api(`/tasks/${editing._id}`,{method:'PUT',body:JSON.stringify(payload)});else await api('/tasks',{method:'POST',body:JSON.stringify(payload)});setModal(false);setEditing(null);await load();}catch(e){setError(e.message);}finally{setSaving(false);}}
  async function remove(t){if(!window.confirm(`Delete "${t.title}"?`))return;try{await api(`/tasks/${t._id}`,{method:'DELETE'});await load();}catch(e){setError(e.message);}}
  async function status(t,next){try{await api(`/tasks/${t._id}`,{method:'PUT',body:JSON.stringify({status:next})});await load();}catch(e){setError(e.message);}}
  return <><div className="page-heading"><div><span className="eyebrow">STAY ORGANIZED</span><h1>My tasks</h1><p>Everything you need to get done, all in one place.</p></div><button className="btn btn-primary" onClick={()=>{setEditing(null);setModal(true);}}><Plus size={17}/> New task</button></div>
    {error&&<div className="alert-error page-alert">{error}</div>}
    <section className="panel tasks-page-panel"><div className="task-toolbar"><div className="filter-tabs">{['All','Pending','In Progress','Completed'].map(x=><button key={x} className={filter===x?'filter-active':''} onClick={()=>setFilter(x)}>{x}<span>{x==='All'?tasks.length:tasks.filter(t=>t.status===x).length}</span></button>)}</div><div className="search-box"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tasks..."/></div></div>
    {visible.length?<div className="task-list">{visible.map(t=><TaskItem key={t._id} task={t} onEdit={t=>{setEditing(t);setModal(true);}} onDelete={remove} onStatus={status}/>)}</div>:<div className="empty-state"><div className="empty-icon"><ListTodo size={25}/></div><h3>{search?'No matching tasks':'Nothing here yet'}</h3><p>{search?'Try another search term.':'Tasks matching this filter will appear here.'}</p><button className="btn btn-primary" onClick={()=>{setEditing(null);setModal(true);}}><Plus size={16}/> Create a task</button></div>}</section>
    {modal&&<TaskForm task={editing} onClose={()=>{setModal(false);setEditing(null);}} onSave={save} saving={saving}/>}</>;
}
