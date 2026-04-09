import { useState } from 'react'
import { Icons } from './Icons'
import './UI.css'

export function Input({ label, value, onChange, placeholder, multiline, rows = 3 }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className="ui-field">
      {label && <label className="ui-label">{label}</label>}
      <Tag
        className="ui-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        {...(multiline ? { rows } : { type: 'text' })}
      />
    </div>
  )
}

export function Badge({ children, onRemove }) {
  return (
    <span className="ui-badge">
      {children}
      {onRemove && (
        <button className="ui-badge-remove" onClick={onRemove}>✕</button>
      )}
    </span>
  )
}

export function SectionHeader({ icon: Icon, title, count, collapsed, onToggle }) {
  return (
    <button className="ui-section-header" onClick={onToggle}>
      <span className="ui-section-icon"><Icon /></span>
      <span className="ui-section-title">{title}</span>
      {count !== undefined && <span className="ui-section-count">{count}</span>}
      <span className="ui-section-chev">
        {collapsed ? <Icons.ChevDown /> : <Icons.ChevUp />}
      </span>
    </button>
  )
}

export function Btn({ children, onClick, variant = 'default', small, block, className = '' }) {
  return (
    <button
      className={`ui-btn ui-btn--${variant} ${small ? 'ui-btn--sm' : ''} ${block ? 'ui-btn--block' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`ui-card ${className}`}>{children}</div>
}
