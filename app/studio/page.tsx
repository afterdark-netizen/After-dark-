export default function StudioPage() {
  return (
    <main>
      <nav className="nav"><a className="wordmark" href="/">AFTER<span>DARK</span></a><div className="nav-actions"><a className="nav-link" href="/explore">EXPLORE ↗</a><a className="nav-link" href="/studio">CREATOR STUDIO</a></div></nav>
      <section className="subpage">
        <div className="eyebrow"><span className="pulse" /> CREATOR SPACE</div>
        <h1>BUILD YOUR<br /><em>UNIVERSE.</em></h1>
        <p className="about-copy">Your creative headquarters for cartoon series, animated shorts, character art, and original worlds.</p>
        <div className="panel">
          <span className="status">FOUNDATION READY · INTEGRATIONS PENDING</span>
          <h2>Creator studio</h2>
          <p className="about-copy">The studio layout is ready. Sign-in, creator profiles, private media storage, publishing, and moderation still need their services connected before real accounts or uploads can work.</p>
          <ul><li>Creator profile and portfolio</li><li>Cartoon and animation publishing workflow</li><li>Drafts, review status, and release management</li><li>Copyright and community reporting tools</li></ul>
          <p className="about-copy">For now, keep your original video files backed up privately. Do not upload them to the public GitHub repository.</p>
        </div>
        <a className="cta" href="/explore">BROWSE THE UNIVERSE <span>↗</span></a>
      </section>
      <footer><a className="wordmark" href="/">AFTER<span>DARK</span></a><span>CREATE WITHOUT LIMITS</span><span>© 2026</span></footer>
    </main>
  );
}
