import { useState } from 'react'
import { ThemeProvider } from './utils/ThemeContext'
import { useLocalStorage } from './utils/useLocalStorage'
import { defaultData } from './utils/defaultData'
import Navbar from './components/Navbar'
import Editor from './components/Editor'
import Preview from './components/Preview'

function AppContent() {
  const [view, setView] = useState('editor')
  const [template, setTemplate] = useLocalStorage('devfolio-template', 'modern')
  const [data, setData] = useLocalStorage('devfolio-data', defaultData)

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar
        view={view}
        setView={setView}
        data={data}
        template={template}
        setTemplate={setTemplate}
      />
      {view === 'editor' ? (
        <Editor data={data} setData={setData} />
      ) : (
        <Preview data={data} template={template} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
