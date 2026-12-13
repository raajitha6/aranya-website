import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import './page-route.css';

export const PAGE_PATHS = [
  ['/','Home'], ['/our-farm','Our Farm'], ['/our-process','Our Process'],
  ['/products','Products'], ['/delivery-areas','Hyderabad Delivery'],
  ['/our-story','Our Story'],
];

const pages = {
 '/products': {
  title:'Aranya Milk | A Little Goodness for Every Day',
  description:'Meet Aranya milk: an everyday pour for breakfast, favourite recipes and the moments gathered around the table.',
  eyebrow:'ARANYA MILK', h1:'The milk your everyday makes room for.',
  intro:'A familiar glass, a favourite recipe, a quiet moment at the table. Aranya milk belongs in the small rituals that bring a day together.',
  image:'/images/pages/products/Milk Pouch and Splashing Glass.webp',
  alt:'A milk pouch and glass of milk with a soft splash.',
  imageNote:'A simple pour for the moments around your table.',
  detailEyebrow:'A GOOD EVERYDAY', detailHeading:'A familiar favourite, in your own way.',
  sections:[['For the everyday table','Pour a glass with breakfast, bring milk into a recipe you love or share it over an unhurried moment at home.'],['A little room for ritual','Some things become part of the day without asking for attention. A glass of milk is one of them.']],
  cta:'Explore delivery', heroHref:'/delivery-areas#availability',
  closingTitle:'Make room for a good everyday pour.', closingCta:'Ask about delivery', closingHref:'/delivery-areas#availability',
 },
 '/our-farm': {
  title:'Our Farm | The Beginning of Aranya Milk',
  description:'Explore the connection between land, animals, people and the milk that becomes part of everyday life with Aranya.',
  eyebrow:'OUR FARM', h1:'Every glass begins somewhere.',
  intro:'Before milk reaches the table, it connects a wider world of land, animals and people. Aranya celebrates the care that belongs at every beginning.',
  image:'/images/pages/our-farm/Golden Sunrise Pasture with Grazing Cows (1).webp',
  alt:'Cows grazing in an open pasture in the early morning light.',
  imageNote:'A quiet landscape, and the start of a familiar journey.',
  detailEyebrow:'WHERE IT BEGINS', detailHeading:'A connection worth caring for.',
  sections:[['The world behind the glass','Milk begins beyond the kitchen: in the relationship between land, animals and the people whose work brings it to everyday life.'],['Care in the little things','We believe everyday goodness starts with respect for the people and places connected to what we share.']],
  cta:'Explore the journey', heroHref:'/our-process',
  closingTitle:'A good beginning becomes part of the everyday.', closingCta:'Explore our process', closingHref:'/our-process',
 },
 '/our-process': {
  title:'Our Process | The Aranya Milk Journey',
  description:'Follow the everyday journey of milk from its beginning to the homes and moments it becomes part of.',
  eyebrow:'FROM SOURCE TO TABLE', h1:'A journey that finds its way home.',
  intro:'Milk makes a simple journey from its beginning to the homes and routines it becomes part of. We think of every glass in the context of the people and moments around it.',
  image:'/images/pages/our-process/Industrial Milk Pouch Packaging Line (1).webp',
  alt:'Milk pouches moving along a production line.',
  imageNote:'A moment along milk’s wider journey to the table.',
  detailEyebrow:'THE MILK JOURNEY', detailHeading:'A simple part of a bigger story.',
  sections:[['A journey shared','From its source to the table, milk connects many hands and everyday moments along the way.'],['Made for the moments that follow','The journey finds meaning in what comes next: breakfast together, a recipe passed around or a familiar glass at home.']],
  cta:'Meet Aranya milk', heroHref:'/products',
  closingTitle:'From the everyday pour to the moments around it.', closingCta:'Meet Aranya milk', closingHref:'/products',
 },
 '/delivery-areas': {
  title:'Hyderabad Milk Delivery | Aranya',
  description:'Explore Aranya milk delivery in Hyderabad and share your neighbourhood to begin a local availability enquiry.',
  eyebrow:'ARANYA IN HYDERABAD', h1:'Milk, a little closer to home.',
  intro:'Aranya is made for the everyday moments around Hyderabad homes. Share your neighbourhood to begin an enquiry about local delivery.',
  image:'/images/pages/hyd-delivery/Morning Milk Delivery at the Doorstep (1).webp',
  alt:'A milk delivery bag resting at a home’s doorstep in the morning.',
  imageNote:'A little goodness, ready to be part of the day.',
  detailEyebrow:'DELIVERY ENQUIRY', detailHeading:'Let’s bring the everyday a little closer.',
  cta:'Check your area', heroHref:'#availability',
  closingTitle:'Bring Aranya into your everyday.', closingCta:'Discover Aranya milk', closingHref:'/products',
  checker:true,
  sections:[['Your neighbourhood, your routine','Every home has its own rhythm. Start with your area and explore how Aranya milk could fit into your everyday.']],
 },
 '/our-story': {
  title:'Our Story | Aranya Milk for Everyday Moments',
  description:'Discover the simple idea behind Aranya: milk for the rituals, recipes and moments that make a home feel like home.',
  eyebrow:'OUR STORY', h1:'A little goodness, made for every day.',
  intro:'A glass poured before the day begins. A favourite recipe made together. A quiet pause at the table. Aranya is about making room for the small rituals that make home feel like home.',
  image:'/images/pages/our-story/Collaborative Dairy Plant Inspection.webp',
  alt:'People looking over equipment inside a dairy workspace.',
  imageNote:'Good things are part of the moments we share.',
  detailEyebrow:'THE ARANYA IDEA', detailHeading:'An everyday kind of goodness.',
  sections:[['For the moments that make a home','Milk has a familiar place in daily life: at breakfast, in the kitchen and around the table. Aranya is here for the moments that gather around it.'],['Simple, warm and close to everyday','We believe the things we return to most should feel considered, welcoming and easy to make your own.']],
  cta:'Explore Aranya milk', heroHref:'/products',
  closingTitle:'The everyday begins at your table.', closingCta:'Meet Aranya milk', closingHref:'/products',
 },
};

