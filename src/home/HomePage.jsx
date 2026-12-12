import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, HeartHandshake, Leaf, MapPin, Menu, MessageCircle, Milk, Smartphone, X } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { BRAND } from '../data/brand';
import DeliveryChecker from './DeliveryChecker';
import ProductShowcase from './ProductShowcase';
import useHomeStory from './useHomeStory';
import { chapters, ordering, whatsappLink } from './content';
import styles from './home.module.css';

const orderHref = whatsappLink('Hello Aranya, I’d like to place an order.');
const navItems = ['home', 'products', 'source', 'process', 'quality', 'delivery', 'everyday'];
const sourceTopics = [[Milk, 'Farm Sourcing'], [Leaf, 'Natural Feed'], [HeartHandshake, 'Animal Care']];
const qualityTopics = ['Quality Checks', 'Testing Procedures', 'Safety Practices', 'Processing Standards'];

function ButtonLink({ href, children, variant = 'orange' }) {
  return <a className={`${styles.pill} ${styles[variant]}`} href={href}>{children}</a>;
}

function HomeLogo({ priority = false }) {
  return (
    <picture className={styles.logo}>
      <source srcSet="/home/aranya-logo.webp" type="image/webp" />
      <BrandLogo priority={priority} />
    </picture>
  );
}

function HomeHeader({ active }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  return (
    <header className={styles.header} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current.focus(); }
    }}>
      <a href="#home" aria-label="Aranya home"><HomeLogo priority /></a>
      <button ref={toggle} className={styles.menu} type="button" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="home-navigation" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="home-navigation" className={styles.nav} data-open={open} aria-label="Homepage navigation">
        {navItems.map((id) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
          onClick={() => setOpen(false)}>{chapters.find(([chapter]) => chapter === id)[1]}</a>)}
      </nav>
      <div className={styles.navActions}>
        <ButtonLink variant="outline" href={ordering.app || '#ordering'}><Smartphone size={16} aria-hidden="true" /> Get the App</ButtonLink>
        <ButtonLink href={orderHref || '#ordering'}><MessageCircle size={17} aria-hidden="true" /> Order on WhatsApp</ButtonLink>
      </div>
    </header>
  );
}

function Hero({ active }) {
  return (
    <section id="home" data-chapter className={styles.hero} aria-labelledby="home-title">
      <picture className={styles.heroImage} data-hero-image>
        <source media="(max-width: 650px)" srcSet="/home/hero-mobile.webp" />
        <img src="/home/hero.webp" srcSet="/home/hero-medium.webp 1024w, /home/hero.webp 1536w" sizes="100vw"
          width="1536" height="1024" alt="" fetchPriority="high" />
      </picture>
      <HomeHeader active={active} />
      <div className={styles.heroContent} id="journey-start" tabIndex={-1}>
        <p className={styles.eyebrow}>The Aranya Journey</p>
        <h1 id="home-title"><span data-hero-line>Nature’s</span> <span data-hero-line>goodness</span> <span data-hero-line>begins <em>here.</em></span></h1>
        <p className={styles.heroIntro}>From our farms to your Hyderabad home.</p>
        <div className={styles.actions}>
          <ButtonLink href="#source">Discover Our Journey <ArrowRight size={18} aria-hidden="true" /></ButtonLink>
          <ButtonLink variant="paper" href="#products">Explore Products</ButtonLink>
        </div>
      </div>
      <a className={styles.scroll} href="#source"><ArrowDown size={18} aria-hidden="true" /> Scroll to explore the journey</a>
      <span className={styles.heroCaption}>Illustrative farm scene</span>
    </section>
  );
}

