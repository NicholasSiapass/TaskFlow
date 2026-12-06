import { CalendarDays, Check, Pencil, Trash2 } from 'lucide-react';

export default function TaskItem({ task, onEdit, onDelete, onStatus }) {
  const due = task.dueDate ? new Date(task.dueDate) : null;
  const overdue = due && due < new Date(new Date().toDateString()) && task.status !== 'Completed';
  return (
    <article className={`task-item ${task.status === 'Completed' ? 'task-done' : ''}`}>
      <button className={`task-check ${task.status === 'Completed' ? 'checked' : ''}`} onClick={() => onStatus(task, task.status === 'Completed' ? 'Pending' : 'Completed')} aria-label="Toggle task completion">{task.status === 'Completed' && <Check size={14}/>}</button>
      <div className="task-main"><div className="task-title-row"><h3>{task.title}</h3><span className={`priority priority-${task.priority?.toLowerCase()}`}>{task.priority}</span></div>{task.description && <p>{task.description}</p>}<div className="task-meta"><span className={`status status-${task.status?.toLowerCase().replace(' ', '-')}`}>{task.status}</span>{due && <span className={overdue ? 'due overdue' : 'due'}><CalendarDays size={13}/>{due.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}{overdue ? ' · Overdue' : ''}</span>}</div></div>
      <div className="task-actions"><button className="icon-button" onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={16}/></button><button className="icon-button danger-hover" onClick={() => onDelete(task)} aria-label="Delete task"><Trash2 size={16}/></button></div>
    </article>
  );
}
