const features = [
  { number: "01", title: "Discover", text: "Find fresh ideas, independent creators, and work worth spending time with." },
  { number: "02", title: "Create", text: "Build a profile and share your stories, audio, and visual projects." },
  { number: "03", title: "Connect", text: "Meet a thoughtful community built around creativity and respect." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="#">AFTER<span>DARK</span></a>
        <a className="nav-link" href="#about">THE PLATFORM <span>↗</span></a>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="pulse" /> A NEW CREATIVE SPACE</div>
        <h1>MAKE THE<br /><em>NIGHT</em> YOURS.</h1>
        <p className="hero-copy">A home for bold ideas, original stories, sound, and visual culture. Discover work. Share your vision. Find your people.</p>
        <a className="cta" href="#about">EXPLORE THE VISION <span>↗</span></a>
        <div className="hero-mark" aria-hidden="true">AD<span>.</span></div>
        <div className="hero-bottom"><span>INDEPENDENT BY DESIGN</span><span>EST. 2026</span></div>
      </section>

      <section className="about" id="about">
        <div className="section-kicker">01 / THE IDEA</div>
        <div>
          <h2>THE INTERNET<br />NEEDS MORE <em>SOUL.</em></h2>
          <p className="about-copy">AFTER DARK is being built as a creator-first destination for thoughtful, non-explicit media and community. A clean stage for creativity, with safety and respect at its core.</p>
          <div className="features">
            {features.map((feature) => (
              <article className="feature" key={feature.number}>
                <span>{feature.number}</span>
                <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer><a className="wordmark" href="#">AFTER<span>DARK</span></a><span>BUILDING A BETTER CREATIVE SPACE.</span><span>© 2026</span></footer>
    </main>
  );
}
