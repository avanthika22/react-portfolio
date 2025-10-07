import React from 'react'

const ROLES = [
  { company: 'Capital One', title: 'Software Engineer', period: 'Jan 2024 — Present', bullets: [
    'Built transaction microservices in Java Spring Boot (GCP Cloud Run) handling 5 M+ financial operations/day with 99.99 % uptime.',
    'Developed React (TypeScript) micro-frontend dashboards enabling independent module deployments → 25 % faster releases.',
    'Secured end-to-end APIs with Spring Security & JWT, ensuring compliance with internal audit standards.',
    'Tuned MongoDB / PostgreSQL indexes and partitioning, reducing query latency by 40 % for high-volume services.',
    'Expanded test coverage to 85 % (JUnit, Jest, Playwright) → 30 % fewer production regressions across releases.',
    'Automated CI/CD with Jenkins & Terraform, reducing deployment time by 50 %.',
    'Shipped CI/CD with GitHub Actions & Terraform; zero‑downtime blue‑green deploys.'
  ]},
  { company: 'Tata 1mg', title: 'Software Engineer', period: 'Aug 2021 — Aug 2022', bullets: [
    'Re-engineered patient scheduling platform with React + Spring Boot + MongoDB, supporting 10 K+ daily bookings.',
    'Migrated legacy monolith → microservices architecture, cutting deployment time by 40 % and enabling horizontal scaling.',
    'Built Kafka pipelines for real-time sync across patient records & billing → 25 % boost in data reliability.',
    'Ensured HIPAA compliance via role-based access control and data encryption.',
    'Increased automated test coverage to 90 % (JUnit, Postman, Jest), reducing post-release issues by 35 %.',
   
  ]},
  { company: 'Phone Pe', title: 'Software Engineer Intern', period: 'May 2020 — Jul 2021', bullets: [
    'Scaled Spring Boot ledger microservice from 15 → 150 RPS for neobanking payouts, ensuring real-time settlements.',
    'Designed Node.js REST APIs bridging legacy SOAP services → 20 % faster transaction latency',
    'Optimized PostgreSQL schema & indexing, achieving 40 % faster queries on billions of ledger records.',
    'Created React portal for real-time payment tracking and alert visualization.',
    
  ]}
]

export default function Experience() {
  return (
    <div className="container">
      <h2 style={{marginBottom:6}}>Experience</h2>
      <p style={{color:'var(--muted)', marginTop:0}}>Timeline</p>
      <div className="timeline">
        {ROLES.map((r,i) => (
          <div key={i} className="timeline-item card">
            <h3 style={{margin:'0 0 4px 0'}}>{r.title} · {r.company}</h3>
            <div className="tag">{r.period}</div>
            <ul>
              {r.bullets.map((b,bi)=><li key={bi}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
