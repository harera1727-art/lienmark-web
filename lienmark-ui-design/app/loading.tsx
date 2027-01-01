export default function Loading() {
  return (
    <main
      aria-label="Loading workspace"
      aria-busy="true"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--background)',
        color: '#718078',
        fontSize: 13,
      }}
    >
      <p>Loading workspace…</p>
    </main>
  )
}
