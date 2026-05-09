import { db } from '@/lib/db'
import { cache } from 'react'

export const getLicenseStatus = cache(async () => {
  if (process.env.NODE_ENV === 'development') {
    return { valid: true, type: 'dev', message: 'Development mode' }
  }

  if (process.env.NEXT_PUBLIC_LICENSE_REQUIRED === 'false') {
    return { valid: true, type: 'unrestricted', message: 'License check disabled' }
  }

  const licenseKey = process.env.LICENSE_KEY
  if (!licenseKey) {
    return { valid: false, type: null, message: 'No license key configured' }
  }

  try {
    const activation = await db.licenseActivation.findUnique({
      where: { licenseKey },
    })
    if (activation?.valid) {
      return { valid: true, type: activation.licenseType, message: 'Licensed' }
    }
    return { valid: false, type: null, message: 'License not activated' }
  } catch {
    return { valid: true, type: 'pending', message: 'Awaiting activation' }
  }
})