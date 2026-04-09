import { useState } from 'react'
import { Input, Btn } from './UI'
import { Icons } from './Icons'
import './ItemCard.css'

export default function ItemCard({ item, fields, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(!item[fields[0].key])
  const [data, setData] = useState(item)

  const save = () => {
    onUpdate(data)
    setEditing(false)
  }

  const cancel = () => {
    setData(item)
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="item-card item-card--editing">
        {fields.map((f) => (
          <Input
            key={f.key}
            label={f.label}
            value={data[f.key] || ''}
            onChange={(v) => setData({ ...data, [f.key]: v })}
            placeholder={f.placeholder}
            multiline={f.multiline}
          />
        ))}
        <div className="item-card-actions">
          <Btn onClick={save} variant="accent" small>Save</Btn>
          <Btn onClick={cancel} small>Cancel</Btn>
        </div>
      </div>
    )
  }

  const primary = item[fields[0].key]
  const secondary = item[fields[1].key]
  const period = item[fields[2].key]
  const desc = fields[3] ? item[fields[3].key] : ''

  return (
    <div className="item-card">
      <div className="item-card-header">
        <div>
          <div className="item-card-primary">{primary || 'Untitled'}</div>
          <div className="item-card-secondary">
            {secondary}
            {period && <span className="item-card-period"> · {period}</span>}
          </div>
        </div>
        <div className="item-card-btns">
          <Btn onClick={() => setEditing(true)} small variant="ghost"><Icons.Edit /></Btn>
          <Btn onClick={() => onDelete(item.id)} small variant="danger"><Icons.Trash /></Btn>
        </div>
      </div>
      {desc && <p className="item-card-desc">{desc}</p>}
    </div>
  )
}
