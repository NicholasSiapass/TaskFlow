import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { title: '', description: '', status: 'Pending', priority: 'Medium', dueDate: '' };

export default function TaskForm({ task, onClose, onSave, saving }) {
  const [form, setForm] = useState(empty);
  useEffect(() => {
    if (task) setForm({ title: task.title || '', description: task.description || '', status: task.status || 'Pending', priority: task.priority || 'Medium', dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' });
    else setForm(empty);
  }, [task]);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function submit(e) { e.preventDefault(); onSave({ ...form, dueDate: form.dueDate || null }); }
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <form className="modal-card" onSubmit={submit}>
        <div className="modal-head"><div><span className="eyebrow">{task ? 'UPDATE TASK' : 'NEW TASK'}</span><h2>{task ? 'Edit task' : 'Create a task'}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={20}/></button></div>
        <label>Task title<input name="title" value={form.title} onChange={change} placeholder="What needs to get done?" required minLength="2" maxLength="120" /></label>
        <label>Description<textarea name="description" value={form.description} onChange={change} placeholder="Add a few details..." rows="3" /></label>
        <div className="form-grid">
          <label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label>
          <label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label>
        </div>
        <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
        <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}</button></div>
      </form>
    </div>
  );
}
