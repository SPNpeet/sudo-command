
import { useState } from 'react'
import Icon from './Icon'
import { servicePage } from './service-directory'
const BASE='/sudo-command/'
const DATA={
  th:{
    eyebrow:'SUDO COMMAND / SYSTEM STUDIO',status:'แนวคิดการเชื่อมระบบ',title:'จากโจทย์ธุรกิจ\nสู่ระบบที่ใช้งานได้',note:'ตัวอย่างแนวคิดเพื่ออธิบายโครงสร้าง ไม่ใช่ข้อมูลหรือระบบของลูกค้าที่กำลังเปิดใช้งาน',label:'เลือกตัวอย่างระบบ',detail:'ดูบริการนี้',demo:'ทดลองระบบจำลอง',
    scenarios:[
      {label:'Web app',slug:'web-app-automation',title:'ศูนย์กลางงานของทีม',tag:'OPERATIONS',nodes:[['chat','รับคำขอ','ข้อมูลเข้าสู่ระบบ'],['grid','จัดการงาน','สิทธิ์ · สถานะ'],['ledger','รายงาน','ภาพรวมงาน']],output:'ระบบที่ทีมใช้งานร่วมกัน',features:['ข้อมูลอยู่เป็นที่','กำหนดสิทธิ์','ตรวจสถานะได้']},
      {label:'Automation',slug:'n8n-automation',title:'งานซ้ำ เชื่อมต่อได้',tag:'WORKFLOW',nodes:[['line','LINE / API','คำขอเริ่มต้น'],['check','ตรวจเงื่อนไข','อนุมัติตามกติกา'],['grid','ส่งต่อ','แจ้งเตือนและบันทึก']],output:'ขั้นตอนที่ตรวจสอบได้',features:['จุดตรวจของคน','ติดตามข้อผิดพลาด','ลดการกรอกซ้ำ']},
      {label:'AI & Data',slug:'ai-readiness',title:'ใช้ข้อมูลอย่างมีทิศทาง',tag:'INTELLIGENCE',nodes:[['ledger','ข้อมูลต้นทาง','จัดโครงสร้าง'],['ai','AI / Rules','ประมวลผล'],['check','คนตรวจ','ใช้ผลอย่างเหมาะสม']],output:'ข้อมูลพร้อมตัดสินใจ',features:['คุณภาพข้อมูล','กำหนดขอบเขต','ทบทวนผล']},
    ]
  },
  en:{
    eyebrow:'SUDO COMMAND / SYSTEM STUDIO',status:'Connected system concept',title:'From business needs\nto working systems',note:'Conceptual illustration, not a customer system or live customer data.',label:'Choose a system example',detail:'Explore this service',demo:'Try a prototype',
    scenarios:[
      {label:'Web app',slug:'web-app-automation',title:'One workspace for your team',tag:'OPERATIONS',nodes:[['chat','Requests','Capture information'],['grid','Work queue','Roles · status'],['ledger','Reporting','Operational view']],output:'A shared working system',features:['Centralized records','Role-based access','Track work status']},
      {label:'Automation',slug:'n8n-automation',title:'Connect repetitive work',tag:'WORKFLOW',nodes:[['line','LINE / API','Incoming request'],['check','Rules','Approval gates'],['grid','Deliver','Notify and record']],output:'A traceable workflow',features:['Human review','Error monitoring','Less re-entry']},
      {label:'AI & Data',slug:'ai-readiness',title:'Make data useful',tag:'INTELLIGENCE',nodes:[['ledger','Source data','Structure'],['ai','AI / Rules','Process'],['check','Review','Use results wisely']],output:'Information for decisions',features:['Data quality','Clear scope','Human review']},
    ]
  }
}
export default function SystemHero({lang}){
  const [selected,setSelected]=useState(0)
  const t=DATA[lang],s=t.scenarios[selected]
  return <aside className="system-hero" aria-label={t.status}>
    <div className="system-hero-top"><span className="system-hero-brand"><span className="system-hero-status"/>SYSTEM / DESIGN</span><span className="system-hero-concept">CONCEPT / 0{selected+1}</span></div>
    <div className="system-hero-heading"><p>{t.eyebrow}</p><h2>{s.title}</h2><span>{s.tag}</span></div>
    <div className="system-hero-tabs" role="group" aria-label={t.label}>{t.scenarios.map((scenario,index)=><button key={scenario.slug} type="button" aria-pressed={selected===index} onClick={()=>setSelected(index)}>{scenario.label}<span aria-hidden="true">{selected===index?'●':'○'}</span></button>)}</div>
    <div className="system-hero-design" aria-live="polite">
      <ol className="system-pipeline" key={s.slug}>{s.nodes.map(([icon,title,desc],index)=><li key={title}><span className="system-node-index">0{index+1}</span><span className="system-node-icon"><Icon name={icon}/></span><div><strong>{title}</strong><small>{desc}</small></div>{index<2&&<span className="system-connector" aria-hidden="true"><span/></span>}</li>)}</ol>
      <div className="system-outcome"><span className="system-outcome-icon"><Icon name="check"/></span><div><small>OUTPUT / CONCEPT</small><strong>{s.output}</strong></div></div>
      <ul className="system-features">{s.features.map(item=><li key={item}><Icon name="check"/>{item}</li>)}</ul>
    </div>
    <div className="system-hero-links"><a href={servicePage(BASE,s.slug,lang)}>{t.detail}<Icon name="arrow"/></a><a href="#solution-lab">{t.demo}<Icon name="grid"/></a></div><p className="system-hero-note">{t.note}</p>
  </aside>
}
