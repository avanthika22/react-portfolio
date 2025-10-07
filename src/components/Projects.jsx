import React, { useMemo, useState } from 'react'
import ProjectModal from './ProjectModal.jsx'

const DATA = [
  { id: 1, title: 'Loan Approval Prediction' , desc: 'A machine learning-based loan approval prediction system that automates and enhances credit decision-making using applicant financial and demographic data to ensure faster, fairer, and more accurate lending outcomes.', tags: ['Python','Numpy','Pandas'] },
  { id: 2, title: 'Healthcare Scheduling & Analytics Dashboard', desc: 'Developed React + Spring Boot platform for hospital resource management and real-time analytics (Chart.js, Kafka). Improved data consistency by 30 % and reduced staff scheduling time by 25 %.', tags: ['React','Spring Boot','MongoDB' , 'Kafka'] }
]

const TAGS = []

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)

  const filtered = useMemo(() => {
    if (filter === 'All') return DATA
    return DATA.filter(p => p.tags.includes(filter))
  }, [filter])

  return (
    <div className="container">
      <h2 style={{marginBottom:6}}>Projects</h2>
      <p style={{color:'var(--muted)', marginTop:0}}>Quick details of the Projects I have worked on</p>

      <div className="filters" role="tablist" aria-label="Project filters">
        {TAGS.map(t => (
          <button key={t} className={'filter-btn ' + (filter===t ? 'active' : '')} onClick={() => setFilter(t)}>{t}</button>
        ))}
      </div>

      <div className="grid cols-3">
        {filtered.map(p => (
          <article key={p.id} className="card" onClick={() => setOpen(p)} role="button" aria-label={`Open ${p.title}`}>
            <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
              {p.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </article>
        ))}
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </div>
  )
}
