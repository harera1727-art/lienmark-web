'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        textAlign: 'center',
        background: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      <div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.1em', color: '#839088' }}>
          ERROR
        </p>
        <h1 style={{ fontSize: 28, letterSpacing: '-1px', margin: '8px 0' }}>Something went wrong</h1>
        <p style={{ color: '#7b8981', fontSize: 14, margin: '0 0 20px' }}>
          The workspace could not load. Try again.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            padding: '10px 14px',
            borderRadius: 7,
            border: 0,
            background: '#176b51',
            color: '#fff',
            fontSize: 12,
            fontWeight: 560,
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </div>
    </main>
  )
}
