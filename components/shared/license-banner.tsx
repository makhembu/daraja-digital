'use client'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { KeyRound } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface LicenseBannerProps {
  licenseValid: boolean
  licenseType: string | null
}

export function LicenseBanner({ licenseValid, licenseType }: LicenseBannerProps) {
  const [dismissed, setDismissed] = useState(false)

  if (licenseValid || dismissed) return null

  return (
    <Alert className="border-yellow-200 bg-yellow-50 text-yellow-900 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-100 rounded-none border-b">
      <KeyRound className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <span>
          This copy of Daraja Digital is not licensed.
          Enter your license key to remove this notice.
        </span>
        <Button asChild size="sm" variant="outline" className="ml-4 shrink-0">
          <Link href="/dashboard/settings#license">Activate License</Link>
        </Button>
      </AlertDescription>
    </Alert>
  )
}