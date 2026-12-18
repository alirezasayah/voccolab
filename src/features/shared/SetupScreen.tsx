export function SetupScreen() {
  return (
    <main className="center card" style={{ maxWidth: 560, margin: '48px auto' }}>
      <h1>Class Contest needs a Supabase project</h1>
      <p>No Supabase connection is configured, so nothing can be saved or run yet.</p>
      <ol>
        <li>Create a Supabase project and run every file in <code>supabase/migrations</code> in order.</li>
        <li>Enable <b>Anonymous sign-ins</b> (Authentication → Providers).</li>
        <li>Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> (see <code>.env.example</code>), then restart.</li>
      </ol>
      <p className="mu">Full steps: docs/deployment/BOLT_LAUNCH.md</p>
    </main>
  );
}
