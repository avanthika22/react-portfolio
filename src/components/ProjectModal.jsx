import React, { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [project])

  if (!project) return null

  return (
    <div style={backdrop} onClick={onClose} role="dialog" aria-modal="true">
      <div style={modal} onClick={e => e.stopPropagation()}>
        <h3 style={{marginTop:0}}>{project.title}</h3>
        <p style={{color:'var(--muted)'}}>{project.desc}</p>
        <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:12}}>
          {project.tags.map(t => <span className="tag" key={t}>{t}</span>)}
        </div>
        <div style={{display:'flex', gap:10}}>
          <a className="cta primary" href="#" onClick={(e)=>e.preventDefault()}>Live Demo</a>
          <a className="cta secondary" href="#" onClick={(e)=>e.preventDefault()}>Source</a>
        </div>
        <button onClick={onClose} className="cta secondary" style={{marginTop:16}}>Close</button>
      </div>
    </div>
  )
}

const backdrop = {
  position:'fixed', inset:0, background:'rgba(0,0,0,.5)', display:'grid', placeItems:'center', zIndex:100
}
const modal = {
  width:'min(680px, 92%)', background:'var(--bg-elev)', border:'1px solid var(--border)',
  borderRadius:14, padding:18, boxShadow:'var(--shadow)'
}
