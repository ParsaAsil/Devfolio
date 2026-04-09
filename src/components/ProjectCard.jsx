import { useState } from 'react'
import { Input, Badge, Btn } from './UI'
import { Icons } from './Icons'
import './ItemCard.css'

export default function ProjectCard({ item, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(!item.name)
  const [data, setData] = useState(item)
  const [newTech, setNewTech] = useState('')

  const save = () => { onUpdate(data); setEditing(false) }
  const cancel = () => { setData(item); setEditing(false) }

  const addTech = () => {
    if (newTech.trim() && !data.tech.includes(newTech.trim())) {
      setData({ ...data, tech: [...data.tech, newTech.trim()] })
      setNewTech('')
    }
  }

  if (editing) {
    return (
      <div className="item-card item-card--editing">
        <Input label="Project Name" value={data.name} onChange={(v) => setData({ ...data, name: v })} />
        <Input label="Description" value={data.description} onChange={(v) => setData({ ...data, description: v })} multiline />
        <Input label="Link" value={data.link} onChange={(v) => setData({ ...data, link: v })} placeholder="https://..." />
        <div className="ui-field">
          <label className="ui-label">Tech Stack</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {data.tech.map((s, i) => (
              <Badge key={i} onRemove={() => setData({ ...data, tech: data.tech.filter((_, j) => j !== i) })}>
                {s}
              </Badge>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <input
              className="ui-input"
              value={newTech}
              onChange={(e) => setNewTech(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
              placeholder="Add tech..."
              style={{ flex: 1 }}
            />
            <Btn onClick={addTech} small><Icons.Plus /></Btn>
          </div>
        </div>
        <div className="item-card-actions">
          <Btn onClick={save} variant="accent" small>Save</Btn>
          <Btn onClick={cancel} small>Cancel</Btn>
        </div>
      </div>
    )
  }

  return (
    <div className="item-card">
      <div className="item-card-header">
        <div className="item-card-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {item.name || 'Untitled'}
          {item.link && (
            <a href={item.link} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', display: 'flex' }}>
              <Icons.Link />
            </a>
          )}
        </div>
        <div className="item-card-btns">
          <Btn onClick={() => setEditing(true)} small variant="ghost"><Icons.Edit /></Btn>
          <Btn onClick={() => onDelete(item.id)} small variant="danger"><Icons.Trash /></Btn>
        </div>
      </div>
      <p className="item-card-desc">{item.description}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
        {item.tech.map((s, i) => <Badge key={i}>{s}</Badge>)}
      </div>
    </div>
  )
}
