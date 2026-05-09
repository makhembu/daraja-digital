'use client'

export function DemoBanner() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== 'true') return null

  return (
    <div className="bg-violet-600 text-white text-sm text-center py-2 px-4">
      🎮 Live Demo — Dashboard login: <strong>demo@darajadigital.com</strong>
      {' '}/ <strong>demo1234</strong>
      {' '}—{' '}
      <a
        href="https://darajadigital.com"
        className="underline font-semibold"
        target="_blank"
      >
        Buy the full version →
      </a>
    </div>
  )
}