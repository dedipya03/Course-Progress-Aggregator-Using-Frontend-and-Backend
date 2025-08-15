import React, { useState } from "react";
import api from "../api";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg('');
    try {
      const res = await api.post('/api/auth/signup', form);
      setMsg('Signup successful — you may now log in.');
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      setMsg(err.response?.data?.error || 'Signup failed');
    }
  }

  return (
    <div className="card">
      <h2>📝 Signup</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleSubmit} className="add-form">
        <label>Name: <input name="name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required/></label>
        <label>Email: <input name="email" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} required/></label>
        <label>Password: <input name="password" type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} required/></label>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
