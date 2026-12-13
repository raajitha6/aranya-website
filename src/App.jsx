import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowUpRight, Menu, X, Milk, Leaf, Sparkles, MoveRight } from 'lucide-react';
import { BRAND } from './data/brand';
import PageRoute from './pages/PageRoute';
import './styles/index.css';

gsap.registerPlugin(ScrollTrigger);
const links = [['Story','#story'],['Our way','#journey'],['Products','#products'],['Standards','#quality']];

function Logo({ className='' }) { return <img src={BRAND.logoSrc} alt="Aranya" className={`aranya-logo ${className}`} />; }
function Bottle({ tone='cream', size='' }) { return <div className={`bottle-product bottle-${tone} ${size}`}><img src="/brand/milk-bottle.png" alt="Aranya milk bottle" loading="lazy"/></div>; }

function Header({active}) {
 const [open,setOpen]=useState(false);
 return <header className="site-header"><a href="#home" aria-label="Aranya home"><Logo/></a><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}>{open?<X/>:<Menu/>}</button><nav className={open?'nav nav-open':'nav'}>{links.map(([label,href])=><a key={href} className={active===href?'nav-active':''} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav></header>
}

function HomePage(){
 const [active,setActive]=useState('#home'); const root=useRef(null);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const lenis=new Lenis({duration:1.05,smoothWheel:true}); lenis.on('scroll',ScrollTrigger.update);
  const tick=t=>lenis.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  const ctx=gsap.context(()=>{
   gsap.from('.hero-kicker,.hero-title,.hero-copy,.hero-actions,.hero-art',{y:28,opacity:0,duration:1,stagger:.1,ease:'power3.out',delay:.15});
   gsap.to('.milk-orbit',{rotate:360,duration:42,repeat:-1,ease:'none'});
   gsap.to('.hero-drop',{y:-16,rotate:8,duration:3.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
   gsap.fromTo('.hero-bottle-frame',{y:26,rotate:2,scale:.96},{y:0,rotate:0,scale:1,duration:1.4,delay:.45,ease:'power3.out'});
   gsap.to('.hero-bottle-frame',{y:-9,duration:4.6,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.9});
   gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.fromTo(el,{y:34,opacity:0},{y:0,opacity:1,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 82%',once:true}}));
   links.concat([['Home','#home'],['Philosophy','#philosophy'],['Contact','#contact']]).forEach(([,id])=>{const el=document.querySelector(id);if(el)ScrollTrigger.create({trigger:el,start:'top 40%',end:'bottom 40%',onEnter:()=>setActive(id),onEnterBack:()=>setActive(id)});});
  },root);
  return()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy();};
 },[]);
 return <div ref={root} className="site-shell"><Header active={active}/><main>
  <section id="home" className="hero"><div className="hero-grain"/><div className="hero-copy-wrap"><Logo className="hero-logo"/><p className="eyebrow hero-kicker"><span className="eyebrow-dot"/> A softer kind of everyday</p><h1 className="hero-title">Goodness,<br/><em>in its own</em><br/>good time.</h1><p className="hero-copy">Milk for the little rituals that make a day feel like yours.</p><div className="hero-actions"><a href="#story" className="button button-dark">Meet Aranya <ArrowDown size={16}/></a><span className="hero-note">Nature’s goodness in every drop.</span></div></div><div className="hero-art" aria-label="Aranya milk bottle with an abstract milk drop"><div className="art-sun"/><div className="milk-orbit orbit-one"/><div className="milk-orbit orbit-two"/><div className="hero-drop"><div className="drop-shine"/><span>milk<br/>made<br/><i>simple</i></span></div><div className="hero-bottle-frame"><img src="/brand/milk-bottle.png" alt="Aranya milk bottle" fetchPriority="high"/></div><div className="hero-caption">A little ritual<br/>worth keeping <MoveRight size={18}/></div><span className="art-index">01 / 04</span></div><div className="hero-bottom"><span>From morning to moonrise</span><a href="#story" aria-label="Scroll to brand story"><ArrowDown size={17}/></a><span>Scroll gently</span></div></section>
  <section id="story" className="story section-pad"><div className="section-meta" data-reveal><span>01 — A note from us</span><span>ARANYA / EST. —</span></div><div className="story-grid"><p className="eyebrow" data-reveal>It begins with a feeling</p><div data-reveal><h2 className="display">The best things<br/>don’t need to <em>hurry.</em></h2><p className="body-copy">A glass of milk before the day begins. A familiar taste at the kitchen table. Aranya is here for the small, good moments that make home feel like home.</p><a className="text-link" href="#philosophy">A little about what we believe <ArrowUpRight size={16}/></a></div></div><div className="story-mark" aria-hidden="true">A<span>.</span></div></section>
  <section id="philosophy" className="manifesto"><div className="manifesto-inner" data-reveal><span className="manifesto-icon"><Milk size={24}/></span><p className="eyebrow">Our simple philosophy</p><h2>Good milk should feel<br/>like <em>goodness.</em></h2><p>Thoughtfully made for the moments that matter to you. More about our approach is coming soon.</p></div><div className="manifesto-side">NATURE’S GOODNESS<br/>IN EVERY DROP</div></section>
  <section id="journey" className="journey section-pad"><div className="section-meta" data-reveal><span>02 — From care to cup</span><span>THE ARANYA WAY</span></div><div className="journey-head" data-reveal><p className="eyebrow">A thoughtful little journey</p><h2 className="display">Made with care.<br/><em>Meant for sharing.</em></h2></div><div className="journey-flow"><article data-reveal><span className="journey-num">A</span><Leaf/><h3>Care comes first</h3><p>Our approach to making and sourcing will be shared here once confirmed.</p></article><div className="flow-line"><span/></div><article data-reveal><span className="journey-num">B</span><Milk/><h3>Handled thoughtfully</h3><p>Details about our process are being prepared with the Aranya team.</p></article><div className="flow-line"><span/></div><article data-reveal><span className="journey-num">C</span><Sparkles/><h3>Ready for your table</h3><p>A familiar pour for breakfasts, recipes and everything in between.</p></article></div></section>
  <section id="products" className="products section-pad"><div className="section-meta" data-reveal><span>03 — The everyday collection</span><span>PRODUCTS / PREVIEW</span></div><div className="products-heading" data-reveal><div><p className="eyebrow">A place for what’s next</p><h2 className="display">Meet your new<br/><em>usual.</em></h2></div><p>Product names, sizes and details will appear here when confirmed.</p></div><div className="product-grid"><article className="product-card card-peach" data-reveal><span className="product-number">01 / COMING SOON</span><Bottle tone="cream"/><div className="product-info"><div><p>THE ARANYA COLLECTION</p><h3>Everyday milk</h3></div><span className="product-arrow"><ArrowUpRight/></span></div></article><article className="product-card card-lilac" data-reveal><span className="product-number">02 / COMING SOON</span><Bottle tone="berry" size="pack-small"/><div className="product-info"><div><p>THE ARANYA COLLECTION</p><h3>Something lovely</h3></div><span className="product-arrow"><ArrowUpRight/></span></div></article></div><p className="placeholder-note">Illustrative packaging preview — final product range and specifications to be confirmed.</p></section>
  <section id="quality" className="quality section-pad"><div className="quality-stamp" data-reveal>MADE<br/>WITH<br/><i>care</i></div><div className="quality-copy" data-reveal><p className="eyebrow">04 — The details matter</p><h2 className="display">Trust is in<br/>the <em>details.</em></h2><p className="body-copy">We’ll share verified information about quality, handling and standards here. Until then, we’ll leave the promises to the facts.</p><a className="text-link" href="#contact">Ask us a question <ArrowUpRight size={16}/></a></div><div className="quality-foot">NO CLAIMS WITHOUT THE DETAILS <span>✳</span></div></section>
  <section id="contact" className="contact section-pad"><div className="contact-orb"/><div className="contact-content" data-reveal><p className="eyebrow">A good thing starts with hello</p><h2 className="display">Let’s make<br/>room for <em>good.</em></h2><p>Official contact and ordering information will be added here.</p><a href="mailto:" className="button button-light" onClick={e=>{e.preventDefault();document.getElementById('contact-note').focus();}}>Get in touch <ArrowUpRight size={17}/></a><label id="contact-note" tabIndex="-1" className="contact-note">Contact details coming soon</label></div></section>
 </main><footer className="footer"><div><Logo className="footer-logo"/><p>Nature’s goodness in every drop.</p></div><nav>{links.map(([l,h])=><a key={h} href={h}>{l}</a>)}</nav><span>© {new Date().getFullYear()} Aranya · Brand details to be confirmed</span></footer></div>
}

export default function App(){
 const path=window.location.pathname.replace(/\/$/,'') || '/';
 if(path !== '/' && path !== '/index.html') return <PageRoute path={path}/>;
 return <HomePage/>;
}
