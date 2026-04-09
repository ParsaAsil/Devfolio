import { Icons } from './Icons'
import './Preview.css'

function ContactRow({ data }) {
  const items = [
    { icon: Icons.Mail, val: data.email },
    { icon: Icons.MapPin, val: data.location },
    { icon: Icons.Globe, val: data.website },
    { icon: Icons.Github, val: data.github },
    { icon: Icons.Linkedin, val: data.linkedin },
  ].filter((i) => i.val)

  return (
    <div className="preview-contact">
      {items.map((item, i) => (
        <span key={i} className="preview-contact-item">
          <item.icon /> {item.val}
        </span>
      ))}
    </div>
  )
}

function SkillBadges({ skills, className = '' }) {
  return (
    <div className={`preview-skills ${className}`}>
      {skills.map((s, i) => (
        <span key={i} className="preview-skill-badge">{s}</span>
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════
   TEMPLATE: Modern
   ═══════════════════════════════════════ */
function ModernTemplate({ data }) {
  return (
    <div className="preview-page preview-modern">
      <header className="modern-header">
        <h1 className="modern-name">{data.name || 'Your Name'}</h1>
        <p className="modern-title">{data.title || 'Your Title'}</p>
        <ContactRow data={data} />
      </header>

      {data.summary && (
        <section className="preview-section">
          <h2 className="preview-heading">Summary</h2>
          <p className="preview-text">{data.summary}</p>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="preview-section">
          <h2 className="preview-heading">Skills</h2>
          <SkillBadges skills={data.skills} />
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="preview-section">
          <h2 className="preview-heading">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="preview-entry">
              <div className="preview-entry-title">{exp.role}</div>
              <div className="preview-entry-sub">
                {exp.company} <span className="preview-entry-period">· {exp.period}</span>
              </div>
              {exp.description && <p className="preview-text">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section className="preview-section">
          <h2 className="preview-heading">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="preview-entry">
              <div className="preview-entry-title">{edu.degree}</div>
              <div className="preview-entry-sub">
                {edu.school} <span className="preview-entry-period">· {edu.period}</span>
              </div>
              {edu.description && <p className="preview-text">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="preview-section">
          <h2 className="preview-heading">Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="preview-entry">
              <div className="preview-entry-title">
                {proj.name}
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noreferrer" className="preview-link-icon">
                    <Icons.Link />
                  </a>
                )}
              </div>
              {proj.description && <p className="preview-text">{proj.description}</p>}
              <SkillBadges skills={proj.tech} className="preview-skills--small" />
            </div>
          ))}
        </section>
      )}

      <div className="preview-footer">Built with DevFolio</div>
    </div>
  )
}

/* ═══════════════════════════════════════
   TEMPLATE: Minimal
   ═══════════════════════════════════════ */
function MinimalTemplate({ data }) {
  return (
    <div className="preview-page preview-minimal">
      <header className="minimal-header">
        <h1 className="minimal-name">{data.name || 'Your Name'}</h1>
        <p className="minimal-title">{data.title || 'Your Title'}</p>
        <ContactRow data={data} />
      </header>

      {data.summary && (
        <section className="preview-section">
          <p className="preview-text" style={{ fontStyle: 'italic', borderLeft: '3px solid #ccc', paddingLeft: 16 }}>
            {data.summary}
          </p>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="preview-section">
          <h2 className="minimal-heading">Skills</h2>
          <p className="preview-text">{data.skills.join(' · ')}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="preview-section">
          <h2 className="minimal-heading">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="minimal-entry">
              <div className="minimal-entry-row">
                <span className="minimal-entry-title">{exp.role}</span>
                <span className="minimal-entry-period">{exp.period}</span>
              </div>
              <div className="minimal-entry-company">{exp.company}</div>
              {exp.description && <p className="preview-text">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section className="preview-section">
          <h2 className="minimal-heading">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="minimal-entry">
              <div className="minimal-entry-row">
                <span className="minimal-entry-title">{edu.degree}</span>
                <span className="minimal-entry-period">{edu.period}</span>
              </div>
              <div className="minimal-entry-company">{edu.school}</div>
              {edu.description && <p className="preview-text">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="preview-section">
          <h2 className="minimal-heading">Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="minimal-entry">
              <div className="minimal-entry-title">
                {proj.name}
                {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="preview-link-icon"><Icons.Link /></a>}
              </div>
              {proj.description && <p className="preview-text">{proj.description}</p>}
              {proj.tech.length > 0 && (
                <p className="preview-text" style={{ fontSize: 11, color: '#888' }}>{proj.tech.join(' · ')}</p>
              )}
            </div>
          ))}
        </section>
      )}

      <div className="preview-footer">Built with DevFolio</div>
    </div>
  )
}

/* ═══════════════════════════════════════
   TEMPLATE: Bold
   ═══════════════════════════════════════ */
function BoldTemplate({ data }) {
  return (
    <div className="preview-page preview-bold">
      <header className="bold-header">
        <h1 className="bold-name">{data.name || 'Your Name'}</h1>
        <div className="bold-title">{data.title || 'Your Title'}</div>
        <ContactRow data={data} />
      </header>

      {data.summary && (
        <section className="preview-section">
          <h2 className="bold-heading">About</h2>
          <p className="preview-text">{data.summary}</p>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="preview-section">
          <h2 className="bold-heading">Tech Stack</h2>
          <SkillBadges skills={data.skills} className="bold-skills" />
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="preview-section">
          <h2 className="bold-heading">Work</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="bold-entry">
              <div className="bold-entry-dot" />
              <div className="bold-entry-content">
                <div className="bold-entry-title">{exp.role}</div>
                <div className="bold-entry-sub">{exp.company} — {exp.period}</div>
                {exp.description && <p className="preview-text">{exp.description}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section className="preview-section">
          <h2 className="bold-heading">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="bold-entry">
              <div className="bold-entry-dot" />
              <div className="bold-entry-content">
                <div className="bold-entry-title">{edu.degree}</div>
                <div className="bold-entry-sub">{edu.school} — {edu.period}</div>
                {edu.description && <p className="preview-text">{edu.description}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="preview-section">
          <h2 className="bold-heading">Projects</h2>
          <div className="bold-projects-grid">
            {data.projects.map((proj) => (
              <div key={proj.id} className="bold-project-card">
                <div className="bold-entry-title">
                  {proj.name}
                  {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="preview-link-icon"><Icons.Link /></a>}
                </div>
                {proj.description && <p className="preview-text">{proj.description}</p>}
                <SkillBadges skills={proj.tech} className="preview-skills--small" />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="preview-footer">Built with DevFolio</div>
    </div>
  )
}

/* ═══════════════════════════════════════
   MAIN PREVIEW COMPONENT
   ═══════════════════════════════════════ */
export default function Preview({ data, template }) {
  const templates = {
    modern: ModernTemplate,
    minimal: MinimalTemplate,
    bold: BoldTemplate,
  }
  const Template = templates[template] || ModernTemplate

  return (
    <div className="preview-wrapper">
      <div className="preview-container" id="resume-preview">
        <Template data={data} />
      </div>
    </div>
  )
}
