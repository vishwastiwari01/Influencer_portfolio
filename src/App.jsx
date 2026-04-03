import React, { useState, useEffect, useRef } from 'react';
import { siteConfig, heroData, galleryData, aboutData, portfolioData, photoStripImages, blogData } from './data';
import './index.css';

// Intersection Observer Hook for scroll reveal
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
    }, { threshold: 0.12 });
    if (ref.current) {
      const els = ref.current.querySelectorAll('.reveal');
      els.forEach(el => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);
  return ref;
}

// Components
const Navbar = () => (
  <nav>
    <div className="nav-logo">{siteConfig.name}</div>
    <ul className="nav-links">
      <li><a href="#gallery">Gallery</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#portfolio">Work</a></li>
      <li><a href="#blog">Blog</a></li>
    </ul>
    <a href="#collab" className="nav-cta">Work With Me</a>
  </nav>
);

const Hero = () => (
  <section className="hero">
    <div className="hero-left">
      <div className="hero-tag">{heroData.tags}</div>
      <h1 className="hero-h1">{heroData.headlinePrefix}<br/>{heroData.headlineSuffix} <em>{heroData.headlineEm}</em></h1>
      <p className="hero-sub">{heroData.subhead}</p>
      <div className="hero-btns reveal">
        <a href="#collab" className="btn-primary">Work With Me →</a>
        <a href={siteConfig.socials.youtube} className="btn-outline" target="_blank" rel="noreferrer">▶ Watch Latest</a>
      </div>
      <div className="hero-stats reveal">
        {siteConfig.stats.map((stat, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-num">{stat.value}</span>
            <span className="stat-label">{stat.platform}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="hero-right reveal">
      <div className="hero-img-stack">
        <img className="hero-img-main" src={heroData.images.main} alt="Beauty flat lay makeup"/>
        <img className="hero-img-accent1" src={heroData.images.accent1} alt="Lipstick swatches"/>
        <img className="hero-img-accent2" src={heroData.images.accent2} alt="Eyeshadow palette"/>
        <div className="hero-badge">
          <span className="hero-badge-num">{heroData.rating}</span>
          <span className="hero-badge-label">Avg Rating</span>
        </div>
      </div>
    </div>
  </section>
);

const Marquee = () => (
  <div className="marquee-wrap">
    <div className="marquee-track">
      {[...Array(2)].map((_, i) => (
        <React.Fragment key={i}>
          <span className="marquee-item">Budget Beauty <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Honest Reviews <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Indian Brands <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Makeup Swatches <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Skincare Dupes <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Brand Collabs <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Nykaa · Maybelline · Insight <span className="marquee-dot">✦</span></span>
        </React.Fragment>
      ))}
    </div>
  </div>
);

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'swatches', label: 'Swatches' },
    { id: 'collab', label: 'Brand Collabs' },
    { id: 'skincare', label: 'Skincare' },
    { id: 'lifestyle', label: 'Lifestyle' }
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-header reveal">
        <div className="section-label">Visual Portfolio</div>
        <h2 className="section-title">Every Swatch, Every <em>Story</em></h2>
      </div>
      <div className="gallery-filter reveal">
        {filters.map(f => (
          <button 
            key={f.id} 
            className={`filter-btn ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {galleryData.filter(item => filter === 'all' || item.category === filter).map(item => (
          <div className="gallery-item" key={item.id} onClick={() => setLightboxImg(item.img)}>
            <img src={item.img} alt={item.title}/>
            <div className="gallery-overlay">
              <div className="gallery-meta">
                <div className="gallery-meta-brand">{item.brand}</div>
                <div className="gallery-meta-title">{item.title}</div>
                <div className="gallery-meta-stat">{item.stat}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {lightboxImg && (
        <div className="lightbox open" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImg(null)}>×</button>
          <img src={lightboxImg} alt="Lightbox"/>
        </div>
      )}
    </section>
  );
};

const About = () => (
  <section className="about-section" id="about">
    <div className="about-imgs reveal">
      <img className="about-img-main" src={aboutData.images.main} alt="Creator central"/>
      <img className="about-img-sq1" src={aboutData.images.sq1} alt="Creator square 1"/>
      <img className="about-img-sq2" src={aboutData.images.sq2} alt="Creator square 2"/>
      <div className="about-quote">
        "{aboutData.quote}"
        <span>— Trisha's motto</span>
      </div>
    </div>
    <div className="about-right reveal">
      <div className="section-label">About Trisha</div>
      <h2 className="section-title">Your Honest Guide to <em>Budget Beauty</em></h2>
      {aboutData.desc.map((p, i) => <p className="about-desc" key={i}>{p}</p>)}
      <div className="about-chips">
        {aboutData.chips.map(chip => <span className="chip" key={chip}>{chip}</span>)}
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="stats-section">
    <div className="stats-header reveal">
      <div className="section-label" style={{color:"var(--blush)"}}>Live Media Kit</div>
      <h2 className="section-title" style={{color:"#fff"}}>Real Numbers, Real <em style={{color:"var(--blush)"}}>Reach</em></h2>
    </div>
    <div className="stats-grid reveal">
      {siteConfig.stats.map((stat, i) => (
        <div className="stat-card" key={i}>
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-card-num">{stat.value}</div>
          <div className="stat-card-platform">{stat.platform}</div>
          <div className="stat-card-label">{stat.label}</div>
        </div>
      ))}
    </div>
  </section>
);

const Portfolio = () => (
  <section className="portfolio-section" id="portfolio">
    <div className="portfolio-header reveal">
      <div>
        <div className="section-label">Featured Work</div>
        <h2 className="section-title">Brand Campaigns & <em>Results</em></h2>
      </div>
      <a href="#collab" className="btn-primary">Start a Collab →</a>
    </div>
    <div className="portfolio-grid">
      {portfolioData.map(c => (
        <div className="portfolio-card reveal" key={c.id}>
          <div className="portfolio-img">
            <img src={c.img} alt={c.brand}/>
            <div className="portfolio-badge">{c.badge}</div>
          </div>
          <div className="portfolio-body">
            <div className="portfolio-brand">{c.brand}</div>
            <div className="portfolio-title">{c.title}</div>
            <div className="portfolio-metrics">
              {c.metrics.map(m => (
                <div className="metric" key={m.key}><span className="metric-val">{m.val}</span><span className="metric-key">{m.key}</span></div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const PhotoStrip = () => (
  <div className="photo-strip">
    <div className="photo-strip-label reveal">
      <div className="section-label" style={{justifyContent:"center"}}>Behind The Lens</div>
    </div>
    <div className="strip-track">
      {photoStripImages.map((src, i) => <div className="strip-item" key={i}><img src={src} alt="strip"/></div>)}
      {/* Duplicate for seamless loop */}
      {photoStripImages.map((src, i) => <div className="strip-item" key={i+10}><img src={src} alt="strip"/></div>)}
    </div>
  </div>
);

const Blog = () => (
  <section className="blog-section" id="blog">
    <div className="blog-header reveal">
      <div className="section-label">Beauty Journal</div>
      <h2 className="section-title">Tips, Dupes & <em>Honest Takes</em></h2>
    </div>
    <div className="blog-grid">
      {blogData.map(b => (
        <div className={`blog-card reveal ${b.isBig ? 'big' : 'small'}`} key={b.id}>
          <div className="blog-img">
            <img src={b.img} alt={b.title}/>
          </div>
          <div className="blog-body">
            <div className="blog-tag">{b.tag}</div>
            <div className="blog-title">{b.title}</div>
            <div className="blog-meta">{b.meta}</div>
            <a href={b.link} className="blog-read">Read Article →</a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    
    const formData = new FormData(event.target);

    try {
      // Replace YOUR_FORMSPREE_ID with your formspree.io endpoint key
      const response = await fetch("https://formspree.io/f/mvzvwadk", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setResult("✨ Thanks! Trisha will review your request within 48 hours.");
        event.target.reset();
      } else {
        const data = await response.json();
        setResult(data.error || "Oops! There was a problem submitting your form");
      }
    } catch(e) {
      setResult("Something went wrong!");
    }
  };

  return (
    <section className="collab-section" id="collab">
      <div className="collab-left reveal">
        <div className="section-label" style={{color:"var(--blush)"}}>Let's Create Together</div>
        <h2 className="section-title" style={{color:"#fff"}}>Ready to <em>Reach</em><br/>Real Audiences?</h2>
        <p className="collab-desc">My audience doesn't just scroll — they shop. With 8.2% engagement and a loyal Indian community, every collab gets eyes that convert.</p>
        <div className="collab-perks">
          <div className="perk"><div className="perk-icon">💄</div><div className="perk-text"><strong>Product Reviews</strong> — In-depth swatches, demos and comparisons</div></div>
          <div className="perk"><div className="perk-icon">📦</div><div className="perk-text"><strong>Unboxing & Hauls</strong> — Authentic first impressions your customers trust</div></div>
          <div className="perk"><div className="perk-icon">🎬</div><div className="perk-text"><strong>UGC Content</strong> — High-quality photos & reels ready for your pages</div></div>
        </div>
      </div>
      <div className="collab-form reveal">
        <div className="form-title">Start a Collaboration</div>
        <div className="form-sub">Trisha responds within 48 hours ✦</div>
        
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Brand Name</label>
              <input type="text" name="brand_name" required placeholder="e.g. Nykaa Beauty"/>
            </div>
            <div className="form-group">
              <label>Contact Name</label>
              <input type="text" name="name" required placeholder="Your name"/>
            </div>
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" required placeholder="collab@yourbrand.com"/>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Campaign Type</label>
              <select name="campaign_type">
                <option>Product Review</option>
                <option>Brand Awareness</option>
                <option>UGC Content</option>
                <option>Unboxing / Haul</option>
                <option>Custom</option>
              </select>
            </div>
            <div className="form-group">
              <label>Budget Range</label>
              <select name="budget">
                <option>₹5K – ₹10K</option>
                <option>₹10K – ₹25K</option>
                <option>₹25K – ₹50K</option>
                <option>Custom / Let's Talk</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Tell me about your campaign</label>
            <textarea name="message" required placeholder="Product category, goals, timeline..."></textarea>
          </div>
          <button type="submit" className="form-submit">Send Request ✦</button>
        </form>
        {result && <div style={{marginTop: "16px", fontSize: "0.88rem", color: "var(--deep-rose)", fontWeight: 600}}>{result}</div>}
      </div>
    </section>
  );
}

const Newsletter = () => (
  <div className="newsletter">
    <div className="newsletter-left reveal">
      <h2>Join 5,000+ Beauty Lovers<br/>Getting <em>Weekly Dupes & Tips</em></h2>
      <p>No spam — just the best affordable finds, honest reviews, and exclusive brand deals, straight to your inbox every Thursday.</p>
    </div>
    <form className="newsletter-form reveal" onSubmit={(e) => { e.preventDefault(); alert("🌸 Welcome to the beauty club! Check your inbox."); e.target.reset(); }}>
      <input type="email" required placeholder="your@email.com"/>
      <button type="submit">Subscribe ✦</button>
    </form>
  </div>
);

const Footer = () => (
  <footer>
    <div className="footer-top">
      <div>
        <div className="footer-logo">{siteConfig.name}</div>
        <div className="footer-tagline">Affordable Beauty Creator · Hyderabad, India</div>
      </div>
      <div className="footer-socials">
        <a href={siteConfig.socials.instagram} className="social-btn" title="Instagram" target="_blank" rel="noreferrer">IG</a>
        <a href={siteConfig.socials.youtube} className="social-btn" title="YouTube" target="_blank" rel="noreferrer">YT</a>
        <a href={siteConfig.socials.pinterest} className="social-btn" title="Pinterest" target="_blank" rel="noreferrer">PI</a>
        <a href={`mailto:${siteConfig.email}`} className="social-btn" title="Email">✉</a>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="footer-copy">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
      <div className="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Media Kit</a>
        <a href="#collab">Work With Me</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const revealRef = useReveal();

  return (
    <div ref={revealRef}>
      <Navbar />
      <Hero />
      <Marquee />
      <Gallery />
      <About />
      <Stats />
      <Portfolio />
      <PhotoStrip />
      <Blog />
      <Contact />
      <Newsletter />
      <Footer />
    </div>
  );
}
