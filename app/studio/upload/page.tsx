export default function UploadPage() {
  return (
    <main>
      <nav className="nav"><a className="wordmark" href="/">AFTER<span>DARK</span></a><div className="nav-actions"><a className="nav-link" href="/explore">EXPLORE ↗</a><a className="nav-link" href="/studio">CREATOR STUDIO ↗</a></div></nav>
      <section className="subpage">
        <div className="eyebrow"><span className="pulse" /> CREATOR PUBLISHING</div>
        <h1>YOUR NEXT<br /><em>RELEASE.</em></h1>
        <p className="about-copy">A dedicated publishing path for original cartoons, animation episodes, and short films.</p>
        <div className="panel">
          <span className="status">UPLOADS NOT YET ENABLED</span>
          <h2>Video publishing setup</h2>
          <p className="about-copy">This page is ready for the upload workflow, but the platform is not yet connected to creator sign-in or private video storage. The upload endpoint deliberately rejects requests until those protections are configured.</p>
          <ul><li>Creator authentication and ownership checks</li><li>Private video storage with expiring upload links</li><li>MP4 / WebM / MOV validation and file-size limits</li><li>Processing, thumbnail generation, and playback delivery</li><li>Draft review, copyright reporting, and takedowns</li></ul>
          <p className="about-copy">Your videos are not sent anywhere from this page. Keep your originals backed up on your device until publishing is enabled.</p>
          <a className="cta" href="/studio">BACK TO CREATOR STUDIO <span>↗</span></a>
        </div>
      </section>
      <footer><a className="wordmark" href="/">AFTER<span>DARK</span></a><span>ORIGINAL STORIES. BOLD IMAGINATION.</span><span>© 2026</span></footer>
    </main>
  );
}