function Header(){const [open,setOpen]=useState(false);return <header className="page-header"><a href="/" aria-label="Aranya home"><img src={BRAND.logoSrc} alt={BRAND.logoAlt}/></a><button aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'page-nav is-open':'page-nav'}>{PAGE_PATHS.map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav></header>}
function Footer(){return <footer className="page-footer"><a href="/"><img src={BRAND.logoSrc} alt={BRAND.logoAlt}/></a><p>{BRAND.tagline}</p><nav>{PAGE_PATHS.slice(1).map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav><small>© {new Date().getFullYear()} Aranya</small></footer>}

export default function PageRoute({path}){
 const page=pages[path];
 const [area,setArea]=useState(''); const [checked,setChecked]=useState(false);
 useEffect(()=>{
  window.scrollTo({top:0,behavior:'auto'});
  document.title=page.title;
  const description=document.querySelector('meta[name="description"]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'description'}));
  description.content=page.description;
  let canonical=document.querySelector('link[rel="canonical"]'); if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}
  canonical.href=window.location.origin+path;
  let structured=document.getElementById('page-structured-data'); if(!structured){structured=document.createElement('script');structured.id='page-structured-data';structured.type='application/ld+json';document.head.appendChild(structured)}
  structured.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:page.title,description:page.description,url:canonical.href,publisher:{'@type':'Organization',name:BRAND.name,logo:window.location.origin+BRAND.logoSrc}});
  return()=>{document.title="Aranya — Nature's goodness in every drop.";description.content='Discover Aranya dairy and milk products.';canonical.remove();structured.remove()};
 },[path,page]);
 return <div className="route-shell" data-route={path.slice(1)}><Header/><main><nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>{page.eyebrow}</span></nav>
  <section className="route-hero"><div className="route-hero-copy"><p className="route-eyebrow">{page.eyebrow}</p><h1>{page.h1}</h1><p>{page.intro}</p><div className="route-actions"><a className="route-button" href={page.heroHref}>{page.cta}<ArrowRight size={17}/></a></div></div><figure className="route-hero-image"><img src={page.image} alt={page.alt} loading="eager" decoding="async" fetchPriority="high"/><figcaption>{page.imageNote}</figcaption></figure></section>
  {page.checker&&<section className="availability" id="availability"><div><p className="route-eyebrow">DELIVERY ENQUIRY</p><h2>Is Aranya nearby?</h2><p>Enter your neighbourhood or PIN code to begin an enquiry about local delivery.</p></div><form onSubmit={e=>{e.preventDefault();setChecked(true)}}><label htmlFor="area-query">Neighbourhood or PIN code</label><div className="availability-controls"><input id="area-query" value={area} onChange={e=>{setArea(e.target.value);setChecked(false)}} placeholder="Enter your neighbourhood"/><button disabled={!area.trim()}>Continue</button></div>{checked&&<p role="status">Thanks for your interest in Aranya in {area.trim()}.</p>}</form></section>}
  <section className="route-details"><div className="route-detail-heading"><p className="route-eyebrow">{page.detailEyebrow}</p><h2>{page.detailHeading}</h2></div><div className="route-detail-list">{page.sections.map(([heading,body])=><article key={heading}><h3>{heading}</h3><p>{body}</p></article>)}</div></section>
  <section className="route-cta" id="page-next-step"><p className="route-eyebrow">A LITTLE MORE ARANYA</p><h2>{page.closingTitle}</h2><a className="route-button" href={page.closingHref}>{page.closingCta} <ArrowRight size={17}/></a></section>
 </main><Footer/></div>;
}
