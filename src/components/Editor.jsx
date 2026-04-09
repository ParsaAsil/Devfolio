import { useState } from 'react'
import { Input, Badge, Btn, Card, SectionHeader } from './UI'
import { Icons } from './Icons'
import ItemCard from './ItemCard'
import ProjectCard from './ProjectCard'
import { uid, defaultData } from '../utils/defaultData'
import './Editor.css'

export default function Editor({ data, setData }) {
  const [collapsed, setCollapsed] = useState({})
  const [newSkill, setNewSkill] = useState('')

  const toggle = (key) => setCollapsed((p) => ({ ...p, [key]: !p[key] }))
  const update = (field) => (val) => setData((d) => ({ ...d, [field]: val }))

  const addSkill = () => {
    if (newSkill.trim() && !data.skills.includes(newSkill.trim())) {
      setData((d) => ({ ...d, skills: [...d.skills, newSkill.trim()] }))
      setNewSkill('')
    }
  }

  const addExperience = () =>
    setData((d) => ({
      ...d,
      experience: [...d.experience, { id: uid(), role: '', company: '', period: '', description: '' }],
    }))

  const addEducation = () =>
    setData((d) => ({
      ...d,
      education: [...d.education, { id: uid(), degree: '', school: '', period: '', description: '' }],
    }))

  const addProject = () =>
    setData((d) => ({
      ...d,
      projects: [...d.projects, { id: uid(), name: '', description: '', tech: [], link: '' }],
    }))

  return (
    <div className="editor">
      {/* Profile Card */}
      <Card>
        <div className="editor-profile-header">
          <div className="editor-avatar">
            {(data.name || '?')[0]?.toUpperCase()}
          </div>
          <div>
            <div className="editor-profile-name">{data.name || 'Your Name'}</div>
            <div className="editor-profile-title">{data.title || 'Your Title'}</div>
          </div>
        </div>
        <div className="editor-grid">
          <Input label="Full Name" value={data.name} onChange={update('name')} />
          <Input label="Title" value={data.title} onChange={update('title')} />
          <Input label="Email" value={data.email} onChange={update('email')} />
          <Input label="Location" value={data.location} onChange={update('location')} />
          <Input label="Website" value={data.website} onChange={update('website')} />
          <Input label="GitHub" value={data.github} onChange={update('github')} />
          <div className="editor-full-width">
            <Input label="LinkedIn" value={data.linkedin} onChange={update('linkedin')} />
          </div>
        </div>
        <Input label="Summary" value={data.summary} onChange={update('summary')} multiline rows={3} />
      </Card>

      {/* Skills */}
      <Card>
        <SectionHeader
          icon={Icons.Code}
          title="Skills"
          count={data.skills.length}
          collapsed={collapsed.skills}
          onToggle={() => toggle('skills')}
        />
        {!collapsed.skills && (
          <div className="animate-fade-in">
            <div className="editor-badges">
              {data.skills.map((s, i) => (
                <Badge
                  key={i}
                  onRemove={() => setData((d) => ({ ...d, skills: d.skills.filter((_, j) => j !== i) }))}
                >
                  {s}
                </Badge>
              ))}
            </div>
            <div className="editor-add-row">
              <input
                className="ui-input"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                placeholder="Add a skill..."
                style={{ flex: 1 }}
              />
              <Btn onClick={addSkill} variant="accent" small>
                <Icons.Plus /> Add
              </Btn>
            </div>
          </div>
        )}
      </Card>

      {/* Experience */}
      <Card>
        <SectionHeader
          icon={Icons.Briefcase}
          title="Experience"
          count={data.experience.length}
          collapsed={collapsed.exp}
          onToggle={() => toggle('exp')}
        />
        {!collapsed.exp && (
          <div className="animate-fade-in">
            {data.experience.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                fields={[
                  { key: 'role', label: 'Role', placeholder: 'Software Engineer' },
                  { key: 'company', label: 'Company', placeholder: 'Acme Inc.' },
                  { key: 'period', label: 'Period', placeholder: '2023 – Present' },
                  { key: 'description', label: 'Description', multiline: true },
                ]}
                onUpdate={(updated) =>
                  setData((d) => ({
                    ...d,
                    experience: d.experience.map((e) => (e.id === updated.id ? updated : e)),
                  }))
                }
                onDelete={(id) =>
                  setData((d) => ({ ...d, experience: d.experience.filter((e) => e.id !== id) }))
                }
              />
            ))}
            <Btn onClick={addExperience} small block>
              <Icons.Plus /> Add Experience
            </Btn>
          </div>
        )}
      </Card>

      {/* Education */}
      <Card>
        <SectionHeader
          icon={Icons.GraduationCap}
          title="Education"
          count={data.education.length}
          collapsed={collapsed.edu}
          onToggle={() => toggle('edu')}
        />
        {!collapsed.edu && (
          <div className="animate-fade-in">
            {data.education.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                fields={[
                  { key: 'degree', label: 'Degree', placeholder: 'B.S. Computer Science' },
                  { key: 'school', label: 'School', placeholder: 'MIT' },
                  { key: 'period', label: 'Period', placeholder: '2020 – 2024' },
                  { key: 'description', label: 'Description', multiline: true },
                ]}
                onUpdate={(updated) =>
                  setData((d) => ({
                    ...d,
                    education: d.education.map((e) => (e.id === updated.id ? updated : e)),
                  }))
                }
                onDelete={(id) =>
                  setData((d) => ({ ...d, education: d.education.filter((e) => e.id !== id) }))
                }
              />
            ))}
            <Btn onClick={addEducation} small block>
              <Icons.Plus /> Add Education
            </Btn>
          </div>
        )}
      </Card>

      {/* Projects */}
      <Card>
        <SectionHeader
          icon={Icons.Folder}
          title="Projects"
          count={data.projects.length}
          collapsed={collapsed.proj}
          onToggle={() => toggle('proj')}
        />
        {!collapsed.proj && (
          <div className="animate-fade-in">
            {data.projects.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
                onUpdate={(updated) =>
                  setData((d) => ({
                    ...d,
                    projects: d.projects.map((p) => (p.id === updated.id ? updated : p)),
                  }))
                }
                onDelete={(id) =>
                  setData((d) => ({ ...d, projects: d.projects.filter((p) => p.id !== id) }))
                }
              />
            ))}
            <Btn onClick={addProject} small block>
              <Icons.Plus /> Add Project
            </Btn>
          </div>
        )}
      </Card>

      {/* Import / Reset */}
      <Card className="editor-footer-card">
        <div className="editor-footer-actions">
          <label className="ui-btn ui-btn--sm" style={{ cursor: 'pointer' }}>
            <Icons.Upload /> Import JSON
            <input
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files[0]
                if (!file) return
                const reader = new FileReader()
                reader.onload = (ev) => {
                  try {
                    const imported = JSON.parse(ev.target.result)
                    setData(imported)
                  } catch {
                    alert('Invalid JSON file')
                  }
                }
                reader.readAsText(file)
              }}
            />
          </label>
          <Btn
            onClick={() => {
              if (confirm('Reset all data to defaults?')) {
                setData({ ...defaultData })
              }
            }}
            small
            variant="danger"
          >
            <Icons.Reset /> Reset
          </Btn>
        </div>
      </Card>
    </div>
  )
}
