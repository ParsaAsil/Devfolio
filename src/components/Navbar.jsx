import { useTheme } from '../utils/ThemeContext'
import { Icons } from './Icons'
import { Btn } from './UI'
import { exportToPDF, exportToJSON } from '../utils/exportUtils'
import './Navbar.css'

export default function Navbar({ view, setView, data, template, setTemplate }) {
  const { theme, toggle } = useTheme()

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-logo">
          <Icons.Sparkle />
        </span>
        <span className="navbar-brand">DevFolio</span>
        <span className="navbar-version">v1.0</span>
      </div>

      <div className="navbar-center">
        <div className="navbar-tabs">
          <button
            className={`navbar-tab ${view === 'editor' ? 'active' : ''}`}
            onClick={() => setView('editor')}
          >
            <Icons.Edit /> Editor
          </button>
          <button
            className={`navbar-tab ${view === 'preview' ? 'active' : ''}`}
            onClick={() => setView('preview')}
          >
            <Icons.Eye /> Preview
          </button>
        </div>
      </div>

      <div className="navbar-right">
        {/* Template Picker */}
        <div className="navbar-template-picker">
          <Icons.Layout />
          <select
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
            className="navbar-select"
          >
            <option value="modern">Modern</option>
            <option value="minimal">Minimal</option>
            <option value="bold">Bold</option>
          </select>
        </div>

        <Btn onClick={() => exportToPDF('resume-preview', `${data.name || 'resume'}.pdf`)} small>
          <Icons.FileText /> PDF
        </Btn>
        <Btn onClick={() => exportToJSON(data)} small>
          <Icons.Download /> JSON
        </Btn>

        <button className="navbar-theme-toggle" onClick={toggle}>
          {theme === 'dark' ? <Icons.Sun /> : <Icons.Moon />}
        </button>
      </div>
    </nav>
  )
}
