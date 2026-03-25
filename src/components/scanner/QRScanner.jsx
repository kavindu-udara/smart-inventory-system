import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import ScanResult from './ScanResult'
import Button from '../common/Button'

export default function QRScanner({ onScan }) {
  const scannerRef = useRef(null)
  const scannerElementId = 'inventory-qr-reader'
  const [lastScan, setLastScan] = useState('')
  const [error, setError] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const lastScanRef = useRef({ value: '', time: 0 })

  async function startScanner() {
    setError('')

    if (isScanning) {
      return
    }

    const scanner = new Html5Qrcode(scannerElementId)
    scannerRef.current = scanner

    try {
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          const now = Date.now()
          const isDuplicate =
            decodedText === lastScanRef.current.value && now - lastScanRef.current.time < 1500

          if (isDuplicate) {
            return
          }

          lastScanRef.current = { value: decodedText, time: now }
          setLastScan(decodedText)
          onScan?.(decodedText)
        },
        () => {
          // Ignore frame decode failures; successful frames are handled above.
        },
      )

      setIsScanning(true)
    } catch {
      setError('Unable to access camera. Please allow camera permission and try again.')
    }
  }

  async function stopScanner() {
    if (!scannerRef.current) {
      return
    }

    try {
      await scannerRef.current.stop()
      await scannerRef.current.clear()
    } catch {
      // Keep UX smooth even if scanner is already stopped.
    } finally {
      scannerRef.current = null
      setIsScanning(false)
    }
  }

  useEffect(() => {
    return () => {
      stopScanner()
    }
  }, [])

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div id={scannerElementId} className="mx-auto w-full max-w-sm" />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button className="bg-teal-600 hover:bg-teal-700" onClick={startScanner}>
          Start Camera Scan
        </Button>
        <Button className="bg-slate-700 hover:bg-slate-800" onClick={stopScanner}>
          Stop Scanner
        </Button>
      </div>

      {error ? <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}
      <ScanResult value={lastScan} />
      {isScanning ? <p className="text-xs text-slate-500">Scanner is running.</p> : null}
    </section>
  )
}
