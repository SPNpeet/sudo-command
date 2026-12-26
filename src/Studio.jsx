import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { DATA, L10N, PACKS, CATS } from './i18n'
import { STUDIO } from './studio-copy'
import { UX } from './ux-copy'
import ReelShowcase from './ReelShowcase'
import ClientShowcase from './ClientShowcase'
import AdsProof from './AdsProof'
import SolutionLab from './SolutionLab'
import SystemHero from './SystemHero'
import EditorialHero from './EditorialHero'
import { curtainAdsPreview } from './curtain-ads'
import ManagedDelivery from './ManagedDelivery'
import ProjectPreview from './ProjectPreview'
import { useLang, useTheme } from './hooks'
import { SEARCH_PAGES } from './search-pages'
import { DIRECTORY, servicePage } from './service-directory'
import { PORTFOLIO_GROUPS, SERVICE_GROUPS, portfolioPage } from './portfolio-groups'
import { REELS, ASTRO_REELS } from './reels'
import Icon from './Icon'
import CommandPalette from './CommandPalette'
import { SERVICE_ART, SERVICE_ART_KEYS, artworkSrc } from './service-artwork'
const BASE = '/sudo-command/'
const CONTACT = { line: 'https://line.me/ti/p/~nongpeetza', messenger: 'https://m.me/61590190966678', email: 'supanut6420@gmail.com', phone: '+66611699332' }
const NAV_IDS = ['work', 'services', 'process', 'faq', 'contact']
const TYPE = ['web', 'app', 'app', 'web', 'web', 'app', 'web', 'app', 'app', 'app', 'app']

function Mark({ className = '' }) {
  return <img className={`s-mark ${className}`} src={`${BASE}favicon.svg?v=original`} width="100" height="100" alt="" aria-hidden="true"/>
}
function Arrow() { return <Icon name="arrow" /> }
function External({ href, children, className = '', icon = 'chat' }) { return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name={icon}/></a> }
function Heading({ eyebrow, title, note }) { return <header className="s-section-head"><p className="s-kicker">{eyebrow}</p><h2>{title}</h2>{note && <p className="s-section-note">{note}</p>}</header> }

function ServiceArtwork({ index, kind, lang, className = '' }) {
  const key = kind || ['website','automation','ai'][index]
  const image = SERVICE_ART[key]
  return <figure className={'s-artwork s-photo-art ' + className}><div className="s-artwork-frame"><img src={artworkSrc(key)} srcSet={`${artworkSrc(key,400)} 400w, ${artworkSrc(key)} 800w`} sizes={className ? "(max-width: 760px) calc(100vw - 32px), (max-width: 1400px) 550px, 640px" : "(max-width: 760px) calc(100vw - 80px), 400px"} width="800" height="800" loading="lazy" decoding="async" alt={image[lang]}/></div></figure>
}

