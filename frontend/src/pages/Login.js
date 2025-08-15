import React, { useState } from "react";
import api from "../api";
import { setAuthToken } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await api.post('/api/auth/login', form);
      const data = res.data;
      // Save token & user
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setAuthToken(data.token);
      if (onLogin) onLogin(data);
      nav('/dashboard');
    } catch (error) {
      setErr(error.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="card">
      <h2>🔑 Login</h2>
      {err && <p style={{color:'red'}}>{err}</p>}
      <form onSubmit={handleSubmit} className="add-form">
        <label>Email: <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/></label>
        <label>Password: <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/></label>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
