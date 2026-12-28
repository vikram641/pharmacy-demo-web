import {useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {QRCodeSVG} from 'qrcode.react'
import hero from './img/hero.jpg'
import tab from './img/tab.jpg'
import cap from './img/cap.jpg'
import pharm from './img/pharm.jpg'
import heroArt from './img/pharmacist-illustration.svg'
import deliveryArt from './img/delivery-illustration.svg'
import consultArt from './img/consultation-illustration.svg'
import './app.css'

// Change store details here
const STORE={name:'Sharma Medical Store',area:'Gomti Nagar, Kanpur',phone:'+91 00000 00000',address:'Shop No. 14, Main Market, Gomti Nagar, Kanpur (sample)',hours:'9:00 AM – 9:30 PM'}
const TEL='#contact'
const MEDS=[
 {n:'Dolo 650 mg',p:'Strip of 15 Tablets',r:30.9,c:'Fever & Pain',img:tab},
 {n:'Pan-D Capsule',p:'Strip of 15 Capsules',r:199,c:'Stomach & Gas',rx:true,img:cap},
 {n:'Glycomet 500 mg',p:'Strip of 20 Tablets',r:42.5,c:'Sugar & BP',rx:true,img:tab},
 {n:'Telma 40 Tablet',p:'Strip of 15 Tablets',r:184,c:'Sugar & BP',rx:true,img:tab},
 {n:'Becosules Z',p:'Strip of 20 Capsules',r:54.6,c:'Vitamins',img:cap},
 {n:'Crocin Advance',p:'Strip of 15 Tablets',r:28,c:'Fever & Pain',out:true,img:tab}]
const PAGES=[['home','Home'],['medicines','Medicines'],['services','Services'],['store','Store Info'],['compliance','Safety & Policies'],['track','Track Request']]
const rs=v=>'₹'+v.toFixed(2)

function Card({m,add,qty}){return <div className="card med">
 <img src={m.img} alt="" /><h3>{m.n}</h3><p>{m.p}</p>
 <div className="row"><b>{rs(m.r)}</b><span className={m.rx?'tag rx':'tag'}>{m.rx?'Rx required':'OTC'}</span></div>
 <span className={m.out?'bad':'ok'}>{m.out?'Out of stock':'In stock'}</span>
 {qty?<div className="qty inline"><button aria-label="Decrease" onClick={()=>add(m.n,-1)}>−</button><b>{qty} in cart</b><button aria-label="Increase" onClick={()=>add(m.n,1)}>+</button></div>:<button className="btn" disabled={m.out} onClick={()=>add(m.n,1)}>{m.out?'Currently unavailable':'Add to cart'}</button>}</div>}

function PageHero({title,description,art=heroArt,label='YOUR NEIGHBOURHOOD PHARMACY'}){return <section className="page-hero"><div><a className="crumb" href="#home">Home /</a><span className="eyebrow">{label}</span><h1>{title}</h1><p>{description}</p></div><img src={art} alt=""/></section>}
function Upload(){
 const [file,setFile]=useState('')
 const [step,setStep]=useState(0)
 return <><PageHero title="Manage your medicine catalogue" description="For store owners. Preview sample inventory rows without uploading or saving your file." label="STORE OWNER DEMO"/>
 <div className="card center">
  <input type="file" accept=".xlsx,.xls,.csv" onChange={e=>{setFile(e.target.files[0]?.name||'');setStep(0)}}/>
  <button className="btn" disabled={!file} onClick={()=>setStep(1)}>Preview</button></div>
 {step>0&&<div className="card scroll"><h3>Preview: {file}</h3><table><thead><tr><th>Medicine</th><th>Pack</th><th>MRP</th><th>Stock</th></tr></thead>
  <tbody>{MEDS.map(m=><tr key={m.n}><td>{m.n}</td><td>{m.p}</td><td>{rs(m.r)}</td><td>{m.out?'Out of stock':'In stock'}</td></tr>)}</tbody></table>
  <button className="btn" onClick={()=>setStep(2)}>Publish price list</button>
  {step===2&&<p className="ok" role="status">Demo complete: on a live website the price list would now be updated.</p>}</div>}</>}

function App(){
 const read=()=>location.hash.slice(1)||'home'
 const [page,setPage]=useState(read)
 const [cart,setCart]=useState({})
 const [q,setQ]=useState('')
 const [cat,setCat]=useState('All')
 const [method,setMethod]=useState('pickup')
 const [rx,setRx]=useState(false)
 const [consent,setConsent]=useState(false)
 const [request,setRequest]=useState(null)
 const [sort,setSort]=useState('default')
 const [account,setAccount]=useState(null)
 const [role,setRole]=useState('customer')
 useEffect(()=>{const f=()=>{setPage(read());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 const add=(n,d)=>setCart(c=>{const x={...c,[n]:(c[n]||0)+d};if(x[n]<1)delete x[n];return x})
 const items=MEDS.filter(m=>cart[m.n])
 const count=items.reduce((s,m)=>s+cart[m.n],0)
 const total=items.reduce((s,m)=>s+cart[m.n]*m.r,0)
 const list=MEDS.filter(m=>(cat==='All'||m.c===cat)&&m.n.toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>sort==='low'?a.r-b.r:sort==='high'?b.r-a.r:0)
 const needsRx=items.some(m=>m.rx)
 return <>
 <div className="demo">Demo website: store, licence, prices and phone number are samples.</div>
 <header><a className="logo" href="#home"><b>{STORE.name}</b><small>{STORE.area}</small></a>
  <nav>{PAGES.map(([id,t])=><a key={id} href={'#'+id} className={page===id?'on':''}>{t}</a>)}</nav>
  <a className="account-link" href={account?'#account':'#login'}>{account?'My account':'Login'}</a><a href="#cart" className="cartlink">Cart <i>{count}</i></a><a className="btn" href={TEL}>Call</a></header>
 <main className={page==='home'?'home-page':'inner-page'}>
 {page==='home'&&<div className="home">
 <section className="card homehero"><div className="hero-main"><div><span className="eyebrow">✦ YOUR NEIGHBOURHOOD PHARMACY</span><h1>Healthcare, closer to home.</h1><p>Find your everyday medicines, explore pharmacy services and prepare a request for pharmacist review.</p><div className="actions"><a className="btn" href="#medicines">Browse medicines →</a><a className="btn ghost" href="#contact">Contact pharmacy</a></div></div><img src={heroArt} alt="Illustrated pharmacist at a pharmacy counter"/></div><div className="hero-benefits">{[['↗','Local delivery','Subject to eligibility'],['✓','Medicine safety','Prescription-first process'],['⌂','Store pickup','Collect after confirmation'],['✚','Pharmacist support','Verification required']].map(([i,t,d])=><div key={t}>{t==='Local delivery'?<img className="benefit-art" src={deliveryArt} alt=""/>:t==='Pharmacist support'?<img className="benefit-art" src={consultArt} alt=""/>:<span className="mini-icon">{i}</span>}<div><b>{t}</b><small>{d}</small></div></div>)}</div></section>
 <section className="card consult"><div className="category-nav">{['Fever & Pain','Sugar & BP','Stomach & Gas','Vitamins'].map(x=><button key={x} onClick={()=>{setCat(x);setQ('');location.hash='medicines'}}>{x} <span>⌄</span></button>)}<a href="#store">Store & Licence →</a></div><div className="consult-body"><div><h2>Get guidance from your pharmacist</h2><p>Have a question about a prescription or medicine availability? Speak with your registered pharmacist before ordering.</p><a className="btn" href="#contact">Contact pharmacist →</a></div><div className="pharmacist"><img src={consultArt} alt="Illustrated pharmacist consultation"/><div><b>Pharmacist support</b><small>Registration pending verification</small><a href="#store">View store details →</a></div></div></div></section>
 <section><div className="section-heading"><h2>Popular medicines</h2><a href="#medicines" onClick={()=>{setCat('All');setQ('')}}>View all →</a></div><div className="popular">{MEDS.slice(0,5).map(m=><Card key={m.n} m={m} add={add} qty={cart[m.n]}/>)}</div><p className="sample-caption">Illustrative catalogue and prices. Prescription products require pharmacist approval.</p></section>
 <section><div className="section-heading"><h2>What are you looking for?</h2></div><div className="quick-grid">{[['✚','Medicines','Browse the catalogue and sample prices.','medicines'],['↗','Our services','Explore pickup, delivery and pharmacist support.','services'],['▣','Store & licence','View pharmacy information and verification status.','store']].map(([i,t,d,p])=><a className="card quick" href={'#'+p} key={p}><div><span className="mini-icon">{i}</span><b>{t}</b><span className="arrow">→</span></div><p>{d}</p></a>)}</div></section>
 <section className="card order-steps"><h3>Ordering made simple</h3><div>{[['01','Choose medicines'],['02','Request pharmacist review'],['03','Confirm eligible fulfilment']].map(([n,t])=><div key={n}><span className="mini-icon">{n}</span><b>{t}</b></div>)}</div></section>
 <div className="home-policy"><a href="#compliance">Safety & policies →</a><span>Demo only · No real orders or payments</span></div>
 </div>}
 {page==='medicines'&&<><PageHero title="Find your everyday medicines" description="Browse the illustrative catalogue, compare sample prices and check prescription requirements."/><input type="search" placeholder="Search medicines" value={q} onChange={e=>setQ(e.target.value)}/>
  <label>Sort products <select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label><div className="chips">{['All','Fever & Pain','Sugar & BP','Stomach & Gas','Vitamins'].map(c=><button key={c} className={cat===c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
  <div className="grid">{list.map(m=><Card key={m.n} m={m} add={add} qty={cart[m.n]}/>)}</div>{!list.length&&<p>No medicine found. Call us to ask.</p>}</>}
 {page==='cart'&&<><PageHero title="Your shopping cart" description="Review your selected medicines before preparing a demo request." art={deliveryArt}/>{!items.length?<div className="card center"><img className="round" src={hero} alt=""/><p>Your cart is empty.</p><a className="btn" href="#medicines">View medicines</a></div>:<div className="split">
  <div>{items.map(m=><div className="card row" key={m.n}><div><b>{m.n}</b><p>{m.p}</p></div><div className="qty"><button aria-label="Decrease" onClick={()=>add(m.n,-1)}>−</button>{cart[m.n]}<button aria-label="Increase" onClick={()=>add(m.n,1)}>+</button></div><b>{rs(cart[m.n]*m.r)}</b></div>)}</div>
  <div className="card"><h3>Order summary</h3><div className="row"><span>{count} items</span><b>{rs(total)}</b></div><p className="note">A doctor's prescription is required for Rx medicines.</p><a className="btn full" href="#checkout">Continue to demo checkout</a><p>No real orders or payments.</p></div></div>}</>}
 {page==='services'&&<><PageHero title="Care beyond the counter" description="Explore local pickup, eligible delivery and pharmacist support." art={consultArt}/><div className="grid">{[['Home Delivery','Confirm area, time and delivery charge over the phone.'],['Prescription Medicines','Get Rx medicines by showing your prescription.'],['Talk to Pharmacist','Ask how to take your medicine over the phone.']].map(([t,d])=><div className="card" key={t}><h3>{t}</h3><p>{d}</p><a className="btn ghost" href={TEL}>Call now</a></div>)}</div></>}
 {page==='store'&&<><PageHero title="Meet your neighbourhood pharmacy" description="Store information, pharmacist registration and licensing verification status."/><div className="split">
  <dl className="card">{[['Drug licence number','Not verified — demo only'],['Licensee','R. K. Sharma (sample)'],['Address',STORE.address],['Phone',STORE.phone],['Last stock update','28 Dec 2026']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  <div className="card center"><img className="round" src={pharm} alt="Sample pharmacist"/><h3>Rajesh Kumar Sharma (sample)</h3><p>Registration details pending verification</p><div className="qr"><QRCodeSVG value={location.origin} size={130}/></div><p>Scan to open this website</p></div></div></>}
 {page==='checkout'&&<><PageHero title="Review your request" description="Choose a fulfilment preference and complete the simulated prescription workflow." art={consultArt}/><div className="split"><div className="card"><h3>Fulfilment preference</h3><div className="chips">{['pickup','delivery'].map(x=><button key={x} className={method===x?'on':''} onClick={()=>setMethod(x)}>{x==='pickup'?'Store pickup':'Local delivery'}</button>)}</div>{method==='delivery'&&<p className="note">Delivery eligibility, district, fees and applicable restrictions must be confirmed by the licensed pharmacy.</p>}{needsRx&&<><h3>Prescription review</h3><p>Prescription items require a valid prescription and pharmacist review. Do not upload real medical documents to this demo.</p><button className="btn ghost" onClick={()=>setRx(!rx)}>{rx?'Sample prescription attached — remove':'Attach sample prescription'}</button></>}<label className="check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>I understand this is a simulation, not a purchase or medical service.</label><button className="btn" disabled={!count||!consent||(needsRx&&!rx)} onClick={()=>{setRequest({id:'DEMO-'+Date.now().toString().slice(-6),count,total,method,needsRx});location.hash='track'}}>Submit demo request</button></div><div className="card"><h3>Estimated subtotal</h3><h2>{rs(total)}</h2><p>{count} items · Delivery fees not included</p></div></div></>}
 {page==='track'&&<><PageHero title="Track your request" description="Follow your simulated request through the review process." art={deliveryArt}/><div className="card">{request?<><h3>{request.id}</h3><p>{request.count} items · {rs(request.total)} · {request.method}</p><ol className="timeline"><li>Demo request created</li><li>{request.needsRx?'Prescription review pending':'Availability review pending'}</li><li>Fulfilment not authorised</li></ol><p className="note">Simulation only. Nothing has been sent to a pharmacy.</p><button className="btn ghost" onClick={()=>{setRequest(null);setRx(false);setConsent(false)}}>Clear request</button></>:<p>No demo request in this session.</p>}</div></>}
 {page==='contact'&&<><PageHero title="How can we help?" description="Explore pharmacy support and grievance contact information." art={consultArt}/><div className="card"><h3>Speak to your pharmacy</h3><p>Phone, WhatsApp, email and grievance officer details will be enabled after verification. No messages are sent in this demo.</p><a className="btn ghost" href="#store">View store information</a></div></>}
 {page==='compliance'&&<><PageHero title="Safety & policies" description="A compliance-oriented demonstration. This website is not a licensed online pharmacy." art={consultArt} label="RESPONSIBLE PHARMACY DEMO"/><div className="policy">{[
 ['Licensing & pharmacist','Retail drug licence, licensed premises, pharmacist registration and responsible contact must be verified before launch.'],
 ['Prescription medicines','Schedule H, H1 and X medicines require a valid prescription. A registered pharmacist must supervise dispensing. Upload alone is not approval.'],
 ['Restricted products & delivery','Controlled drugs and other restricted items are excluded from this demo. Local delivery is subject to applicable law, licensing and eligibility checks.'],
 ['Pricing & invoices','All catalogue prices and stock are illustrative. Actual MRP, final charges, manufacturer, pack and applicable taxes must be verified. A valid invoice and required records must be maintained by the seller.'],
 ['Privacy policy','This demo does not transmit or store prescriptions, patient details or payment information. Request state is held in browser memory and cleared on reload. Do not enter personal medical information.'],
 ['Returns & cancellations','No real orders are accepted. A live pharmacy must publish its cancellation and refund terms, including remedies for defective, wrong or damaged products, subject to applicable law.'],
 ['Grievance redressal','Verified grievance officer name, email, telephone and complaint process must be configured before launch.'],
 ['Terms of use','Educational demonstration only. No diagnosis, medical advice, sale, payment or dispensing takes place. Consult a qualified healthcare professional.']
 ].map(([t,d])=><details className="card" key={t}><summary>{t}</summary><p>{d}</p></details>)}</div><p><a href="https://cdsco.gov.in/" target="_blank" rel="noreferrer">Official CDSCO resources ↗</a></p></>}
 {page==='login'&&<><PageHero title="Welcome to your pharmacy" description="Explore customer or store-owner access in this interactive demo." art={consultArt}/><div className="card login-card"><h2>Sign in</h2><p>Choose a demo account. No real credentials are required or collected.</p><div className="chips">{['customer','admin'].map(x=><button key={x} className={role===x?'on':''} onClick={()=>setRole(x)}>{x==='customer'?'Customer':'Store owner'}</button>)}</div><label>Demo account<input readOnly value={role==='admin'?'owner@example.invalid':'customer@example.invalid'}/></label><button className="btn full" onClick={()=>{setAccount(role);location.hash=role==='admin'?'admin':'account'}}>Continue as {role==='admin'?'store owner':'customer'}</button><p className="note">Simulated login only. Production authentication and server-side access control are not connected.</p></div></>}
 {page==='account'&&<><PageHero title="My account" description="Manage your demo session and requests." art={consultArt}/><div className="card">{account?<><h3>{account==='admin'?'Store owner':'Customer'} demo account</h3><div className="actions"><a className="btn" href={account==='admin'?'#admin':'#track'}>{account==='admin'?'Admin dashboard':'My requests'}</a><button className="btn ghost" onClick={()=>{setAccount(null);location.hash='home'}}>Sign out</button></div></>:<a className="btn" href="#login">Sign in</a>}</div></>}
 {page==='admin'&&(account==='admin'?<><PageHero title="Store owner dashboard" description="Manage sample inventory and explore store administration." label="ADMIN DEMO"/><div className="grid">{[['Catalogue items',MEDS.length],['Available items',MEDS.filter(m=>!m.out).length],['Demo requests',request?1:0]].map(([t,v])=><div className="card" key={t}><p>{t}</p><h2>{v}</h2></div>)}</div><div className="card"><h3>Inventory management</h3><p>Preview a sample medicine price list.</p><a className="btn" href="#upload">Upload Excel</a></div><button className="btn ghost" onClick={()=>{setAccount(null);location.hash='home'}}>Sign out</button></>:<div className="card"><h2>Store owner access required</h2><a className="btn" href="#login" onClick={()=>setRole('admin')}>Sign in as store owner</a></div>)}
 {page==='upload'&&(account==='admin'?<><a href="#admin" className="crumb">← Admin dashboard</a><Upload/></>:<div className="card"><h2>Store owner access required</h2><a className="btn" href="#login" onClick={()=>setRole('admin')}>Sign in as store owner</a></div>)}
 </main>
 <footer className="site-footer"><div><b>{STORE.name}</b><p>{STORE.address}<br/>{STORE.hours}</p><small>Demonstration website only.</small></div><div><h3>Explore</h3><a href="#medicines">Medicines</a><a href="#services">Our services</a><a href="#store">Store information</a></div><div><h3>Support</h3><a href="#contact">Contact & grievance</a><a href="#track">Track request</a><a href="#cart">Your cart</a></div><div><h3>Safety & policies</h3><a href="#compliance">Privacy, terms & refunds</a><p>Prescription review and licence verification are required before real fulfilment.</p></div></footer>
 <div className="bar"><a className="btn ghost" href="#cart">Cart ({count})</a><a className="btn" href={TEL}>Call now</a></div>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
