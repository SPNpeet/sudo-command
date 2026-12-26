import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, cp, rename, appendFile, rm, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve, join, dirname } from 'node:path'
import { spawnSync } from 'node:child_process'
const script = resolve('scripts/security.mjs')
async function fixture(change) {
  const tempRoot = resolve(tmpdir())
  const dir = await mkdtemp(join(tempRoot,'sudo-artifact-test-'))
  if (dirname(resolve(dir)) !== tempRoot) throw new Error('Unsafe cleanup path')
  try {
    await cp(resolve('dist'),join(dir,'dist'),{recursive:true})
    await change(join(dir,'dist'))
    return spawnSync(process.execPath,[script,'check'],{cwd:dir,encoding:'utf8'})
  } finally {
    await rm(dir,{recursive:true,force:true})
  }
}
test('unchanged built release verifies',async()=>assert.equal((await fixture(async()=>{})).status,0))
test('missing required page fails even when page count stays the same',async()=>{
  const r=await fixture(dir=>rename(join(dir,'privacy.html'),join(dir,'extra.html')))
  assert.notEqual(r.status,0);assert.match(r.stderr,/Missing required page/)
})
test('changed artifact fails integrity verification',async()=>{
  const r=await fixture(dir=>appendFile(join(dir,'theme.js'),'\n// unexpected change'))
  assert.notEqual(r.status,0);assert.match(r.stderr,/manifest does not match/)
})

test('all service pages link directly to the preselected project brief',async()=>{
  for(const lang of ['th','en']) for(const slug of ['website','web-app-automation','line-oa','n8n-automation','google-sheets-excel','ads','seo','ai-readiness','ai-governance']) {
    const page=await readFile(join('dist', ...(lang==='en'?['en']:[]), 'services', slug,'index.html'),'utf8')
    assert.match(page,/\?service=[^"']+(?:&amp;|&)lang=(th|en)#project-brief/)
  }
  assert.match(await readFile('src/Studio.jsx','utf8'),/id="project-brief" tabIndex=\{-1\}/)
})

test('public service detail pages have complete sharing metadata and bilingual Service schema',async()=>{
  for(const lang of ['th','en']) for(const slug of ['website','web-app-automation','line-oa','n8n-automation','google-sheets-excel','ads','seo','ai-readiness','ai-governance']) {
    const page=await readFile(join('dist', ...(lang==='en'?['en']:[]), 'services', slug,'index.html'),'utf8')
    for(const field of ['og:site_name','og:image:width','og:image:height','og:image:alt','twitter:card','twitter:title','twitter:description','twitter:image']) assert.equal((page.match(new RegExp('(?:name|property)="'+field+'"','g'))||[]).length,1,field)
    const graph=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']
    const schema=graph.find(e=>e['@type']==='Service')
    assert.ok(schema?.name && schema.description && schema.url.endsWith('/services/'+slug+'/'))
  }
  const home=await readFile('dist/index.html','utf8')
  assert.match(home,/href="[^"]*en\/portfolio\/"/)
  assert.match(home,/href="[^"]*en\/services\/website\/"/)
})

test('website starting price stays consistent in Thai, English and service metadata', async()=>{
  for(const lang of ['th','en']) {
    const page=await readFile(join('dist', ...(lang==='en'?['en']:[]), 'services','website','index.html'),'utf8')
    assert.match(page,/2,500/)
    assert.match(page,/50,000\+/)
    assert.doesNotMatch(page,/15,000[–-]50,000/)
    const graph=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']
    const schema=graph.find(e=>e['@type']==='Service')
    assert.equal(schema.offers.price,2500)
    assert.equal(schema.offers.priceCurrency,'THB')
    assert.equal(schema.offers.highPrice,undefined)
  }
  const home=await readFile('dist/index.html','utf8')
  assert.match(home,/2,500/)
  assert.match(home,/"price"\s*:\s*2500/)
})

test('portfolio hub retains all 15 deep links and four bilingual category destinations', async()=>{
  const {PORTFOLIO_GROUPS}=await import('../src/portfolio-groups.js')
  assert.deepEqual(PORTFOLIO_GROUPS.flatMap(g=>g.projects).sort((a,b)=>a-b),Array.from({length:15},(_,i)=>i+1))
  for(const lang of ['th','en']){
    const prefix=lang==='en'?['en']:[]
    const hub=await readFile(join('dist',...prefix,'portfolio','index.html'),'utf8')
    for(const group of PORTFOLIO_GROUPS){
      const detail=await readFile(join('dist',...prefix,'portfolio',group.id,'index.html'),'utf8')
      for(const n of group.projects){
        assert.equal((hub.match(new RegExp('id="project-'+n+'"','g'))||[]).length,1)
        assert.match(hub,new RegExp('portfolio/'+group.id+'/#project-'+n+'"'))
        assert.equal((detail.match(new RegExp('id="project-'+n+'"','g'))||[]).length,1)
      }
    }
    assert.match(hub,/id="screenshots"/)
    assert.match(hub,/id="automation-video"/)
    const motion=await readFile(join('dist',...prefix,'portfolio','motion','index.html'),'utf8')
    const {REELS,ASTRO_REELS}=await import('../src/reels.js')
    for(const reel of [...REELS,...ASTRO_REELS]) assert.ok(motion.includes('href="'+reel.href+'"'))
    assert.match(motion,/id="astro-trader"/)
    assert.match(motion,/id="truck-reels"/)
  }
})
