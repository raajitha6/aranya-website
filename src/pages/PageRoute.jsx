import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import './page-route.css';

const paths = [
  ['/','Home'], ['/our-story','About'], ['/products','Products'],
  ['/our-farm','Our Farm'], ['/our-process','Our Process'],
  ['/quality','Quality'], ['/delivery-areas','Delivery Areas'],
  ['/partner-with-us','Partner With Us'], ['/contact','Contact'],
];

const pages = {
 '/products': {
  title:'Aranya Milk | Product Details & Availability',
  description:'Explore Aranya milk and ask about available product information and ordering availability in your area.',
  eyebrow:'THE ARANYA RANGE', h1:'Milk for everyday homes.',
  intro:'Discover Aranya milk and contact the team for current product information and availability.',
  image:'/images/pages/products/Milk Pouch and Splashing Glass.webp',
  alt:'Illustrative milk pouch and glass composition; final Aranya pack artwork is pending confirmation.',
  imageNote:'Illustrative image. Final product packaging and specifications will be added when approved.',
  sections:[['Product information','Product composition, pack sizes, ingredients and other specifications are not published until verified against approved product documentation.'],['Availability and ordering','Ask the Aranya team about current product availability and ordering options for your area.']],
  cta:'Enquire about Aranya milk',
 },
 '/our-farm': {
  title:'Our Farm | About Aranya Dairy',
  description:'Learn about the people, places and practices behind Aranya. Farm, sourcing and ownership details are shared only when confirmed.',
  eyebrow:'OUR FARM', h1:'The people and places behind Aranya.',
  intro:'We’ll introduce the farms and people connected with Aranya here, with verified details about sourcing and ownership.',
  image:'/images/pages/our-farm/Golden Sunrise Pasture with Grazing Cows (1).webp',
  alt:'Illustrative pasture with grazing cows; it does not identify an Aranya-owned or supplying farm.',
  imageNote:'Illustrative pasture image; no farm ownership or supplier relationship is implied.',
  sections:[['A closer look at the source','Farm locations, supplier relationships and sourcing practices will be added after they are confirmed by the Aranya team.']],
  cta:'Ask about Aranya',
 },
 '/our-process': {
  title:'Our Process | Aranya Milk Journey',
  description:'Explore the documented journey behind Aranya milk. Process stages will be published after operational confirmation.',
  eyebrow:'FROM FARM TO PACKET', h1:'A closer look at the journey behind your milk.',
  intro:'The stages below are a place for Aranya’s confirmed process story. The actual sequence and handling details are awaiting operations review.',
  image:'/images/pages/our-process/Industrial Milk Pouch Packaging Line (1).webp',
  alt:'Illustrative milk pouch packaging line; this image does not document Aranya’s facility or process.',
  imageNote:'Illustrative process image, not a verified Aranya facility or production record.',
  sections:[['Process details pending confirmation','Collection, reception, processing, filling, sealing, inspection and dispatch details will be described only after Aranya confirms which stages apply and their order.']],
  cta:'Ask about our process',
 },
 '/quality': {
  title:'Quality Information | Aranya Dairy',
  description:'Review quality information and documents Aranya has approved for publication. No certificates or test reports are assumed.',
  eyebrow:'CARE AT EVERY STAGE', h1:'Quality information, clearly presented.',
  intro:'Explore the quality information and documents Aranya is able to share. No certificates, test reports or quality claims are published here without approved source documents.',
  image:'/images/pages/quality/Milk Quality Testing in Modern Laboratory (1).webp',
  alt:'Illustrative dairy laboratory scene; no Aranya testing or certification is represented.',
  imageNote:'Illustrative image only. No laboratory tests, certifications or results are implied.',
  sections:[['Available documents','No approved quality documents have been provided for publication yet. This section can list document titles, issuers, dates and validity once approved files are available.'],['Process checks','Names, frequency and explanations of checks require confirmation from the responsible Aranya team.']],
  cta:'Ask about quality information',
 },
 '/delivery-areas': {
  title:'Hyderabad Milk Delivery Areas | Check Availability | Aranya',
  description:'Ask Aranya whether milk delivery is currently available in your Hyderabad neighbourhood. Coverage is confirmed by the team.',
  eyebrow:'ARANYA IN HYDERABAD', h1:'Find out whether Aranya reaches your neighbourhood.',
  intro:'Enter your locality or PIN code. The current verified service-area list has not been supplied, so availability must be confirmed with the Aranya team.',
  image:'/images/pages/hyd-delivery/Morning Milk Delivery at the Doorstep (1).webp',
  alt:'Illustrative milk delivery at a doorstep; availability and delivery timing are not implied.',
  imageNote:'Illustrative delivery image. Service areas and delivery windows require operations confirmation.',
  cta:'Ask about delivery availability',
  checker:true,
  sections:[['Coverage information','Localities and PIN codes will be listed here only after operations confirms current service coverage. Delivery windows and order cutoffs will appear only when verified.']],
 },
 '/our-story': {
  title:'Our Story | About Aranya Dairy',
  description:'Discover Aranya’s story, people and purpose. Company history and facility details will be added when confirmed.',
  eyebrow:'OUR STORY', h1:'Rooted in care. Made for everyday.',
  intro:'Aranya brings a considered dairy experience to everyday homes. Discover the people and practices behind the brand as the story is confirmed.',
  image:'/images/pages/our-story/Collaborative Dairy Plant Inspection.webp',
  alt:'Illustrative collaborative dairy facility scene; no Aranya team or facility is identified.',
  imageNote:'Illustrative image. Company history, people and facility details await confirmation.',
  sections:[['How Aranya began','Founding history, team details and the purpose behind the brand will be added when approved by the company.'],['What we do','Milk is the current product focus. Any additional offerings will be listed only after launch is confirmed.']],
  cta:'Explore products',
 },
 '/contact': {
  title:'Contact Aranya | Milk Enquiries & Availability',
  description:'Contact Aranya with questions about milk, availability or partnerships. Official contact details will be published when verified.',
  eyebrow:'CONTACT', h1:'Talk to the Aranya team.',
  intro:'Official phone, email and WhatsApp details will be added here when confirmed. For now, explore milk information or ask about delivery availability.',
  image:null, alt:'',
  sections:[['Official contact details','A verified WhatsApp number, phone number, monitored email, business address and support hours have not been provided for publication.']],
  cta:'View products',
 },
 '/partner-with-us': {
  title:'Partner With Aranya | Retail & Distribution Enquiries',
  description:'Retailers, distributors and institutional buyers can start a partnership conversation with Aranya.',
  eyebrow:'GROW WITH ARANYA', h1:'Let’s bring Aranya to more homes.',
  intro:'Are you a retailer, distributor or institutional buyer interested in Aranya? Share a little about your business and the team can discuss next steps.',
  image:'/images/pages/our-story/Collaborative Dairy Plant Inspection.webp',
  alt:'Illustrative dairy collaboration scene; partner relationships are not represented.',
  imageNote:'Illustrative image. It does not represent an existing Aranya partnership.',
  sections:[['Who can enquire','Retailers, distributors and institutional buyers may start a conversation. Partner types and commercial terms require confirmation.'],['What to share','When contacting Aranya, include your business name, contact person, area, partner type and preferred contact method. Do not submit sensitive information.']],
  cta:'Start a partnership conversation',
 },
};

