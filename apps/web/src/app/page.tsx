export default function HomePage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>🎯 NEET Prep AI Platform</h1>
      <p style={{ fontSize: '1.2rem', color: '#666' }}>
        Phase 0: Foundation & Setup - <strong style={{ color: '#22c55e' }}>In Progress ✓</strong>
      </p>
      
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f3f4f6', borderRadius: '8px' }}>
        <h2>✅ Completed Tasks</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✓ Created Turborepo monorepo structure</li>
          <li>✓ Initialized Git repository</li>
          <li>✓ Configured package.json with workspaces</li>
          <li>✓ Set up TypeScript configuration</li>
          <li>✓ Created Next.js 14 web app</li>
          <li>✓ Added environment variable templates</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#fef3c7', borderRadius: '8px' }}>
        <h2>🚧 Next Steps</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>→ Create GitHub repository</li>
          <li>→ Set up Vercel deployment</li>
          <li>→ Configure Supabase project</li>
          <li>→ Create BMAD issues structure</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#e0e7ff', borderRadius: '8px' }}>
        <h3>📊 Project Stats</h3>
        <ul style={{ lineHeight: '1.6', listStyle: 'none', paddingLeft: 0 }}>
          <li><strong>Target Questions:</strong> 50,000+ NEET questions (1988-2025)</li>
          <li><strong>Duration:</strong> 21 weeks (5.25 months)</li>
          <li><strong>Current Phase:</strong> Phase 0 - Foundation & Setup</li>
          <li><strong>Architecture:</strong> Next.js 14 + Supabase + Vercel</li>
        </ul>
      </div>
    </main>
  )
}
