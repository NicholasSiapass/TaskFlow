import { useEffect, useState } from 'react';
import { Shield, Trash2, Users as UsersIcon } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Users(){
 const [users,setUsers]=useState([]);const [error,setError]=useState('');const [busy,setBusy]=useState('');
 const {user}=useAuth();
 async function load(){try{const d=await api('/users');setUsers(d.users||[]);setError('');}catch(e){setError(e.message);}}
 useEffect(()=>{load();},[]);
 async function remove(target){if(target._id===user?.id||target._id===user?._id){setError('You cannot delete your own account here.');return;}if(!window.confirm(`Permanently delete ${target.name}? Their tasks will also be deleted.`))return;setBusy(target._id);try{await api(`/users/${target._id}`,{method:'DELETE'});await load();}catch(e){setError(e.message);}finally{setBusy('');}}
 return <><div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>User management</h1><p>View and manage TaskFlow accounts.</p></div><div className="admin-count"><UsersIcon size={18}/>{users.length} users</div></div>{error&&<div className="alert-error page-alert">{error}</div>}<section className="panel users-panel"><div className="panel-heading"><div><h2>Registered users</h2><p>Account directory</p></div></div>{users.length?<div className="users-table-wrap"><table className="users-table"><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Joined</th><th></th></tr></thead><tbody>{users.map(u=><tr key={u._id}><td><div className="table-user"><span className="avatar table-avatar">{u.name?.charAt(0)?.toUpperCase()}</span><strong>{u.name}</strong></div></td><td>{u.email}</td><td><span className={`role-pill ${u.role==='admin'?'role-admin':''}`}>{u.role==='admin'&&<Shield size={12}/ >}{u.role}</span></td><td>{new Date(u.createdAt).toLocaleDateString()}</td><td><button className="icon-button danger-hover" disabled={busy===u._id||u._id===user?.id||u._id===user?._id} onClick={()=>remove(u)} title="Delete user"><Trash2 size={16}/></button></td></tr>)}</tbody></table></div>:<div className="empty-state"><UsersIcon size={28}/><h3>No users found</h3></div>}</section></>;
}
