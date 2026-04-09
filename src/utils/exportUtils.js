import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportToPDF(elementId, filename = 'resume.pdf') {
  const el = document.getElementById(elementId)
  if (!el) return

  // Temporarily force light background for PDF
  const original = el.style.cssText
  el.style.background = '#ffffff'
  el.style.color = '#1a1a1a'

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    width: el.scrollWidth,
    height: el.scrollHeight,
  })

  el.style.cssText = original

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pdfW = pdf.internal.pageSize.getWidth()
  const pdfH = pdf.internal.pageSize.getHeight()
  const imgW = canvas.width
  const imgH = canvas.height
  const ratio = Math.min(pdfW / imgW, pdfH / imgH)
  const w = imgW * ratio
  const h = imgH * ratio
  const x = (pdfW - w) / 2
  const y = 0

  pdf.addImage(imgData, 'PNG', x, y, w, h)
  pdf.save(filename)
}

export function exportToJSON(data, filename = 'devfolio-resume.json') {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
