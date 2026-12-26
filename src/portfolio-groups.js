// Shared, explicit categorization of the 15 existing portfolio entries.
// Numbers match DATA.*.works and public #project-N bookmarks; never reorder IDs.
export const PORTFOLIO_GROUPS = [
  {id:'websites', icon:'web', projects:[1,2,5,11,13], cover:0, th:['เว็บไซต์และอีคอมเมิร์ซ','สร้างหน้าร้านออนไลน์ให้ลูกค้าเข้าใจสินค้าและติดต่อได้ง่าย'], en:['Websites & commerce','Online experiences that explain your offer and make enquiries easier.']},
  {id:'systems', icon:'layers', projects:[3,4,6,7,8,10], cover:5, th:['เว็บแอปและระบบธุรกิจ','จัดการเอกสาร สถานะงาน ออเดอร์ และข้อมูลสำหรับทีม'], en:['Web apps & business systems','Documents, job status, orders and data for operational teams.']},
  {id:'marketing', icon:'marketing', projects:[12,14,15], cover:4, th:['การตลาดและช่องทางลูกค้า','เว็บไซต์ SEO, Google Ads และ LINE OA ที่วัดผลได้'], en:['Marketing & customer channels','Website SEO, paid search and LINE OA with measurable workflows.']},
  {id:'motion', icon:'play', projects:[9], cover:null, th:['วิดีโอและงานอัตโนมัติ','เชื่อม LINE, n8n และขั้นตอนผลิตวิดีโอที่เผยแพร่จริง'], en:['Motion & automation','LINE, n8n and production workflows shown through published reels.']},
]
export const SERVICE_GROUPS = [
  {id:'grow',icon:'web',slugs:['website','seo','ads'], th:['หน้าร้านและการเติบโต','ให้ลูกค้าหาเจอ เข้าใจ และทักมาคุย'],en:['Digital presence & growth','Help customers discover, understand and contact you.']},
  {id:'operate',icon:'layers',slugs:['web-app-automation','google-sheets-excel'],th:['ระบบและข้อมูลธุรกิจ','ลดการกรอกซ้ำ ให้ทีมเห็นสถานะเดียวกัน'],en:['Business systems & data','Less duplicate work, clearer shared information.']},
  {id:'connect',icon:'grid',slugs:['line-oa','n8n-automation'],th:['LINE และระบบอัตโนมัติ','เชื่อมเครื่องมือและทำงานต่อได้เป็นขั้นตอน'],en:['Connected workflows','Connect tools and move work forward automatically.']},
  {id:'ai',icon:'shield',slugs:['ai-readiness','ai-governance'],th:['AI และธรรมาภิบาลข้อมูล','ใช้ AI ให้เหมาะกับข้อมูลและความเสี่ยงของทีม'],en:['AI & information governance','Adopt AI responsibly around your team’s real data.']},
]
export const portfolioPage = (base,lang,group='') => base+(lang==='en'?'en/':'')+'portfolio/'+(group?group+'/':'')
