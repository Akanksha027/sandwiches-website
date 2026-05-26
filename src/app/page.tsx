'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const APK_LINK =
  'https://expo.dev/accounts/akanksha_singh/projects/frontend/builds/c2c1839b-b82f-45fd-a1ce-d6f4359b1da6';

const features = [
  {
    icon: '🍔',
    title: 'Huge Menu',
    desc: 'Explore hundreds of fresh items — sandwiches, burgers, pizza, drinks, and more, all in one place.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast Delivery',
    desc: 'Real-time order tracking lets you follow your food from the kitchen right to your doorstep.',
  },
  {
    icon: '🎟️',
    title: 'Exclusive Coupons',
    desc: 'Unlock special discounts and promo codes every week just for being a Sandwiches app user.',
  },
  {
    icon: '❤️',
    title: 'Save Favourites',
    desc: 'Bookmark your go-to meals for ultra-quick reordering — because your taste buds never forget.',
  },
  {
    icon: '📍',
    title: 'Smart Address Manager',
    desc: 'Save multiple delivery addresses and switch between them with a single tap.',
  },
  {
    icon: '🔒',
    title: 'Secure Payments',
    desc: 'Pay safely via multiple methods. Your financial data is always protected and encrypted.',
  },
];

const steps = [
  {
    num: '1',
    title: 'Download the App',
    desc: 'Tap the Download APK button and install the Sandwiches app on your Android device in seconds.',
  },
  {
    num: '2',
    title: 'Browse & Order',
    desc: 'Pick from a wide menu of fresh food. Add items to your cart and apply coupon codes for deals.',
  },
  {
    num: '3',
    title: 'Enjoy Your Food',
    desc: 'Track your order in real time and enjoy hot, fresh food delivered straight to your door.',
  },
];

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ── Navbar ── */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <Image src="/logo.png" alt="Sandwiches Logo" width={44} height={44} style={{ borderRadius: 12, objectFit: 'cover' }} />
            <span className="nav-logo-text">Sandwiches</span>
          </a>
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#download" className="nav-cta">Download APK</a></li>
          </ul>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-inner">
          {/* Left Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Now available on Android
            </div>
            <h1 className="hero-title">
              Fresh Food,<br />
              <span>Delivered Fast</span>
            </h1>
            <p className="hero-subtitle">
              Order your favourite sandwiches, burgers, and meals from local restaurants.
              Real-time tracking, exclusive coupons, and lightning-fast delivery — all in one app.
            </p>
            <div className="hero-actions">
              <a href={APK_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" id="hero-download-btn">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
                </svg>
                Download APK
              </a>
              <a href="#features" className="btn-secondary">
                Learn More
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">100+</div>
                <div className="stat-label">Menu Items</div>
              </div>
              <div className="stat">
                <div className="stat-number">30 min</div>
                <div className="stat-label">Avg. Delivery</div>
              </div>
              <div className="stat">
                <div className="stat-number">4.8★</div>
                <div className="stat-label">User Rating</div>
              </div>
            </div>
          </div>

          {/* Right — Phone Mockup */}
          <div className="phone-wrap">
            <div className="phone-glow" />
            <div className="phone-float">
              <div className="phone-frame">
                <div className="phone-notch" />
                <div className="phone-screen">
                  {/* Screen Header */}
                  <div className="phone-screen-header">
                    <div className="phone-screen-header-top">
                      <div>
                        <div className="phone-header-loc">📍 New Delhi, India</div>
                        <div className="phone-header-title">Sandwiches 🥪</div>
                      </div>
                      <div className="phone-avatar">👤</div>
                    </div>
                    <div className="phone-search-bar">🔍 Search for food...</div>
                  </div>
                  {/* Screen Body */}
                  <div className="phone-body">
                    <div className="phone-cats">
                      <div className="phone-cat active">All</div>
                      <div className="phone-cat">🍔 Burgers</div>
                      <div className="phone-cat">🍕 Pizza</div>
                    </div>
                    {[
                      { emoji: '🥪', name: 'Club Sandwich', price: '₹199' },
                      { emoji: '🍔', name: 'Smash Burger', price: '₹249' },
                      { emoji: '🍕', name: 'Margherita', price: '₹299' },
                    ].map((item) => (
                      <div className="phone-card" key={item.name}>
                        <div className="phone-card-img">{item.emoji}</div>
                        <div>
                          <div className="phone-card-name">{item.name}</div>
                          <div className="phone-card-price">{item.price}</div>
                        </div>
                        <div className="phone-card-btn">+</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section features-bg" id="features">
        <div className="section-inner">
          <div className="section-label">Why Sandwiches?</div>
          <h2 className="section-title">Everything you need,<br /><span>in one app</span></h2>
          <p className="section-subtitle">
            Designed for food lovers who want speed, variety, and great deals — all without the hassle.
          </p>
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section" id="how-it-works">
        <div className="section-inner">
          <div style={{ textAlign: 'center' }}>
            <div className="section-label" style={{ marginInline: 'auto' }}>Simple Process</div>
            <h2 className="section-title">Get started in<br /><span>3 easy steps</span></h2>
            <p className="section-subtitle" style={{ marginInline: 'auto' }}>
              From download to delivery, it takes just minutes to enjoy your first order.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div className="step-card" key={s.num}>
                <div className="step-num">{s.num}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section className="download-section" id="download">
        <div className="download-inner">
          <h2 className="download-title">Ready to order?</h2>
          <p className="download-subtitle">
            Download the Sandwiches app for free on Android and get your first meal delivered in minutes.
          </p>
          <div className="download-buttons">
            <a href={APK_LINK} target="_blank" rel="noopener noreferrer" className="btn-white" id="main-download-btn">
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
              </svg>
              Download APK for Android
            </a>
            <a href="#features" className="btn-outline-white">
              See All Features
            </a>
          </div>
          <p className="download-note">Free to download · Android 8.0+ · No sign-up required to browse</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <Image src="/logo.png" alt="Sandwiches" width={40} height={40} style={{ borderRadius: 10, objectFit: 'cover' }} />
                <span className="footer-logo-text">Sandwiches</span>
              </div>
              <p className="footer-tagline">
                Fresh food, fast delivery. Order your favourite meals from local restaurants with just a few taps.
              </p>
            </div>
            <div>
              <div className="footer-col-title">Quick Links</div>
              <ul className="footer-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#download">Download</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Download</div>
              <ul className="footer-links">
                <li>
                  <a href={APK_LINK} target="_blank" rel="noopener noreferrer">
                    📱 Android APK
                  </a>
                </li>
                <li><a href="#" style={{ opacity: 0.4, cursor: 'not-allowed' }}>🍎 iOS — Coming Soon</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">
              © {new Date().getFullYear()} <span>Sandwiches</span>. Made with <span className="footer-heart">♥</span> by Akanksha Singh
            </div>
            <div className="footer-copy">
              Built with Next.js & TypeScript
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
