import { useRef, useState } from 'react'
import { QRCode } from 'react-qr-code'
import Button from '../common/Button'

export default function ProductQR({ value, downloadName = 'product-qr' }) {
  const qrContainerRef = useRef(null)
  const [downloadError, setDownloadError] = useState('')

  function handleDownload() {
    const svgElement = qrContainerRef.current?.querySelector('svg')

    if (!svgElement) {
      setDownloadError('QR code is not ready for download yet.')
      return
    }

    setDownloadError('')

    if (!svgElement.getAttribute('xmlns')) {
      svgElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    }

    const serialized = new XMLSerializer().serializeToString(svgElement)
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${downloadName}.svg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="m-0 text-base font-semibold text-slate-900">Product QR</h3>
      <p className="mt-1 text-sm text-slate-600">Use this code for fast inventory lookup.</p>
      <div ref={qrContainerRef} className="mt-4 inline-flex rounded-lg bg-white p-3 shadow-sm ring-1 ring-slate-200">
        <QRCode value={value} size={140} />
      </div>
      <div className="mt-3">
        <Button className="bg-slate-800 hover:bg-slate-900" onClick={handleDownload}>
          Download QR
        </Button>
      </div>
      {downloadError ? <p className="mt-2 text-xs text-rose-700">{downloadError}</p> : null}
    </section>
  )
}
