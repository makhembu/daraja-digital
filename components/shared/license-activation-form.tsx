'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function LicenseActivationForm() {
  const [key, setKey] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function activate() {
    setStatus('loading')
    const res = await fetch('/api/license/activate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ licenseKey: key }),
    })
    const data = await res.json()
    if (data.success) {
      setStatus('success')
      setMessage('License activated! Refresh the page.')
    } else {
      setStatus('error')
      setMessage(data.error ?? 'Activation failed. Check your key.')
    }
  }

  return (
    <div className="space-y-3">
      <Label htmlFor="license-key">License Key</Label>
      <div className="flex gap-2">
        <Input
          id="license-key"
          placeholder="DARAJA-XXXX-XXXX-XXXX-XXXX"
          value={key}
          onChange={e => setKey(e.target.value)}
          className="font-mono"
        />
        <Button onClick={activate} disabled={status === 'loading' || !key}>
          {status === 'loading' ? 'Activating...' : 'Activate'}
        </Button>
      </div>
      {message && (
        <p className={`text-sm ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        Purchase a license at{' '}
        <a href="https://darajadigital.com" className="underline">
          darajadigital.com
        </a>
      </p>
    </div>
  )
}