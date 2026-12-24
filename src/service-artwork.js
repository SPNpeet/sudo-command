// Generated photographic illustrations, never customer screenshots or result evidence.
export const SERVICE_ART = {
  planning: { th: 'ภาพประกอบการวางแผน ทบทวนแบบ และพัฒนาโครงการ', en: 'Project planning, design review and implementation' },
  brief: { th: 'ภาพประกอบการเตรียมโจทย์และขอบเขตโครงการ', en: 'Preparing a project brief and scope' },
  website: { th:'ภาพประกอบการออกแบบเว็บไซต์บนคอมพิวเตอร์และมือถือ', en:'Website design on a laptop and mobile phone' },
  seo: { th:'ภาพประกอบการวางแผนเนื้อหาและการค้นหาเว็บไซต์', en:'Website content planning and organic search' },
  ads: { th:'ภาพประกอบการวางแผนแคมเปญและชิ้นงานโฆษณา', en:'Advertising campaign and creative planning' },
  line: { th:'ภาพประกอบการสนทนากับลูกค้าและจัดการคำสั่งซื้อ', en:'Customer conversations and order management' },
  automation: { th:'ภาพประกอบการเชื่อมขั้นตอนงานและการตั้งเวลาทำงาน', en:'Connected workflows and scheduled operations' },
  sheets: { th:'ภาพประกอบการจัดข้อมูลและรายงานด้วยสเปรดชีต', en:'Spreadsheet data management and reporting' },
  ai: { th:'ภาพประกอบการวางแผนใช้ AI ร่วมกับข้อมูลขององค์กร', en:'Planning AI use with organizational data' },
  governance: { th:'ภาพประกอบการทบทวนสิทธิ์ นโยบาย และการดูแลข้อมูล', en:'Reviewing access, policy and data governance' },
}
export const SERVICE_ART_KEYS = {
  'svc-web':'website', 'svc-ads':'ads', 'svc-line':'line', 'svc-auto':'automation',
  'svc-sheets':'sheets', 'svc-readiness':'ai', 'svc-dpo':'governance',
  website:'website', seo:'seo', ads:'ads', 'line-oa':'line',
  'google-sheets-excel':'sheets', 'web-app-automation':'automation', 'n8n-automation':'automation', 'ai-readiness':'ai', 'ai-governance':'governance',
}
export const artworkSrc = (key, width = 800) => `/sudo-command/illustrations/service-${key}-${width}.webp`
