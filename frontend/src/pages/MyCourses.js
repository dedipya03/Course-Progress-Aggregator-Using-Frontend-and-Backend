import React, { useEffect, useState } from "react";
import api from "../api";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editProgress, setEditProgress] = useState(0);
  const [msg, setMsg] = useState('');

  async function fetchCourses() {
    try {
      const res = await api.get('/api/courses');
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { fetchCourses(); }, []);

  async function saveProgress(index) {
    const c = courses[index];
    try {
      const res = await api.put(`/api/courses/${c._id}`, { progress: editProgress });
      setMsg('Saved');
      const updated = [...courses];
      updated[index] = res.data.course;
      setCourses(updated);
      setEditIndex(null);
    } catch (err) {
      setMsg('Save failed');
    }
  }

  async function handleDelete(index) {
    const c = courses[index];
    if (!window.confirm('Delete course?')) return;
    try {
      await api.delete(`/api/courses/${c._id}`);
      const updated = courses.filter((_, i) => i !== index);
      setCourses(updated);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="card">
      <h3>My Courses</h3>
      {msg && <p>{msg}</p>}
      {courses.length === 0 ? <p>No courses yet.</p> : (
        <ul style={{listStyle:'none', padding:0}}>
          {courses.map((c, i) => (
            <li key={c._id} className="course-row">
              <div style={{minWidth:240}}>
                <b>{c.name}</b>
                <div className="small">Platform: {c.platform} {c.link ? <>• <a href={c.link} target="_blank" rel="noreferrer">link</a></> : null}</div>
              </div>

              <div>Progress: <b>{c.progress}%</b></div>
              <div>Duration: {c.durationHours ?? 0} hrs</div>

              {editIndex === i ? (
                <>
                  <input type="number" min="0" max="100" value={editProgress} onChange={e=>setEditProgress(Number(e.target.value))} style={{width:90}}/>
                  <button onClick={()=>saveProgress(i)}>Save</button>
                  <button className="secondary" onClick={()=>setEditIndex(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={()=>{ setEditIndex(i); setEditProgress(c.progress ?? 0); }}>Edit</button>
                  <button className="secondary" onClick={()=>handleDelete(i)}>Delete</button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
