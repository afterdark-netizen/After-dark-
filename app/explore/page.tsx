const categories = ["ANIMATION", "CARTOON SERIES", "SHORT FILMS", "CHARACTER ART"];
export default function ExplorePage() {
  return (
    <main>
      <nav className="nav"><a className="wordmark" href="/">AFTER<span>DARK</span></a><div className="nav-actions"><a className="nav-link" href="/explore">EXPLORE</a><a className="nav-link" href="/studio">CREATOR STUDIO ↗</a></div></nav>
      <section className="subpage">
        <div className="eyebrow"><span className="pulse" /> THE DISCOVERY ROOM</div>
        <h1>FIND YOUR<br /><em>NEXT WORLD.</em></h1>
        <p className="about-copy">A curated home for independent cartoons, animated stories, experimental visuals, and original characters. The catalogue is ready for its first creators.</p>
        <div className="show-grid">
          {categories.map((category, index) => <article className="show-card" key={category}><div className="show-art"><span>0{index+1}</span><i>{category.charAt(0)}</i><small>COMING INTO FOCUS</small></div><div className="show-meta"><span>DISCOVER</span><h3>{category}</h3><p>Original work from independent creators.</p></div></article>)}
        </div>
        <a className="cta" href="/studio">PUBLISH YOUR WORK <span>↗</span></a>
      </section>
      <footer><a className="wordmark" href="/">AFTER<span>DARK</span></a><span>ORIGINAL STORIES. NEW PERSPECTIVES.</span><span>© 2026</span></footer>
    </main>
  );
}
