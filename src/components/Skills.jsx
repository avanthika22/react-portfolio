import React from 'react'

const skills = [
  { group: 'Frontend', items: ['React 18', 'TypeScript', 'Angular 17', 'Redux', 'Hooks', 'HTML5', 'CSS3', 'Tailwind', 'Bootstrap'] },
  { group: 'Backend', items: ['Java (Spring Boot, Security, MVC)', 'Node.js', 'Express', 'REST APIs', 'Microservices'] },
  { group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'] },
  { group: 'Cloud & DevOps', items: ['AWS (EC2, Lambda, S3)', 'GCP (Cloud Run, Pub/Sub)', 'Terraform', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD'] },
  { group: 'Messaging & Streaming', items: ['Kafka', 'Pub/Sub', 'Event-Driven Architecture'] },
  { group: 'Testing', items: ['JUnit', 'Jest', 'Playwright', 'Cypress', 'Postman', 'Mockito', 'TDD/BDD'] },
  { group: 'Practices', items: ['Agile Scrum', 'CI/CD', 'Code Reviews', 'Performance Optimization', 'Infrastructure as Code'] },
]

export default function Skills() {
  return (
    <div className="container">
      <h2 style={{marginBottom:6}}>Skills</h2>
      <p style={{color:'var(--muted)', marginTop:0}}>Here are the list of skills</p>
      <div className="grid cols-3">
        {skills.map(s => (
          <div key={s.group} className="card">
            <h3>{s.group}</h3>
            <p>{s.items.join(' • ')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
