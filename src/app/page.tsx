import Link from 'next/link';

export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.25rem',
        padding: '2rem',
      }}
    >
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Aios — landings</h1>
      <p style={{ color: '#666' }}>Elegí una landing para previsualizar:</p>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <Link
          href="/landing-aios"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid #ddd',
            borderRadius: 8,
          }}
        >
          v1 · /landing-aios
        </Link>
        <Link
          href="/landing-aios-v2"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid #ddd',
            borderRadius: 8,
          }}
        >
          v2 · /landing-aios-v2
        </Link>
        <Link
          href="/admin-hub"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid #08090a',
            background: '#08090a',
            color: 'white',
            borderRadius: 8,
          }}
        >
          Admin Hub →
        </Link>
        <Link
          href="/portal-hub"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid #5e6ad2',
            background: '#5e6ad2',
            color: 'white',
            borderRadius: 8,
          }}
        >
          Portal Cliente →
        </Link>
      </div>
    </main>
  );
}