function Header(){const [open,setOpen]=useState(false);return <header className="page-header"><a href="/" aria-label="Aranya home"><img src={BRAND.logoSrc} alt={BRAND.logoAlt}/></a><button aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'page-nav is-open':'page-nav'}>{paths.map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav></header>}
function Footer(){return <footer className="page-footer"><a href="/"><img src={BRAND.logoSrc} alt={BRAND.logoAlt}/></a><p>{BRAND.tagline}</p><nav>{paths.slice(1).map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav><small>© {new Date().getFullYear()} Aranya</small></footer>}

export default function PageRoute({path}){
 const page=pages[path] || pages['/our-story'];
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
 const waHref=null;
 const contactHref='/contact';
 const heroHref=path==='/our-story'||path==='/contact'?'/products':contactHref;
 const closingHref=path==='/contact'?'/products':contactHref;
 const closingTitle=path==='/contact'?'Contact details will be published once they are confirmed.':'Talk to our team about milk, availability or partnerships.';
 const closingCta=path==='/contact'?'Explore Aranya milk':'Contact Aranya';
 return <div className="route-shell" data-route={path.slice(1)}><Header/><main><nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>{path==='/'?'Home':page.eyebrow}</span></nav>
  <section className={`route-hero${page.image?'':' route-hero-no-image'}`}><div className="route-hero-copy"><p className="route-eyebrow">{page.eyebrow}</p><h1>{page.h1}</h1><p>{page.intro}</p><div className="route-actions"><a className="route-button" href={heroHref}>{page.cta}<ArrowRight size={17}/></a>{waHref&&<a className="route-secondary" href={waHref}>Enquire on WhatsApp <ArrowUpRight size={15}/></a>}</div></div>{page.image&&<figure className="route-hero-image"><img src={page.image} alt={page.alt} loading="eager" decoding="async" fetchPriority="high"/><figcaption>{page.imageNote}</figcaption></figure>}</section>
  {page.checker&&<section className="availability"><div><p className="route-eyebrow">LOCAL AVAILABILITY</p><h2>Check your area</h2><p>Enter your locality or PIN code. Results will be shown only when verified coverage data is available.</p></div><form onSubmit={e=>{e.preventDefault();setChecked(true)}}><label htmlFor="area-query">Locality or PIN code</label><div className="availability-controls"><input id="area-query" value={area} onChange={e=>{setArea(e.target.value);setChecked(false)}} placeholder="Enter locality or PIN code"/><button disabled={!area.trim()}>Check availability</button></div>{checked&&<p role="status">We don’t have a verified service-area list to check yet. Please contact Aranya to confirm availability.</p>}</form></section>}
  <section className="route-details"><div className="route-detail-heading"><p className="route-eyebrow">ARANYA · {page.eyebrow}</p><h2>Learn more</h2></div><div className="route-detail-list">{page.sections.map(([heading,body])=><article key={heading}><h3>{heading}</h3><p>{body}</p></article>)}</div></section>
  <section className="route-cta" id="contact-options"><p className="route-eyebrow">{path==='/contact'?'CONTACT INFORMATION':'QUESTIONS ABOUT ARANYA?'}</p><h2>{closingTitle}</h2><a className="route-button" href={closingHref}>{closingCta} <ArrowRight size={17}/></a></section>
 </main><Footer/></div>;
}
