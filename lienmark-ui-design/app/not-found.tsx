import Link from 'next/link'

export default function NotFound() {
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
          404
        </p>
        <h1 style={{ fontSize: 28, letterSpacing: '-1px', margin: '8px 0' }}>Page not found</h1>
        <p style={{ color: '#7b8981', fontSize: 14, margin: '0 0 20px' }}>
          This page does not exist in the Lienmark workspace.
        </p>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '10px 14px',
            borderRadius: 7,
            background: '#176b51',
            color: '#fff',
            fontSize: 12,
            fontWeight: 560,
            textDecoration: 'none',
          }}
        >
          Back to workspace
        </Link>
      </div>
    </main>
  )
}