export default function Studio() {
  const [lang, setLang] = useLang()
  const [theme, setTheme] = useTheme()
  const [need, setNeed] = useState(0)
  const [query, setQuery] = useState('')
  const [palette, setPalette] = useState(false)
  const [business, setBusiness] = useState('')
  const [brief, setBrief] = useState('')
  const [service, setService] = useState(() => { const id = new URLSearchParams(window.location.search).get('service'); return [...DATA.th.services, ...PACKS.th].some(s => s.id === id) ? id : '' })
  const [copyStatus, setCopyStatus] = useState('')
  const [preview, setPreview] = useState(null)
  const [manualCopy, setManualCopy] = useState(false)
  const briefPreview = useRef(null)
  const [contactVisible, setContactVisible] = useState(false)
  const menu = useRef(null)
  const menuSummary = useRef(null)
  const T = STUDIO[lang], L = L10N[lang], D = DATA[lang], U = UX[lang]
  const images = L.gallery.items
  const previewItem = typeof preview === 'number' ? images[preview] : curtainAdsPreview(lang)
  const cases = images.map((item, index) => ({ ...item, number: index + 1, type: TYPE[index] || 'web', typeLabel: T.caseTypes[index] || T.filters[1] }))
  const suggestion = T.suggestions[need]
  const closePalette = useCallback(() => setPalette(false), [])
  const switchLanguage = () => {
    const next = lang === 'th' ? 'en' : 'th'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => flushSync(() => setLang(next)))
    } else setLang(next)
  }
  const closeMenu = () => { if (menu.current) menu.current.open = false }
  const go = (id) => {
    closeMenu()
    const element = document.getElementById(id)
    if (!element) return
    for (let node = element; node; node = node.parentElement) if (node.tagName === 'DETAILS') node.open = true
    if (window.location.hash !== '#'+id) window.history.pushState(null, '', '#'+id)
    element.focus({ preventScroll: true })
    element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  useEffect(() => {
    document.title = L.meta.title
    document.documentElement.lang = L.meta.lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', L.meta.description)
  }, [L])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!document.querySelector('.s-preview[open]')) { closeMenu(); setPalette(v => !v) } }
      if (e.key === 'Escape' && menu.current?.open) { menu.current.open = false; menuSummary.current?.focus() }
    }
    const onPointer = (e) => { if (menu.current?.open && !menu.current.contains(e.target)) menu.current.open = false }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    // Support existing shared section links after the React tree is mounted.
    let initialCancelled = false
    let initialFrame = 0
    let hashFrame = 0
    const cancelInitial = () => { initialCancelled = true }
    const followHash = (initial = false) => {
      let id
      try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
      if (!id) return
      // Old service links still land directly at the requested brief.
      if (initial && id === 'contact' && new URLSearchParams(window.location.search).has('service')) {
        id = 'project-brief'
        window.history.replaceState(null, '', '#project-brief')
      }
      const align = () => {
        const target = document.getElementById(id)
        for (let node = target; node; node = node.parentElement) if (node.tagName === 'DETAILS') node.open = true
        target?.scrollIntoView({ behavior: initial || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
      }
      if (!initial) {
        cancelInitial()
        cancelAnimationFrame(hashFrame)
        hashFrame = requestAnimationFrame(align)
        return
      }
      align()
      // Fonts and late layout may shift a cold deep link. Correct once the
      // page settles, unless the visitor has already started interacting.
      const settle = () => {
        if (initialCancelled || window.location.hash !== '#'+id) return
        cancelAnimationFrame(initialFrame)
        initialFrame = requestAnimationFrame(() => {
          if (!initialCancelled && window.location.hash === '#'+id) align()
        })
      }
      document.fonts?.ready.then(settle)
      if (document.readyState === 'complete') settle()
      else window.addEventListener('load', settle, { once: true })
    }
    const onHashChange = () => followHash(false)
    for (const type of ['pointerdown','wheel','touchstart','keydown']) window.addEventListener(type, cancelInitial, { passive: true, once: true })
    followHash(true)
    window.addEventListener('hashchange', onHashChange)
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0 }) : null
    const contact = document.getElementById('contact')
    if (contact) observer?.observe(contact)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); window.removeEventListener('hashchange', onHashChange); cancelInitial(); cancelAnimationFrame(initialFrame); cancelAnimationFrame(hashFrame); for (const type of ['pointerdown','wheel','touchstart','keydown']) window.removeEventListener(type, cancelInitial); observer?.disconnect() }
  }, [])
  const actions = [
    ...NAV_IDS.map((id, i) => ({ id, icon: id === 'contact' ? 'chat' : 'arrow', label: T.nav[i], keywords: [id, ...(L.paletteKeywords?.[id] || [])], run: () => go(id) })),
    ...D.services.map(s => ({ id: s.id, icon: s.icon, label: s.title, hint: s.short, run: () => go(s.id) })),
    { id: 'gallery', icon: 'web', label: T.filters[3], keywords: ['n8n', 'LINE', 'video', 'คลิป'], run: () => go('gallery') },
    { id: 'packs', icon: 'tag', label: T.budget, run: () => go('packs') },
    { id: 'portfolio', icon: 'web', label: T.portfolio, run: () => { window.location.href = BASE + (lang==='en'?'en/':'') + 'portfolio/' } },
    ...SEARCH_PAGES.map(p => ({ id: 'page-' + p.slug, icon: 'web', label: lang === 'th' ? p.label : p.en, hint: '↗', run: () => { window.location.href = servicePage(BASE,p.slug,lang) } })),
  ]
  const serviceTitle = [...D.services, ...PACKS[lang]].find(item => item.id === service)?.title || T.remaining
  const textBrief = `${T.business}: ${business}\n${T.need}: ${serviceTitle}\n\n${brief}`
  const emailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(T.formSubject)}&body=${encodeURIComponent(textBrief)}`
  const copyBrief = async () => {
    try { await navigator.clipboard.writeText(textBrief); setCopyStatus(U.copyNext) }
    catch { setCopyStatus(T.copyError); setManualCopy(true); window.setTimeout(() => { briefPreview.current?.focus(); briefPreview.current?.select() }, 0) }
  }
  const quote = (id) => { setService(id); setCopyStatus(''); go('project-brief'); window.setTimeout(()=>document.getElementById('brief-business')?.focus({preventScroll:true}),0) }
  const enquireProject = () => { const title = previewItem.title; setBrief(value => `${value}${value?'\n\n':''}${lang==='th'?'สนใจงานลักษณะเดียวกับ':'Interested in work similar to'}: ${title}`.slice(0,1800)); setPreview(null); setCopyStatus(U.projectAdded); window.setTimeout(()=>{go('project-brief');document.getElementById('brief-message')?.focus({preventScroll:true})},0) }
  const normalize = text => text.normalize('NFKD').replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '').toLocaleLowerCase().trim()
  const faqs = D.faqs.filter(f => normalize(`${f.q} ${f.a}`).includes(normalize(query)))

  return <div className="studio">
    <a className="s-skip" href="#main">{L.ui.skip}</a>
    <header className="s-topbar">
      <a className="s-brand" href="#top" aria-label="Sudo Command"><Mark/><span>sudo<span className="s-brand-dot">.</span><small>COMMAND</small></span></a>
      <nav className="s-desktop-nav" aria-label={L.ui.mainLabel}><a href="#services">{T.nav[1]}</a><a href={portfolioPage(BASE,lang)}>{T.nav[0]}</a><a href={portfolioPage(BASE,lang,'motion')}>{lang==='th'?'วิดีโอ':'Motion'}</a></nav>
      <div className="s-header-actions">
        <a className="s-button s-button-dark s-header-cta" href="#contact">{T.start}<Icon name="chat"/></a>
        <button className="s-icon-button" onClick={()=>setPalette(true)} aria-label={L.ui.searchTitle}><Icon name="search"/></button>
        <button className="s-language" onClick={switchLanguage} aria-label={lang === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}>{lang === 'th' ? 'EN' : 'ไทย'}</button>
        <details className="s-menu" ref={menu} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeMenu() }}>
          <summary ref={menuSummary}><span className="s-menu-lines" aria-hidden="true"/><span className="sr-only">{T.menu}</span></summary>
          <div className="s-menu-panel">
            <button className="s-menu-close" onClick={()=>{closeMenu();menuSummary.current?.focus()}}>{T.close}<Icon name="close"/></button>
            <nav aria-label={T.menu}>{[[T.nav[1],'#services','grid'],[T.nav[0],portfolioPage(BASE,lang),'layers'],[lang==='th'?'วิดีโอและงานอัตโนมัติ':'Motion & automation',portfolioPage(BASE,lang,'motion'),'play'],[T.nav[2],'#process','check'],[T.nav[3],'#faq','chat'],[T.nav[4],'#contact','phone']].map(([label,href,icon])=><a key={href} href={href} onClick={closeMenu}><span className="s-nav-icon"><Icon name={icon}/></span>{label}<Arrow/></a>)}</nav>

            <label className="s-theme-label">{T.theme}<select value={theme} onChange={e=>setTheme(e.target.value)}>{['system','light','dark'].map((v,i)=><option value={v} key={v}>{T.themes[i]}</option>)}</select></label>
          </div>
        </details>
      </div>
    </header>

    <main id="main" tabIndex={-1}>
      <section className="s-hero s-container s-hero-editorial" id="top" tabIndex={-1}>
        <div className="s-hero-heading"><p className="s-kicker"><span className="s-status-dot"/>{T.tagline}</p><h1>{T.hero1}<br/><span>{T.hero2}</span></h1><p className="s-hero-intro">{T.intro}</p><div className="s-hero-buttons"><a className="s-button s-button-green" href="#contact">{T.start}<Icon name="chat"/></a><a className="s-button s-button-quiet" href={portfolioPage(BASE,lang)}>{T.seeWork}<Icon name="layers"/></a></div><a className="s-hero-service-link" href="#services"><Icon name="grid"/>{lang==='th'?'เลือกบริการที่เหมาะกับธุรกิจ':'Find the right service'}<Icon name="chevron"/></a><p className="s-hero-note">{T.note}</p></div>
        <EditorialHero lang={lang}/>
      </section>

      <section className="s-container s-specialties s-service-directory" id="services" tabIndex={-1} aria-labelledby="specialties-title">
        <header className="s-specialties-head"><div><p className="s-kicker">SPECIALIST SOLUTIONS / 01–09</p><h2 id="specialties-title">{lang === 'th' ? 'เลือกจากโจทย์ธุรกิจของคุณ' : 'Find the right solution'}</h2></div><p>{lang === 'th' ? 'ทุกบริการมีหน้ารายละเอียดเฉพาะทาง พร้อมตัวอย่างขอบเขตงาน และวิธีเริ่มต้น' : 'Explore focused service pages, example deliverables and the first steps for your project.'}</p></header>
        <div className="s-service-bento">{SERVICE_GROUPS.map((group,i)=><article className={'s-service-group s-group-'+group.id} key={group.id}><div className="s-group-head"><span className="s-group-icon"><Icon name={group.icon}/></span><span className="s-kicker">0{i+1} / {['GROW','OPERATE','CONNECT','AI'][i]}</span></div><h3>{group[lang][0]}</h3><p>{group[lang][1]}</p><div className="s-group-links">{group.slugs.map(slug=>{const item=DIRECTORY.find(x=>x.slug===slug);return <a key={slug} href={servicePage(BASE,slug,lang)}><Icon name={item.icon}/><span>{item[lang][0]}</span><Arrow/></a>})}</div></article>)}</div>
        <a className="s-text-link s-service-more-link" href="#service-details" onClick={e=>{e.preventDefault();go('service-details')}}>{lang==='th'?'ดูขอบเขตงาน ราคาเบื้องต้น และแพ็กเกจ':'Explore scope, pricing and packages'}<Arrow/></a>
      </section>
      <section className="s-section s-container s-featured-work" id="work" tabIndex={-1}>
        <div className="s-heading-row"><Heading eyebrow="02 / SELECTED WORK" title={lang==='th'?'ผลงานจริง เลือกตามโจทย์ธุรกิจ':'Find work like yours.'} note={lang==='th'?'เลือกประเภทงานที่ใกล้กับโจทย์ธุรกิจของคุณ ตัวอย่างและรายละเอียดทั้ง 15 ผลงานอยู่ในพอร์ต':'Start with a project category. Explore all 15 projects in the portfolio.'}/><a className="s-button s-button-dark" href={portfolioPage(BASE,lang)}>{lang==='th'?'เปิดพอร์ตทั้ง 15 ผลงาน':'Explore all 15 projects'}<Arrow/></a></div>
        <div className="s-work-bento">{PORTFOLIO_GROUPS.filter(g=>g.id!=='motion').map((g,i)=>{const item=g.cover!==null?cases[g.cover]:null;return <article key={g.id} className={'s-work-tile s-work-'+g.id}><a className="s-work-cover" href={portfolioPage(BASE,lang,g.id)} aria-label={g[lang][0]}>{item?<img src={item.src} alt={item.title} width="720" height="500" loading="lazy" decoding="async"/>:<div className="s-motion-covers">{[REELS[0],ASTRO_REELS[0],REELS[1]].map(r=><img key={r.id} src={r.poster} alt="" width="180" height="320" loading="lazy" decoding="async"/>)}</div>}<span className="s-work-view"><Icon name={g.icon}/>{g.id==='motion'?'12 REELS':item.flowOnly?(lang==='th'?'ตัวอย่างจำลอง':'Labeled demo'):(lang==='th'?'ภาพผลงาน':'Project example')}</span><span className="s-work-open"><Arrow/></span></a><div className="s-work-meta"><span className="s-kicker">0{i+1} / {g.id.toUpperCase()}</span><h3>{g[lang][0]}</h3><p>{g[lang][1]}</p><div className="s-work-actions"><a href={portfolioPage(BASE,lang,g.id)}>{lang==='th'?'ดูผลงานหมวดนี้':'Browse category'}<Arrow/></a>{item&&<button type="button" onClick={()=>setPreview(item.number-1)}>{U.preview}<Icon name="search"/></button>}</div></div></article>})}</div>
        <details className="s-inline-archive s-ads-archive"><summary><Icon name="ledger"/>{lang==='th'?'ตัวอย่างผลการดูแล Google Ads':'Google Ads project evidence'}<Icon name="chevron"/></summary><AdsProof lang={lang} onPreview={()=>setPreview('curtain-ads')}/></details><div className="s-featured-note"><Icon name="shield"/><span>{lang==='th'?'ใช้ภาพจริงที่ตรวจสอบแล้ว หรือภาพจำลองที่ระบุชัด ไม่มีข้อมูลหรือสิทธิ์เข้าถึงระบบลูกค้า':'Reviewed public screens and clearly labeled mockups; no private client data or system access.'}</span></div>
        <section className="s-motion-teaser" aria-label={lang==='th'?'ผลงานวิดีโอและระบบอัตโนมัติ':'Motion and automation work'}>
          <div className="s-motion-story"><p className="s-kicker">SUDO / IN MOTION · 12 REELS</p><h3>{lang==='th'?'จากคำสั่งเดียว สู่เรื่องราวที่เคลื่อนไหว':'From a single prompt to stories in motion.'}</h3><p>{lang==='th'?'สำรวจผลงานจริงของสองแบรนด์ และเบื้องหลังการเชื่อม LINE, n8n และขั้นตอนผลิตวิดีโอ':'Two brands, published reels and the connected LINE / n8n workflow behind the work.'}</p><a href={portfolioPage(BASE,lang,'motion')} className="s-button s-button-green">{lang==='th'?'เปิดโรงฉายผลงาน':'Explore the motion studio'}<Icon name="play"/></a><a className="s-motion-learn" href="#gallery" onClick={e=>{e.preventDefault();go('gallery')}}>{lang==='th'?'ดูเบื้องหลังระบบอัตโนมัติ':'See the automation workflow'}<Arrow/></a></div>
          <div className="s-motion-stage">{[REELS[0],ASTRO_REELS[0],REELS[1]].map((r,i)=><a key={r.id} className="s-motion-frame" href={r.href} target="_blank" rel="noopener noreferrer" aria-label={lang==='th'?'ดูวิดีโอต้นฉบับ '+(i+1)+' บน Facebook':'Watch published reel '+(i+1)+' on Facebook'}><img src={r.poster} alt={lang==='th'?'ปกวิดีโอที่เผยแพร่จริง':'Published video cover'} width="180" height="320" loading="lazy"/><span className="s-motion-play"><Icon name="play"/></span><small>REEL / 0{i+1}</small></a>)}</div>
        </section>
        <details className="s-inline-archive" id="gallery"><summary><Icon name="play"/>{lang==='th'?'เลือกชมคลิปตัวอย่างได้ที่นี่':'Explore the interactive reel archive'}<Icon name="chevron"/></summary><article className="s-automation" tabIndex={-1}><ReelShowcase lang={lang}/><div className="s-auto-copy"><p className="s-kicker">n8n / LINE / AUTO PUBLISH</p><h3>{T.autoTitle}</h3><p>{T.autoNote}</p><External className="s-button s-button-green" icon="play" href={L.gallery.video.href}>{T.watch}</External><a className="s-auto-extra" href={L.gallery.video.extraHref} target="_blank" rel="noopener noreferrer">{L.gallery.video.extraLabel}<Arrow/></a></div><div className="s-auto-visual"><ServiceArtwork index={1} lang={lang} className="s-artwork-auto"/><div className="s-auto-symbol" aria-hidden="true"><Mark/><span>→</span><Icon name="line"/></div><ol>{T.autoSteps.map((step,i)=><li key={step}><span>0{i+1}</span>{step}{i===1&&<b>2h</b>}</li>)}</ol><p>{T.autoFoot}</p></div></article></details>
      </section>
      <ClientShowcase lang={lang}/>
      <section className="s-company-index s-container" aria-label={lang==='th'?'ทำความรู้จัก Sudo':'Get to know Sudo'}>
        <div><p className="s-kicker">SUDO / THE STUDIO</p><h2>{lang==='th'?'มาทำงานด้วยกัน':'Built around your business.'}</h2><p>{lang==='th'?'ดูวิธีทำงาน ขอบเขต และการเริ่มต้นโปรเจกต์':'Understand our approach, scope and how to start a project.'}</p></div><nav>{[[lang==='th'?'รู้จักเรา':'About us','about','layers'],[lang==='th'?'วิธีทำงาน':'Our process','process','grid'],[lang==='th'?'คำถามที่พบบ่อย':'FAQ','faq','chat'],[lang==='th'?'ขอประเมินงาน':'Get a project estimate','project-brief','arrow']].map(([label,id,icon])=><a key={id} href={id==='about'?BASE+(lang==='en'?'en/':'')+'studio/':'#'+id} onClick={id==='about'?undefined:e=>{e.preventDefault();go(id)}}><Icon name={icon}/><span>{label}</span><Arrow/></a>)}</nav>
      </section>
      <details className="s-container s-home-disclosure" id="try-tools"><summary><span className="s-home-disc-icon"><Icon name="grid"/></span><span><strong>{lang==='th'?'ลองระบบและเลือกแนวทาง':'Try a workflow and explore solutions'}</strong><small>{lang==='th'?'เดโมระบบจำลอง · คำนวณเวลา · Payment Tracking':'Synthetic workflow demo · time estimator · Payment Tracking'}</small></span><Icon name="chevron"/></summary>
      <SolutionLab lang={lang} onQuote={quote}/>
      <details className="s-container s-concept-disclosure"><summary>{lang==="th"?"สำรวจแนวคิดการเชื่อมระบบเพิ่มเติม":"Explore connected-system concepts"}<Icon name="arrow"/></summary><SystemHero lang={lang}/></details>
      <section className="s-fit-section" id="paths" tabIndex={-1}><div className="s-container s-fit-grid">
        <div><Heading eyebrow={T.fitEyebrow} title={T.fitTitle} note={T.fitNote}/><div className="s-needs" role="group" aria-label={T.fitTitle}>{T.needs.map((label,i)=><button key={label} aria-pressed={need===i} onClick={()=>setNeed(i)}><span>0{i+1}</span>{label}<Icon name={['web','grid','ai'][i]}/></button>)}</div></div>
        <div className="s-recommendation" aria-live="polite"><div className="s-rec-top"><ServiceArtwork index={need} lang={lang}/><div className="s-rec-story"><p className="s-rec-label">{lang==='th'?'แนวทางที่เหมาะกับโจทย์นี้':'A direction for your next move'}</p><h3>{suggestion.title}</h3><p>{suggestion.text}</p></div></div><ul className="s-tags">{suggestion.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><a className="s-text-link" href={suggestion.href.startsWith('#')?suggestion.href:BASE+suggestion.href} onClick={suggestion.href.startsWith('#')?e=>{e.preventDefault();go(suggestion.href.slice(1))}:undefined}>{suggestion.label}<Icon name={['web','grid','ai'][need]}/></a></div>
      </div></section></details>

      <details className="s-container s-home-disclosure" id="service-details" tabIndex={-1}><summary><span className="s-home-disc-icon"><Icon name="tag"/></span><span><strong>{lang==='th'?'รายละเอียดบริการและราคา':'Service details and pricing'}</strong><small>{lang==='th'?'ขอบเขตงาน · แพ็กเกจ · สิ่งที่จะได้รับ':'Scope · packages · deliverables'}</small></span><Icon name="chevron"/></summary><section className="s-section s-container" tabIndex={-1}>
        <Heading eyebrow="WHAT WE DO" title={T.servicesTitle} note={T.servicesNote}/>
        <div className="s-services">{D.services.map(s=><details className="s-service" key={s.id} id={s.id} tabIndex={-1}><summary><span className="s-service-emblem" aria-hidden="true"><Icon name={s.icon}/></span><span className="s-service-name"><strong>{s.title}</strong><small>{s.short}</small></span><span className="s-service-plus" aria-hidden="true">+</span></summary><div className="s-service-body"><div><ServiceArtwork kind={SERVICE_ART_KEYS[s.id]} lang={lang} className="s-artwork-service"/><p>{s.desc}</p><p className="s-service-price">{s.price}</p><small>{T.priceNote}</small></div><div><h4>{T.includes}</h4><ul>{s.includes.map(item=><li key={item}>{item}</li>)}</ul><button className="s-button s-button-dark" onClick={()=>quote(s.id)}>{T.quote}<Icon name="chat"/></button><a className="s-text-link s-service-detail" href={servicePage(BASE,DIRECTORY.find(item=>item.service===s.id)?.slug||'web-app-automation',lang)}>{lang==='th'?'รายละเอียดบริการ':'Explore service'}<Arrow/></a></div></div></details>)}</div>
        <aside className="s-engagement" aria-labelledby="engagement-title"><h3 id="engagement-title">{T.agreementTitle}</h3><dl>{T.agreement.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl></aside>
        <details className="s-more-services" id="categories"><summary>{T.more}<span aria-hidden="true">+</span></summary><div className="s-category-grid">{CATS[lang].map(c=><div key={c.id}><h3>{c.title}</h3><ul>{c.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div></details>
        <details className="s-packages" id="packs" tabIndex={-1}><summary>{T.budget}<span aria-hidden="true">+</span></summary><div className="s-package-grid">{PACKS[lang].map(p=><article key={p.id}><span className="s-kicker">PACK / {p.id}</span><h3>{p.title}</h3><strong>{p.price}</strong><p>{p.sub}</p><ul>{p.items.map(item=><li key={item}>{item}</li>)}</ul><button className="s-text-link" onClick={()=>quote(p.id)}>{T.quote}<Icon name="chat"/></button></article>)}</div></details>
      </section></details>

      <details className="s-container s-home-disclosure" id="about-resources"><summary><span className="s-home-disc-icon"><Icon name="check"/></span><span><strong>{lang==='th'?'รู้จักเรา วิธีทำงาน และคำถามที่พบบ่อย':'About us, process and common questions'}</strong><small>{lang==='th'?'อ่านแนวทางส่งมอบและการดูแลก่อนเริ่มโครงการ':'Read our approach, delivery process and FAQs'}</small></span><Icon name="chevron"/></summary><section className="s-about" id="about" tabIndex={-1}><div className="s-container s-about-grid"><div><p className="s-kicker">{T.aboutEyebrow}</p><h2>{T.aboutTitle}</h2><p>{T.aboutText}</p><ServiceArtwork kind="governance" lang={lang} className="s-artwork-about"/><div className="s-about-signature"><Mark/><span>sudo.<small>COMMAND</small></span></div></div><ul>{T.values.map(([title,text],i)=><li key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul></div></section>
      <section className="s-section s-container" id="process" tabIndex={-1}><div className="s-process-intro"><Heading eyebrow={T.processEyebrow} title={T.processTitle}/><ServiceArtwork kind="planning" lang={lang} className="s-artwork-process"/></div><ol className="s-process">{T.process.map(([title,text],i)=><li key={title}><div className="s-process-emblem" aria-hidden="true"><span>0{i+1}</span><Icon name={['chat','layers','grid','check'][i]}/></div><h3>{title}</h3><p>{text}</p></li>)}</ol><ManagedDelivery lang={lang}/></section>
      <section className="s-faq-section" id="faq" tabIndex={-1}><div className="s-container s-faq-grid"><div><Heading eyebrow="GOOD QUESTIONS" title={T.faqTitle} note={T.faqNote}/><div className="s-faq-search" role="search"><Icon name="search"/><input id="faq-search" type="search" aria-label={T.faqSearch} placeholder={T.faqSearch} value={query} onChange={e=>setQuery(e.target.value)}/>{query && <button type="button" aria-label={U.clear} onClick={()=>{setQuery('');document.getElementById('faq-search')?.focus()}}><Icon name="close"/></button>}</div><p className="s-search-count" role="status">{faqs.length} {U.faqCount}</p></div><div>{faqs.map(f=><details className="s-faq" key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}{!faqs.length&&<p role="status">{T.noFaq}</p>}</div></div></section></details>

      <section className="s-section s-container" id="contact" tabIndex={-1}><div className="s-contact-invitation" aria-hidden="true"><span>LET’S WORK TOGETHER.</span><span className="s-conversation-art"><span className="s-conversation-orbit"/><span className="s-conversation-bubble"><i/><i/><i/></span><span className="s-conversation-brand"><Mark/></span><svg className="s-conversation-spark" viewBox="0 0 24 24"><path d="M12 1c0 8-3 11-11 11 8 0 11 3 11 11 0-8 3-11 11-11C15 12 12 9 12 1Z" fill="currentColor"/></svg></span></div><div className="s-contact-grid"><div><Heading eyebrow={T.contactEyebrow} title={T.contactTitle} note={T.contactText}/><div className="s-contact-buttons"><External className="s-button s-button-green" href={CONTACT.line}>{T.direct}</External><External className="s-button s-button-outline" href={CONTACT.messenger}>{T.messenger}</External></div><div className="s-contact-address"><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}<Icon name="mail"/></a><a href={`tel:${CONTACT.phone}`}>061 169 9332<Icon name="phone"/></a><p>{T.location}</p></div><ServiceArtwork kind="brief" lang={lang} className="s-artwork-contact"/></div>
        <div className="s-brief" id="project-brief" tabIndex={-1}><p className="s-kicker">PROJECT / START HERE</p><h3>{T.orBrief}</h3><p className="s-brief-help">{U.briefHelp}</p>{service && <p className="s-selected-service">{U.selected}: {serviceTitle}</p>}<label>{T.business}<input id="brief-business" autoComplete="organization" value={business} maxLength={120} placeholder={T.businessPh} onChange={e=>{setBusiness(e.target.value);setCopyStatus('')}}/></label><label>{T.need}<select value={service} onChange={e=>{setService(e.target.value);setCopyStatus('')}}><option value="">{T.remaining}</option>{D.services.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}{PACKS[lang].map(p=><option key={p.id} value={p.id}>{p.title}</option>)}</select></label><label>{T.brief}<textarea id="brief-message" value={brief} rows={4} maxLength={1800} placeholder={T.briefPh} onChange={e=>{setBrief(e.target.value);setCopyStatus('')}}/></label><div className="s-brief-actions"><a className="s-button s-button-dark" href={emailHref}>{T.email}<Icon name="mail"/></a></div><small>{T.emailNote}</small><div className="s-copy-line"><button type="button" onClick={copyBrief}><Icon name="copy"/>{U.copyLine}</button><a href={CONTACT.line} target="_blank" rel="noopener noreferrer"><Icon name="line"/>2. {T.direct}</a></div><p className="s-copy-status" role="status">{copyStatus}</p><details className="s-brief-preview" open={manualCopy} onToggle={e=>setManualCopy(e.currentTarget.open)}><summary>{U.briefPreview}</summary><textarea ref={briefPreview} readOnly value={textBrief} aria-label={U.briefPreview} rows={6}/></details></div>
      </div></section>
    </main>

    <footer className="s-footer"><div className="s-container"><div className="s-footer-top"><p>{T.footer}</p><a className="s-text-link" href="#top">{T.backTop}<span aria-hidden="true">↑</span></a></div><a className="s-footer-word" href="#top" aria-label="Sudo Command">sudo<Mark/></a><nav className="s-service-links" aria-label={T.more}>{SEARCH_PAGES.map(p=><a href={servicePage(BASE,p.slug,lang)} key={p.slug}>{lang==='th'?p.label:p.en}</a>)}<a href={`${BASE}${lang==='en'?'en/':''}portfolio/`}>{T.portfolio}</a><a href={`${BASE}${lang==='th'?'en/':''}portfolio/`} lang={lang==='th'?'en':'th'}>{lang==='th'?'English portfolio':'ผลงานภาษาไทย'}</a></nav><div className="s-footer-bottom"><span>© {new Date().getFullYear()} Sudo Command</span><span>BANGKOK, THAILAND</span><a href={`${BASE}privacy.html`}>{T.privacy}</a></div></div></footer>
    {!contactVisible && <div className="s-mobile-dock"><a href={portfolioPage(BASE,lang)}>{T.seeWork}</a><a href={CONTACT.line} target="_blank" rel="noopener noreferrer">{T.direct}<Icon name="line"/></a></div>}
    {preview !== null && <ProjectPreview item={previewItem} index={typeof preview==='number'?preview:0} total={typeof preview==='number'?images.length:1} onNavigate={setPreview} onEnquire={enquireProject} labels={U} onClose={()=>setPreview(null)}/>}
    {palette&&<CommandPalette open={palette} onClose={closePalette} actions={actions} t={L}/>}
  </div>
}
