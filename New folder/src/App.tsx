import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Globe2, Mic, Play, Sparkles, Zap } from 'lucide-react';
import Navigation from '@/components/ui/Navigation';
import Hero from '@/components/ui/Hero';
import Contributors from '@/components/ui/Contributors';

const plans = [
  { name: 'Free', monthly: 0, description: 'A gentle start for solo founders.', features: ['100 minutes / month', '1 voice agent', 'Basic call summaries'], cta: 'Start for free' },
  { name: 'Pro', monthly: 49, description: 'For teams ready to sound bigger.', features: ['1,000 minutes / month', '3 voice agents', 'Calendar integrations'], cta: 'Choose Pro', popular: true },
  { name: 'Elite', monthly: 129, description: 'Powerful coverage for busy teams.', features: ['3,500 minutes / month', 'Unlimited agents', 'Priority support'], cta: 'Choose Elite' },
  { name: 'Premium', monthly: 249, description: 'A complete front desk, on call.', features: ['10,000 minutes / month', 'Custom voice & tone', 'Advanced analytics'], cta: 'Choose Premium' },
  { name: 'Business', monthly: 499, description: 'Scale every conversation with confidence.', features: ['Unlimited minutes', 'Multi-location routing', 'Dedicated success team'], cta: 'Talk to our team' },
];

const APP_URL = 'https://halo-ai-app.base44.app';

