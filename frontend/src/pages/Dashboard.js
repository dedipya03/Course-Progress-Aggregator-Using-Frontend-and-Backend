import React, { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCourses() {
    try {
      const res = await api.get('/api/courses');
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(()=> { fetchCourses(); }, []);

  const completed = courses.filter(c => c.progress === 100).length;
  const total = courses.length;

  return (
    <div className="card">
      <h2>📊 Dashboard</h2>
      {loading ? <p>Loading...</p> : (
        <>
          <p>Total courses: {total}</p>
          <p>Completed: {completed}</p>

          {courses.map(c => (
            <div key={c._id} style={{marginBottom:12}}>
              <strong>{c.name}</strong>
              <div style={{background:'#eee', height:10, borderRadius:6, overflow:'hidden', marginTop:6}}>
                <div style={{width:`${c.progress}%`, height:'100%', background:'#4f46e5'}}></div>
              </div>
              <small>{c.progress}%</small>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
