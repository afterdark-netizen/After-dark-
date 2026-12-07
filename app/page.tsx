const shows = [
  { tag: "FEATURED SERIES", title: "NEON FABLES", detail: "A city of strange little stories.", type: "Animated series", number: "01" },
  { tag: "SHORT FILM", title: "MOONPAPER", detail: "A quiet adventure beyond the clouds.", type: "2D animation", number: "02" },
  { tag: "CREATOR SPOTLIGHT", title: "ODD HOURS", detail: "Original characters. Unexpected worlds.", type: "Independent animation", number: "03" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="/">AFTER<span>DARK</span></a>
        <div className="nav-actions">
          <a className="nav-link" href="/explore">EXPLORE ↗</a>
          <a className="nav-link" href="/studio">CREATOR STUDIO ↗</a>
        </div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="pulse" /> AN INDEPENDENT CREATIVE UNIVERSE</div>
        <h1>MAKE<br /><em>WORLDS.</em><br />LEAVE A MARK.</h1>
        <p className="hero-copy">A home for original cartoons, animation, stories, and the creators brave enough to bring new worlds to life.</p>
        <div className="hero-actions">
          <a className="cta" href="/explore">EXPLORE THE UNIVERSE <span>↗</span></a>
          <a className="text-link" href="/studio">I'M A CREATOR <span>↗</span></a>
        </div>
        <div className="hero-bottom"><span>ORIGINAL STORIES. BOLD IMAGINATION.</span><span>EST. 2026</span></div>
      </section>

      <section className="about" id="platform">
        <div className="section-kicker">01 / THE UNIVERSE</div>
        <div>
          <h2>NOT JUST CONTENT.<br /><em>NEW WORLDS.</em></h2>
          <p className="about-copy">AFTER DARK is an independent home for animation and visual storytelling. Discover original cartoon series, short films, character art, and the people creating them.</p>
          <div className="show-grid">
            {shows.map((show) => (
              <article className="show-card" key={show.number}>
                <div className="show-art"><span>{show.number}</span><i>{show.title.slice(0, 1)}</i><small>{show.type}</small></div>
                <div className="show-meta"><span>{show.tag}</span><h3>{show.title}</h3><p>{show.detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="creator-band">
        <div className="section-kicker">02 / YOUR CANVAS</div>
        <div><h2>YOUR STORY.<br /><em>YOUR UNIVERSE.</em></h2><p className="about-copy">Build a creator profile, introduce your work, and prepare your next release. The creator studio is taking shape, with secure publishing and media storage to be connected before real uploads go live.</p><a className="cta" href="/studio">ENTER CREATOR STUDIO <span>↗</span></a></div>
      </section>
      <footer><a className="wordmark" href="/">AFTER<span>DARK</span></a><span>AN INDEPENDENT CREATIVE SPACE</span><span>© 2026</span></footer>
    </main>
  );
}
