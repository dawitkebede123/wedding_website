import RsvpForm from "./components/RsvpForm";

export default function Home() {
  return (
    <div className="page">
      <main className="page-main">
        <header className="hero">
          <div className="hero-overlay" />
          <nav className="hero-nav">
            <span className="logo">Elsi + Dawit</span>
            <div className="nav-links">
              <a href="#story">Our Story</a>
              <a href="#details">Details</a>
              <a href="#gallery">Gallery</a>
              <a href="#rsvp">RSVP</a>
            </div>
          </nav>
          <div className="hero-content">
            <p className="eyebrow">Sunday, January 25, 2026 · Addis Ababa</p>
            <h1>We are getting married</h1>
            <p className="hero-subtitle">
              Join us for a church ceremony and an all day celebration of love,
              laughter, and family.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#rsvp">
                RSVP Now
              </a>
              <a className="btn btn-ghost" href="#details">
                View Details
              </a>
            </div>
          </div>
          <div className="hero-glow" />
        </header>

        <section id="story" className="section story">
          <div>
            <p className="section-label">Our Story</p>
            <h2>From first hello to forever</h2>
            <p className="section-text">
              A simple message on Telegram turned into long calls across time, lunch-time walks, after-work café moments, and a love that grew stronger every day. With the support of our families and countless shared memories along the way, our journey brought us here — grateful, excited, and ready to celebrate with everyone who made our story possible. 💛.
            </p>
            <div className="story-stats">
              <div>
                <span>3</span>
                <p>Years together</p>
              </div>
              {/* <div>
                <span>14</span>
                <p>Countries visited</p>
              </div>
              <div>
                <span>1</span>
                <p>Forever to go</p>
              </div> */}
            </div>
          </div>
          <div className="rotating-ring">
            <div className="ring">
              <img
                src="https://drive.google.com/uc?export=view&id=1F-M3QiK8kiXxscqaEW2Wo5BIWmlKMlj3"
                alt="Couple laughing"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=1rEux1u5NYrMyEqLE9ICoCfxxnB948Jhv"
                alt="Sunset walk"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=1ujV2Pq15socpp_GUIYNE_mi1BvQqXa9v"
                alt="Hands together"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=1Ay1OQ5Ptb6MlrEdUjovFUMAujoBwkaqu"
                alt="Wedding rings"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=17ZwUKFMDfZHOHfT76ph7l8VfZyl7BnBy"
                alt="Romantic dinner"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=1taNBATM8TLHiynuBW2P30MJJ0i25jIxJ"
                alt="Bouquet detail"
              />
            </div>
            <div className="ring ring-secondary">
              <img
                src="https://drive.google.com/uc?export=view&id=1RzRSohN1u-uBzj-AJyohkaaCwScxFFG3"
                alt="Bride smile"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=1Ay1OQ5Ptb6MlrEdUjovFUMAujoBwkaqu"
                alt="Wedding rings"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=17ZwUKFMDfZHOHfT76ph7l8VfZyl7BnBy"
                alt="Romantic dinner"
              />
              <img
                src="https://drive.google.com/uc?export=view&id=1RzRSohN1u-uBzj-AJyohkaaCwScxFFG3"
                alt="Floral detail"
              />
            </div>
          </div>
        </section>

        <section id="details" className="section details">
          <div className="details-card">
            <h3>Ceremony</h3>
            {/* <p>5:00 PM · Villa Aurora Gardens</p> */}
            {/* <span>Via del Sole 14, Florence, Italy</span> */}
          </div>
          <div className="details-card">
            <h3>Reception</h3>
            {/* <p>7:00 PM · La Terrazza</p> */}
            {/* <span>Live music, candlelit dinner, and dancing.</span> */}
          </div>
          <div className="details-card">
            <h3>Dress Code</h3>
            {/* <p>Black Tie Optional</p> */}
            {/* <span>Soft neutrals, satin, and elegant textures.</span> */}
          </div>
          <div className="details-card map-card">
            <h3>Location Focus</h3>
            <p>8.972891, 38.896386</p>
            <div className="map-embed">
              <iframe
                title="Wedding location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=38.886386%2C8.962891%2C38.906386%2C8.982891&layer=mapnik&marker=8.972891%2C38.896386"
                loading="lazy"
              />
            </div>
            <a
              className="map-link"
              href="https://www.openstreetmap.org/?mlat=8.972891&mlon=38.896386#map=15/8.972891/38.896386"
              target="_blank"
              rel="noreferrer"
            >
              Open in maps
            </a>
          </div>
        </section>

        <section id="gallery" className="section gallery">
          <div className="gallery-header">
            <p className="section-label">Gallery</p>
            <h2>Moments that inspire</h2>
            <p className="section-text">
              A preview of the romance, florals, and glow we are bringing to the
              celebration.
            </p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-card float-slow">
              {/* <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop"
                alt="Bride portrait"
              /> */}
            </div>
            <div className="gallery-card float-fast">
              {/* <img
                src="https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?q=80&w=900&auto=format&fit=crop"
                alt="Couple embrace"
              /> */}
            </div>
            <div className="gallery-card float-medium">
              {/* <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop"
                alt="Champagne toast"
              /> */}
            </div>
            <div className="gallery-card float-slow">
              {/* <img
                src="https://images.unsplash.com/photo-1465146633011-14f0f5fa3bcb?q=80&w=900&auto=format&fit=crop"
                alt="Table setting"
              /> */}
            </div>
          </div>
        </section>

        <section id="rsvp" className="section rsvp">
          <div className="rsvp-card">
            <div>
              <p className="section-label">RSVP</p>
              <h2>We would love to celebrate with you</h2>
              <p className="section-text">
                Kindly respond by Sunday, January 25, 2026. We cannot wait to see you.
              </p>
            </div>
            <RsvpForm />
          </div>
        </section>

        <footer className="footer">
          <p>With love, Elsi & Dawit · #ElsiDawitForever</p>
        </footer>
      </main>
    </div>
  );
}
