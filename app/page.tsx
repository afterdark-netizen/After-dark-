const features = [
  { number: "01", title: "Discover", text: "Explore adult creators, browse their profiles, and find content that matches your interests." },
  { number: "02", title: "Subscribe", text: "Support creators directly and unlock exclusive members-only posts and experiences." },
  { number: "03", title: "Connect", text: "Join an adults-only community built around consent, privacy, and respect." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="#">AFTER<span>DARK</span></a>
        <a className="nav-link" href="#platform">THE PLATFORM <span>↗</span></a>
      </nav>
      <section className="hero">
        <div className="brand-art">
          <img src="/afterdark-hero.webp" alt="AFTERDARK crowned emblem in crimson and silver" />
        </div>
        <div className="eyebrow"><span className="pulse" /> 18+ · ADULTS ONLY</div>
        <h1>YOUR NIGHT.<br /><em>YOUR</em> AFTER<br />DARK.</h1>
        <p className="hero-copy">A premium destination for adult creators and their audiences. Discover exclusive content, follow the people you love, and make your after-dark experience your own.</p>
        <a className="cta" href="#platform">EXPLORE THE PLATFORM <span>↗</span></a>
        <div className="hero-bottom"><span>CONSENT. PRIVACY. RESPECT.</span><span>EST. 2026</span></div>
      </section>
      <section className="about" id="platform">
        <div className="section-kicker">01 / THE EXPERIENCE</div>
        <div>
          <h2>MADE FOR<br />THE <em>AFTER HOURS.</em></h2>
          <p className="about-copy">AFTER DARK is an adults-only platform connecting consenting adult creators with their audiences. Discover creator pages, explore premium memberships, and enjoy a space where privacy, clear consent, and respect come first.</p>
          <div className="features">
            {features.map((feature) => (
              <article className="feature" key={feature.number}>
                <span>{feature.number}</span>
                <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
              </article>
            ))}
          </div>
          <p className="about-copy">Adults only. Creator participation and all content must be lawful, consensual, and shared by people who have the rights to publish it.</p>
        </div>
      </section>
      <footer><a className="wordmark" href="#">AFTER<span>DARK</span></a><span>18+ ONLY · CONSENT FIRST</span><span>© 2026</span></footer>
    </main>
  );
}
