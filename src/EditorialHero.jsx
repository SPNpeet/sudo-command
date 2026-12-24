import { useState } from 'react'
import Icon from './Icon'
const BASE='/sudo-command/'
const COPY={
 th:{alt:'ภาพประกอบบรรยากาศการพัฒนาซอฟต์แวร์',eyebrow:'DESIGN · DEVELOP · DELIVER',caption:'ออกแบบระบบให้เข้ากับวิธีทำงานของธุรกิจ',note:'ภาพประกอบแบรนด์และข้อมูลจำลอง ไม่ใช่ข้อมูลลูกค้าจริง',work:'ดูตัวอย่างผลงาน',demo:'ตัวอย่างระบบธุรกิจ',choose:'เลือกประเภทธุรกิจ',sample:'ข้อมูลจำลอง',summary:'ภาพรวมวันนี้',activity:'รายการล่าสุด',status:'สถานะ',items:[
 {tab:'ค้าขาย',title:'ศูนย์จัดการคำสั่งซื้อ',label:'คำสั่งซื้อ',metrics:[['คำสั่งซื้อ','48'],['รับชำระแล้ว','฿64,200'],['รอจัดส่ง','12']],rows:[['ORD-1042','ชำระแล้ว','ok'],['ORD-1043','รอจัดส่ง','wait'],['ORD-1044','รอชำระ','wait']],foot:'จัดการออเดอร์ สต็อก และยอดรับในที่เดียว'},
 {tab:'บริการ',title:'ระบบจัดตารางและติดตามงาน',label:'งานบริการ',metrics:[['นัดหมาย','24'],['เสร็จแล้ว','16'],['รอคิว','8']],rows:[['JOB-021','เสร็จแล้ว','ok'],['JOB-022','กำลังทำ','wait'],['JOB-023','รอยืนยัน','wait']],foot:'รับงาน จัดคิว และติดตามสถานะของทีม'},
 {tab:'ขนส่ง',title:'ศูนย์ควบคุมงานปฏิบัติการ',label:'งานขนส่ง',metrics:[['เที่ยวงาน','32'],['ส่งมอบแล้ว','25'],['กำลังเดินทาง','7']],rows:[['TRP-081','ส่งมอบแล้ว','ok'],['TRP-082','กำลังเดินทาง','wait'],['TRP-083','กำลังเดินทาง','wait']],foot:'วางแผนเที่ยวงานและติดตามการส่งมอบ'},
 {tab:'ข้อมูล',title:'แดชบอร์ดบริหารธุรกิจ',label:'รายการข้อมูล',metrics:[['รายการวันนี้','128'],['ตรวจสอบแล้ว','116'],['รอตรวจ','12']],rows:[['DATA-302','ตรวจสอบแล้ว','ok'],['DATA-303','ตรวจสอบแล้ว','ok'],['DATA-304','รอตรวจ','wait']],foot:'เชื่อมข้อมูลและสรุปผลเพื่อช่วยตัดสินใจ'}
 ]},
 en:{alt:'Illustrative software development studio',eyebrow:'DESIGN · DEVELOP · DELIVER',caption:'Built around how your business works.',note:'Generated brand imagery and sample data, not actual client information.',work:'Explore project examples',demo:'Business system preview',choose:'Choose a business type',sample:'Sample data',summary:'Today’s overview',activity:'Recent activity',status:'Status',items:[
 {tab:'Commerce',title:'Order management',label:'Orders',metrics:[['Orders','48'],['Payments received','฿64,200'],['Awaiting shipment','12']],rows:[['ORD-1042','Paid','ok'],['ORD-1043','To ship','wait'],['ORD-1044','Awaiting payment','wait']],foot:'Manage orders, inventory and receipts together'},
 {tab:'Services',title:'Scheduling & service desk',label:'Service jobs',metrics:[['Appointments','24'],['Completed','16'],['Queued','8']],rows:[['JOB-021','Completed','ok'],['JOB-022','In progress','wait'],['JOB-023','To confirm','wait']],foot:'Accept requests, schedule work and track team progress'},
 {tab:'Logistics',title:'Operations control',label:'Dispatches',metrics:[['Trips','32'],['Delivered','25'],['In transit','7']],rows:[['TRP-081','Delivered','ok'],['TRP-082','In transit','wait'],['TRP-083','In transit','wait']],foot:'Plan dispatches and track delivery status'},
 {tab:'Analytics',title:'Business intelligence',label:'Data records',metrics:[['Today’s records','128'],['Validated','116'],['Needs review','12']],rows:[['DATA-302','Validated','ok'],['DATA-303','Validated','ok'],['DATA-304','To review','wait']],foot:'Connect information and turn it into decisions'}
 ]}
}
export default function EditorialHero({lang}){
 const [selected,setSelected]=useState(0)
 const t=COPY[lang],s=t.items[selected]
 return <figure className="s-editorial-hero s-business-hero">
   <div className="s-editorial-frame">
     <img src={BASE+'illustrations/hero-studio-1200.webp'} srcSet={BASE+'illustrations/hero-studio-640.webp 640w, '+BASE+'illustrations/hero-studio-1200.webp 1200w'} sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1050px) 52vw, 650px" width="1200" height="800" loading="eager" fetchPriority="high" decoding="async" alt={t.alt}/>
   </div>
   <section className="s-business-preview" aria-label={t.demo}>
     <header><span className="s-business-mark"><Icon name="grid"/> SUDO / SYSTEMS</span><span className="s-business-sample"><i/>{t.sample}</span></header>
     <div className="s-business-tabs" role="group" aria-label={t.choose}>{t.items.map((item,index)=><button key={index} type="button" aria-pressed={index===selected} onClick={()=>setSelected(index)}>{item.tab}</button>)}</div>
     <div className="s-business-content" aria-live="polite">
       <div className="s-business-title"><strong>{s.title}</strong><span>{t.summary}</span></div>
       <dl className="s-business-metrics">{s.metrics.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
       <table className="s-business-table"><thead><tr><th scope="col">{t.activity}</th><th scope="col">{t.status}</th></tr></thead><tbody>{s.rows.map(([id,status,kind])=><tr key={id}><td>{id}</td><td><span className={'s-business-status '+kind}><i/>{status}</span></td></tr>)}</tbody></table>
       <p>{s.foot}</p>
     </div>
   </section>
   <figcaption><div><small>{t.eyebrow}</small><strong>{t.caption}</strong></div><a href="#work" aria-label={t.work}><Icon name="arrow"/></a></figcaption>
   <p className="s-editorial-disclosure">{t.note}</p>
 </figure>
}