function App() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [currency, setCurrency] = useState<'USD' | 'NGN'>('USD');
  const [isPlaying, setIsPlaying] = useState(false);
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');

  const exchangeRate = 1500;
  const formatPrice = (price: number) => {
    const value = billing === 'annual' ? price * 0.8 : price;
    if (currency === 'NGN') return value === 0 ? 'Free' : `₦${Math.round(value * exchangeRate).toLocaleString()}`;
    return value === 0 ? 'Free' : `$${value}`;
  };

  const bars = useMemo(() => Array.from({ length: 64 }, (_, index) => 16 + ((index * 17) % 42)), []);
  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2800);
  };

  const handleGetStarted = () => {
    window.location.href = APP_URL;
  };

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) {
      showNotice('You are on the list. We will be in touch soon.');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-black text-white">
      {notice && <div className="toast">{notice}</div>}
      <Navigation />

      <main id="top">
        <Hero />

        <section className="logo-strip"><span>BUILT FOR THE BOLD</span><b>Vercel</b><b>LINEAR</b><b>loom</b><b>Arc</b><b>notion</b></section>

        <section id="product" className="dark-section section-grid feature-section">
          <div className="section-heading">
            <div className="eyebrow"><Zap size={13} /> WHY SEAMLESS</div>
            <h2>Less waiting.<br /><em>More doing.</em></h2>
            <p>We handle the little moments that make a big difference — with warmth, speed, and a memory that never slips.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card tall">
              <span className="card-number">01</span>
              <div className="mini-calendar">
                <div className="calendar-top">TODAY <span>JUN 18</span></div>
                <div className="calendar-line active"><b>09:30</b><span>New patient intake</span><i>CONFIRMED</i></div>
                <div className="calendar-line"><b>11:00</b><span>Strategy call</span><i>UP NEXT</i></div>
                <div className="calendar-line"><b>14:30</b><span>Follow-up</span><i>OPEN</i></div>
              </div>
              <h3>Every detail, handled.</h3>
              <p>Bookings, reschedules, and reminders happen automatically, day or night.</p>
            </article>
            <article className="feature-card voice-card">
              <span className="card-number">02</span>
              <div className="voice-orb">
                <div className="voice-wave">{bars.slice(0, 22).map((height, index) => <i key={index} style={{ height: `${height}px` }} />)}</div>
                <Mic size={28} />
              </div>
              <h3>Sounds like you.</h3>
              <p>A voice that feels natural, on-brand, and unmistakably human.</p>
            </article>
            <article className="feature-card">
              <span className="card-number">03</span>
              <div className="metric">24<span>/7</span></div>
              <h3>Always in the room.</h3>
              <p>Never miss the call, even when your team is busy, offline, or asleep.</p>
              <div className="corner-grid" />
            </article>
          </div>
        </section>

        <section id="solutions" className="solutions section-grid">
          <div className="section-heading split-heading">
            <div>
              <div className="eyebrow"><Sparkles size={13} /> MADE FOR MOMENTUM</div>
              <h2>Your front desk,<br /><em>reimagined.</em></h2>
            </div>
            <p>From first hello to lasting relationship, Seamless makes every interaction feel considered.</p>
          </div>
          <div className="solution-showcase">
            <div className="showcase-list">
              <div className="showcase-item active"><span>01</span><div><strong>Answer every patient</strong><p>Give every caller the attention they deserve.</p></div><ArrowRight size={18} /></div>
              <div className="showcase-item"><span>02</span><div><strong>Turn calls into growth</strong><p>Capture opportunities while they are warm.</p></div><ArrowRight size={18} /></div>
              <div className="showcase-item"><span>03</span><div><strong>Keep your team moving</strong><p>Remove the admin from every busy day.</p></div><ArrowRight size={18} /></div>
            </div>
            <div className="dashboard">
              <div className="dash-glow" />
              <div className="dash-header"><span>SEAMLESS / OVERVIEW</span><span className="dash-status"><i /> LIVE</span></div>
              <div className="dash-content">
                <div className="dash-figure"><div className="dash-face" /><div className="dash-shoulder" /></div>
                <div className="dash-data">
                  <small>CALLS HANDLED TODAY</small>
                  <strong>1,284</strong>
                  <div className="dash-chart">{bars.slice(0, 28).map((height, index) => <i key={index} style={{ height: `${height / 2}px` }} />)}</div>
                  <div className="dash-footer"><span>+18.4% this week</span><span>Live</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contributors />

        <section id="about" className="founders dark-section section-grid">
          <div className="eyebrow"><Sparkles size={13} /> THE PEOPLE BEHIND THE CALL</div>
          <div className="founder-intro">
            <h2>Built with care.<br /><em>Led with purpose.</em></h2>
            <p>We believe technology should make people feel more human, not less. Seamless is our answer to the noisy, disconnected way business happens online.</p>
          </div>
          <div className="founder-grid">
            <div className="founder-card">
              <div className="founder-photo photo-bryan" />
              <div className="founder-meta">
                <span>CEO & FOUNDER</span>
                <h3>Bryan Bulus</h3>
                <p>Building tools that give ambitious teams their time back.</p>
              </div>
            </div>
            <div className="founder-card">
              <div className="founder-photo photo-jedidiah" />
              <div className="founder-meta">
                <span>CO-FOUNDER</span>
                <h3>Jedidiah Bulus</h3>
                <p>Making every interaction feel a little more thoughtful.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="pricing section-grid">
          <div className="section-heading">
            <div className="eyebrow"><Zap size={13} /> SIMPLE, LIKE IT SHOULD BE</div>
            <h2>Pick your pace.<br /><em>We'll handle the rest.</em></h2>
            <p>Start light, grow when you are ready. Every plan is built to help you sound your best.</p>
          </div>
          <div className="pricing-controls">
            <div className="toggle">
              <button className={billing === 'monthly' ? 'selected' : ''} onClick={() => setBilling('monthly')}>Monthly</button>
              <button className={billing === 'annual' ? 'selected' : ''} onClick={() => setBilling('annual')}>Annual <span>SAVE 20%</span></button>
            </div>
            <div className="toggle currency-toggle">
              <button className={currency === 'USD' ? 'selected' : ''} onClick={() => setCurrency('USD')}>$ USD</button>
              <button className={currency === 'NGN' ? 'selected' : ''} onClick={() => setCurrency('NGN')}>₦ NGN</button>
            </div>
          </div>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card ${plan.popular ? 'popular' : ''}`} key={plan.name}>
                {plan.popular && <div className="popular-tag">MOST POPULAR</div>}
                <span className="plan-name">{plan.name}</span>
                <p>{plan.description}</p>
                <div className="price">{formatPrice(plan.monthly)}{plan.monthly > 0 && <small>/mo</small>}</div>
                <button className={plan.popular ? 'lime-button' : 'outline-button'} onClick={handleGetStarted}>
                  {plan.cta} <ArrowRight size={15} />
                </button>
                <div className="price-divider" />
                <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cta section-grid">
          <div className="cta-glow" />
          <div className="eyebrow"><Sparkles size={13} /> BOOK MINUTES. LIVE DAYS.</div>
          <h2>Make your next call<br /><em>the best one yet.</em></h2>
          <p>See what a little more time can do for your business.</p>
          <button className="lime-button" onClick={handleGetStarted}>Get started free <ArrowRight size={16} /></button>
        </section>
      </main>

      <footer className="footer section-grid">
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#top"><span className="brand-mark"><span /></span> seamless<span className="brand-dot">.</span></a>
            <p>More time for the work<br />only you can do.</p>
            <form className="email-form" onSubmit={handleSubscribe}>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required />
              <button aria-label="Subscribe"><ArrowRight size={17} /></button>
            </form>
          </div>
          <div className="footer-links">
            <div><span>Explore</span><a href="#product">Product</a><a href="#solutions">Solutions</a><a href="#pricing">Pricing</a></div>
            <div><span>Company</span><a href="#about">About us</a><a href="#about">Our story</a><a href="#top">Careers</a></div>
            <div><span>Follow</span><a href="#top">LinkedIn</a><a href="#top">Instagram</a><a href="#top">X / Twitter</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Seamless Call</span>
          <span>Made for the next normal.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
