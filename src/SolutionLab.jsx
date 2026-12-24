
import { useState } from 'react'
import Icon from './Icon'
import PaymentLab from './PaymentLab'

const COPY={
  th:{eyebrow:'SUDO LAB / INTERACTIVE CONCEPT',title:'ทดลองระบบ ก่อนคุยงานจริง',note:'ตัวอย่างจำลองที่สร้างขึ้นเพื่ออธิบายแนวทาง ไม่มีข้อมูลลูกค้าจริงหรือการส่งคำสั่งไปยังระบบภายนอก',queue:'ระบบจัดการคิวงาน',desc:'ลองดูงานที่รอตรวจและกดอนุมัติ เพื่อเห็นวิธีที่ Dashboard เปลี่ยนสถานะได้ทันที',pending:'รอตรวจ',done:'อนุมัติแล้ว',approve:'อนุมัติ',reset:'เริ่มใหม่',approved:'อนุมัติ',total:'ทั้งหมด',names:['คำขอจอง A-001','คำขอจอง A-002','คำขอจอง A-003'],estimate:'คำนวณเวลาที่อาจลดได้',estimateDesc:'ปรับจำนวนงานต่อวันและนาทีที่ทำซ้ำ เพื่อดูเวลาที่ใช้กับขั้นตอนนั้นโดยประมาณ',daily:'รายการต่อวัน',minutes:'นาทีต่อรายการ',days:'วันทำงานต่อเดือน',result:'ชั่วโมงต่อเดือน',disclaimer:'ผลคำนวณจากตัวเลขที่กรอก ไม่ใช่การรับประกันเวลาที่ประหยัดได้จริง',talk:'คุยเรื่องระบบนี้'},
  en:{eyebrow:'SUDO LAB / INTERACTIVE CONCEPT',title:'Try a workflow before your project',note:'A small working concept for illustration. All data is synthetic; no information or commands are sent to an external system.',queue:'Queue management',desc:'Review synthetic booking requests and approve an item to see the dashboard status update.',pending:'Pending',done:'Approved',approve:'Approve',reset:'Reset',approved:'Approved',total:'Total',names:['Booking request A-001','Booking request A-002','Booking request A-003'],estimate:'Estimate repetitive work',estimateDesc:'Adjust daily volume and minutes per task to see the approximate time spent on that process.',daily:'Items per day',minutes:'Minutes per item',days:'Workdays per month',result:'Hours per month',disclaimer:'This is an estimate from your inputs, not a guaranteed saving.',talk:'Discuss a similar system'}
}
export default function SolutionLab({lang,onQuote}) {
  const t=COPY[lang]
  const [approved,setApproved]=useState([false,false,true])
  const [daily,setDaily]=useState(30)
  const [minutes,setMinutes]=useState(4)
  const [days,setDays]=useState(22)
  const count=approved.filter(Boolean).length
  const hours=(Number(daily)*Number(minutes)*Number(days)/60)
  return <section className="s-container s-lab" id="solution-lab" aria-labelledby="lab-title">
    <div className="s-specialties-head"><div><p className="s-kicker">{t.eyebrow}</p><h2 id="lab-title">{t.title}</h2></div><p>{t.note}</p></div>
    <div className="s-lab-grid">
      <article className="s-lab-panel"><p className="s-kicker"><Icon name="grid"/> OPERATIONS / DEMO</p><h3>{t.queue}</h3><p>{t.desc}</p><div className="s-lab-metrics" aria-live="polite"><div><span>{t.total}</span><strong>03</strong></div><div><span>{t.approved}</span><strong>{String(count).padStart(2,'0')}</strong></div></div><ul className="s-lab-queue">{t.names.map((name,i)=><li key={i}><span>{name}<small>{approved[i]?t.done:t.pending}</small></span><button type="button" disabled={approved[i]} onClick={()=>setApproved(items=>items.map((value,index)=>index===i?true:value))}>{approved[i]?<Icon name="check"/>:t.approve}</button></li>)}</ul><button className="s-text-link" type="button" onClick={()=>setApproved([false,false,true])}>{t.reset}</button><button className="s-button s-button-dark" type="button" onClick={()=>onQuote('svc-auto')}>{t.talk}<Icon name="chat"/></button></article>
      <article className="s-lab-panel"><p className="s-kicker"><Icon name="ledger"/> TIME / ESTIMATE</p><h3>{t.estimate}</h3><p>{t.estimateDesc}</p>{[[t.daily,daily,setDaily,1,300],[t.minutes,minutes,setMinutes,1,60],[t.days,days,setDays,1,31]].map(([label,value,set,min,max])=><label className="s-lab-range" key={label}><span>{label}<strong>{value}</strong></span><input type="range" min={min} max={max} value={value} onChange={event=>set(Number(event.target.value))}/></label>)}<div className="s-lab-result" aria-live="polite"><strong>{new Intl.NumberFormat(lang==='th'?'th-TH':'en-US',{maximumFractionDigits:1}).format(hours)}</strong><span>{t.result}</span></div><small>{t.disclaimer}</small><button className="s-button s-button-dark" type="button" onClick={()=>onQuote('svc-auto')}>{t.talk}<Icon name="chat"/></button></article>
      <PaymentLab lang={lang} onQuote={onQuote}/>
    </div>
  </section>
}
