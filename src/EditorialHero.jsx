import Icon from './Icon'
const BASE='/sudo-command/'
const COPY={
  th:{alt:'ภาพประกอบบรรยากาศการพัฒนาซอฟต์แวร์พร้อมจอแสดงระบบและโน้ตบุ๊กบนโต๊ะทำงาน',eyebrow:'DESIGN · DEVELOP · DELIVER',caption:'ออกแบบระบบให้เข้ากับวิธีทำงานของธุรกิจ',note:'ภาพประกอบแบรนด์ที่สร้างขึ้น ไม่ใช่ภาพสำนักงานหรือลูกค้าจริง',work:'ดูตัวอย่างผลงาน'},
  en:{alt:'Illustrative software studio workspace with a desktop dashboard, laptop and a developer at work',eyebrow:'DESIGN · DEVELOP · DELIVER',caption:'Built around how your business works.',note:'Generated brand imagery, not a photograph of our office or a client.',work:'Explore project examples'}
}
export default function EditorialHero({lang}){
 const t=COPY[lang]
 return <figure className="s-editorial-hero">
   <div className="s-editorial-frame">
     <img src={BASE+'illustrations/hero-studio-1200.webp'} srcSet={BASE+'illustrations/hero-studio-640.webp 640w, '+BASE+'illustrations/hero-studio-1200.webp 1200w'} sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1050px) 52vw, 650px" width="1200" height="800" loading="eager" fetchPriority="high" decoding="async" alt={t.alt}/>
   </div>
   <figcaption><div><small>{t.eyebrow}</small><strong>{t.caption}</strong></div><a href="#work" aria-label={t.work}><Icon name="arrow"/></a></figcaption>
   <p className="s-editorial-disclosure">{t.note}</p>
 </figure>
}
