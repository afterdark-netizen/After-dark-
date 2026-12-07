export default function StudioPage() {
  return (
    <main>
      <nav className="nav"><a className="wordmark" href="/">AFTER<span>DARK</span></a><div className="nav-actions"><a className="nav-link" href="/explore">EXPLORE ↗</a><a className="nav-link" href="/studio">CREATOR STUDIO</a></div></nav>
      <section className="subpage">
        <div className="eyebrow"><span className="pulse" /> CREATOR SPACE</div>
        <h1>BUILD YOUR<br /><em>UNIVERSE.</em></h1>
        <p className="about-copy">Your creative headquarters for cartoon series, animated shorts, character art, and original worlds.</p>
        <div className="panel">
          <span className="status">CREATOR WORKSPACE · SETUP IN PROGRESS</span>
          <h2>Creator studio</h2>
          <p className="about-copy">Prepare your cartoon releases and creator profile. Secure account sign-in and private media storage are the remaining foundations before publishing can go live.</p>
          <ul><li>Creator profile and portfolio</li><li>Cartoon and animation publishing workflow</li><li>Drafts, review status, and release management</li><li>Copyright and community reporting tools</li></ul>
          <a className="cta" href="/studio/upload">OPEN VIDEO PUBLISHING SETUP <span>↗</span></a>
        </div>
      </section>
      <footer><a className="wordmark" href="/">AFTER<span>DARK</span></a><span>CREATE WITHOUT LIMITS</span><span>© 2026</span></footer>
    </main>
  );
}
