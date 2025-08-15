import React, { useState } from "react";
import api from "../api";

export default function AddCourse() {
  const [form, setForm] = useState({ platform: 'manual', name: '', link: '', progress: 0, durationHours: 0 });
  const [msg, setMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg('');
    try {
      const res = await api.post('/api/courses', form);
      setMsg(res.data.message || 'Saved');
      setForm({ platform:'manual', name:'', link:'', progress:0, durationHours:0 });
    } catch (err) {
      setMsg(err.response?.data?.error || 'Failed to save');
    }
  }

  return (
    <div className="card">
      <h3>Add / Update Course</h3>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleSubmit} className="add-form">
        <label>Course Name: <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/></label>
        <label>Platform: <input value={form.platform} onChange={e=>setForm({...form, platform:e.target.value})}/></label>
        <label>Link: <input value={form.link} onChange={e=>setForm({...form, link:e.target.value})}/></label>
        <label>Progress %: <input type="number" min="0" max="100" value={form.progress} onChange={e=>setForm({...form, progress: Number(e.target.value)})}/></label>
        <label>Duration Hours: <input type="number" min="0" step="0.1" value={form.durationHours} onChange={e=>setForm({...form, durationHours: Number(e.target.value)})}/></label>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
