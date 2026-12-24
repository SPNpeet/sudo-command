import { useState } from 'react'
import Icon from './Icon'

const entries = [
  {id:'PMT-001',billed:12000,paid:12000},
  {id:'PMT-002',billed:18000,paid:8000},
  {id:'PMT-003',billed:15000,paid:15000},
  {id:'PMT-004',billed:14000,paid:0},
  {id:'PMT-005',billed:15000,paid:8000},
  {id:'PMT-006',billed:10000,paid:10000}
]
const text = {
  th:{title:'Payment Tracking · ทดลองติดตามยอดชำระ', intro:'เลือกสถานะ ทดลองบันทึกยอดค้าง แล้วดูยอดรวมเปลี่ยนทันทีในตารางตัวอย่าง ไม่มีการรับเงินจริงหรือส่งข้อมูลออกจากหน้าเว็บ',all:'ทั้งหมด',paid:'ชำระแล้ว',partial:'ชำระบางส่วน',unpaid:'ยังไม่ชำระ',billed:'ยอดเรียกเก็บ',received:'ยอดรับ',balance:'ยอดค้าง',status:'สถานะ',id:'รายการ',record:'จำลองชำระยอดค้าง',reset:'เริ่มใหม่',empty:'ไม่มีรายการในสถานะนี้',talk:'คุยเรื่องระบบติดตามยอด',demo:'ข้อมูลสมมติ · ทำงานบนหน้านี้เท่านั้น'},
  en:{title:'Payment tracking · interactive register',intro:'Filter by status, simulate payment of an open balance and watch the totals update. No funds are collected and no data leaves this page.',all:'All',paid:'Paid',partial:'Partial',unpaid:'Unpaid',billed:'Billed',received:'Received',balance:'Outstanding',status:'Status',id:'Reference',record:'Simulate full payment',reset:'Reset sample',empty:'No entries in this status',talk:'Discuss a tracking system',demo:'Fictional data · Local demonstration only'}
}
const getStatus = row => row.paid===row.billed?'paid':row.paid===0?'unpaid':'partial'
const total = (rows,key) => rows.reduce((sum,row)=>sum+row[key],0)
export default function PaymentLab({lang,onQuote}) {
  const t=text[lang]
  const [rows,setRows]=useState(entries)
  const [filter,setFilter]=useState('all')
  const billed=total(rows,'billed'), received=total(rows,'paid')
  const amount=n=>new Intl.NumberFormat(lang==='th'?'th-TH':'en-US',{style:'currency',currency:'THB',maximumFractionDigits:0}).format(n)
  const visible=rows.filter(row=>filter==='all'||getStatus(row)===filter)
  return <article className="s-lab-panel s-payment-lab" id="payment-demo" aria-labelledby="payment-demo-title">
    <p className="s-kicker"><Icon name="ledger"/> DATA / INTERACTIVE DEMO</p>
    <h3 id="payment-demo-title">{t.title}</h3><p>{t.intro}</p>
    <div className="s-payment-metrics" aria-live="polite">
      {[[t.billed,billed],[t.received,received],[t.balance,billed-received]].map(([label,value])=><div key={label}><span>{label}</span><strong>{amount(value)}</strong></div>)}
    </div>
    <div className="s-payment-toolbar"><div className="s-filters" role="group" aria-label={t.status}>
      {['all','paid','partial','unpaid'].map(key=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>setFilter(key)}>{t[key]}</button>)}
    </div><button className="s-text-link" type="button" onClick={()=>{setRows(entries);setFilter('all')}}>{t.reset}</button></div>
    <div className="s-payment-rows" role="list" aria-label={t.id}>
      {visible.map(row=><div className="s-payment-row" role="listitem" key={row.id}>
        <div><strong>{row.id}</strong><span className={'s-payment-status is-'+getStatus(row)}>{t[getStatus(row)]}</span></div>
        <div><small>{t.billed}</small><strong>{amount(row.billed)}</strong></div>
        <div><small>{t.received}</small><strong>{amount(row.paid)}</strong></div>
        <div><small>{t.balance}</small><strong>{amount(row.billed-row.paid)}</strong></div>
        <button type="button" disabled={getStatus(row)==='paid'} onClick={()=>setRows(current=>current.map(item=>item.id===row.id?{...item,paid:item.billed}:item))}>{getStatus(row)==='paid'?t.paid:t.record}</button>
      </div>)}
      {!visible.length && <p role="status">{t.empty}</p>}
    </div>
    <small>{t.demo}</small><button className="s-button s-button-dark" type="button" onClick={()=>onQuote('svc-sheets')}>{t.talk}<Icon name="chat"/></button>
  </article>
}