function ChapterProgress({ active }) {
  const index = chapters.findIndex(([id]) => id === active);
  return (
    <nav className={styles.progress} aria-label="Journey chapters">
      <span aria-hidden="true">{String(index + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
      {chapters.map(([id, label]) => <a key={id} href={`#${id}`} aria-label={label} aria-current={id === active ? 'location' : undefined} />)}
    </nav>
  );
}

function Scene({ id, label, heading, copy, alt, reverse, caption, children }) {
  return (
    <section id={id} data-chapter data-scene className={styles.scene} data-reverse={reverse} aria-labelledby={`${id}-title`}>
      <figure className={styles.sceneVisual} data-image-frame>
        <img src={`/home/${id}.webp`} srcSet={`/home/${id}-small.webp 768w, /home/${id}.webp 1280w`}
          sizes="(max-width: 700px) 100vw, 58vw" width="1280" height="853" loading="lazy" decoding="async" alt={alt} />
        {caption && <figcaption data-process-label={id === 'process' ? '' : undefined}>{caption}</figcaption>}
      </figure>
      <div className={styles.sceneContent} data-copy>
        <p className={styles.eyebrow}>{label}</p>
        <h2 id={`${id}-title`}>{heading}</h2>
        <p className={styles.sceneCopy}>{copy}</p>
        {children}
      </div>
    </section>
  );
}

function BrandFinale() {
  return (
    <section id="contact" data-chapter className={styles.finale} aria-labelledby="finale-title">
      <div data-copy className={styles.finaleLockup}>
        <HomeLogo />
        <h2 id="finale-title"><span className={styles.srOnly}>Aranya. </span>{BRAND.tagline}</h2>
      </div>
      <div id="ordering" className={styles.ordering} data-copy>
        <div className={styles.actions}>
          {orderHref ? <ButtonLink href={orderHref}><MessageCircle size={18} aria-hidden="true" /> Order on WhatsApp</ButtonLink>
            : <span className={`${styles.pill} ${styles.unavailable}`}><MessageCircle size={18} aria-hidden="true" /> Order on WhatsApp</span>}
          {ordering.app ? <ButtonLink variant="paper" href={ordering.app}><Smartphone size={18} aria-hidden="true" /> Get the App</ButtonLink>
            : <span className={`${styles.pill} ${styles.unavailable}`}><Smartphone size={18} aria-hidden="true" /> Get the App</span>}
          <ButtonLink variant="outline" href="#products">Explore Products <ArrowRight size={17} aria-hidden="true" /></ButtonLink>
        </div>
        {(!orderHref || !ordering.app) && <p>{!orderHref && !ordering.app ? 'WhatsApp ordering and the app link are awaiting confirmation.' : (!orderHref ? 'WhatsApp ordering is awaiting confirmation.' : 'The app link is awaiting confirmation.')}</p>}
      </div>
    </section>
  );
}

export default function HomePage() {
  const root = useRef(null);
  const active = useHomeStory(root);
  return (
    <div ref={root} className={styles.home}>
      <a className={styles.skip} href="#journey-start">Skip to content</a>
      <main>
        <Hero active={active} />
        <Scene id="source" label="The Source" heading={<>Every drop has<br />a <em>beginning.</em></>}
          copy="The journey begins at the farm, with the land, the herd and the people who care for them."
          alt="A dairy cow grazing in a sunlit green pasture" caption="Illustrative farm scene">
          <ul className={styles.sourceTopics}>{sourceTopics.map(([Icon, label]) => <li key={label}><Icon size={27} aria-hidden="true" />{label}</li>)}</ul>
        </Scene>
        <Scene id="collection" label="The Collection" reverse heading={<>A journey<br />shaped by <em>care.</em></>}
          copy="The first pour marks the start of milk’s journey from the farm to your kitchen."
          alt="Milk pouring into a stainless-steel vessel" caption="Illustrative collection scene" />
        <Scene id="quality" label="The Quality" heading={<>Care in<br />every <em>detail.</em></>}
          copy="Quality is about what happens along the way, from handling to testing and packing."
          alt="A lab technician examining a sample under a microscope" caption="Illustrative dairy laboratory">
          <ul className={styles.qualityTopics}>{qualityTopics.map((label) => <li key={label}><Check size={16} aria-hidden="true" />{label}</li>)}</ul>
        </Scene>
        <Scene id="process" label="The Process" reverse heading={<>From the process<br />to the <em>pack.</em></>}
          copy="Aranya milk comes in sealed pouches, ready for the everyday moments you make with it."
          alt="Unbranded sealed milk pouches on a stainless-steel conveyor" caption="Illustrative dairy packaging line" />
        <ProductShowcase />
        <Scene id="delivery" label="In Hyderabad" heading={<>From our journey<br />to your <em>doorstep.</em></>}
          copy="Enter your Hyderabad pincode to check for Aranya delivery."
          alt="Charminar in Hyderabad in warm evening light">
          <div className={styles.deliveryDetails}>
            <DeliveryChecker />
            <p className={styles.deliveryLocation}><MapPin size={16} aria-hidden="true" /> Hyderabad, Telangana</p>
          </div>
        </Scene>
        <Scene id="everyday" label="Everyday Aranya" heading={<>A little goodness<br />in <em>every day.</em></>}
          copy="Milk with breakfast, curd with lunch, and a spoonful of ghee over dinner. The little things that make a day feel like home."
          alt="An Indian family sharing breakfast in a sunlit kitchen" />
        <BrandFinale />
      </main>
      <ChapterProgress active={active} />
    </div>
  );
}
