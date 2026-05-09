import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const { licenseKey } = await req.json()

  if (!licenseKey) {
    return Response.json({ error: 'License key required' }, { status: 400 })
  }

  const existing = await db.licenseActivation.findUnique({
    where: { licenseKey },
  })
  if (existing?.valid) {
    return Response.json({ success: true, license: existing })
  }

  const apiKey = process.env.LEMON_SQUEEZY_API_KEY
  if (!apiKey) {
    return Response.json(
      { error: 'License server not configured' },
      { status: 500 }
    )
  }

  const lsResponse = await fetch(
    'https://api.lemonsqueezy.com/v1/licenses/activate',
    {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        license_key: licenseKey,
        instance_name: `darajadigital-${Date.now()}`,
      }),
    }
  )

  const lsData = await lsResponse.json()

  if (!lsData.activated) {
    return Response.json(
      { error: lsData.error ?? 'Invalid license key' },
      { status: 403 }
    )
  }

  const variantName: string = lsData.meta?.variant_name ?? ''
  const licenseType = variantName.toLowerCase().includes('agency')
    ? 'agency'
    : variantName.toLowerCase().includes('extended')
    ? 'extended'
    : 'regular'

  const activation = await db.licenseActivation.create({
    data: {
      licenseKey,
      licenseType,
      instanceId: lsData.instance?.id,
      buyerEmail: lsData.meta?.customer_email,
      valid: true,
    },
  })

  return Response.json({ success: true, license: activation })
}