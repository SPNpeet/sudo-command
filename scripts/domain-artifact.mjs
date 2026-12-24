
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises'
import { join, relative, dirname } from 'node:path'
const root='dist'
const domain='https://sudocommand.com/'
const old='https://spnpeet.github.io/sudo-command/'
async function walk(dir) {
  return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]))).flat()
}
if(process.env.SITE_CUSTOM_DOMAIN === '1'){
  const files=await walk(root)
  for(const file of files){
    if(!/\.(?:html|js|css|xml|txt|json|svg|webmanifest)$/.test(file)) continue
    const value=await readFile(file,'utf8')
    const migrated=value.replaceAll(old,domain).replace(/(^|[^A-Za-z0-9_./:-])\/sudo-command\//g,'$1/')
    if(migrated!==value)await writeFile(file,migrated,'utf8')
  }
  // Maintain explicit legacy path bookmarks without duplicating the site or its asset files.
  for(const file of files.filter(f=>f.endsWith('.html')&&!f.endsWith('404.html'))){
    const path=relative(root,file).replaceAll('\\','/')
    const target='/'+path.replace(/index\.html$/,'')
    const alias=join(root,'sudo-command',path)
    await mkdir(dirname(alias),{recursive:true})
    await writeFile(alias,'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url='+target+'"><link rel="canonical" href="'+domain+target.slice(1)+'"><title>Moved | Sudo Command</title></head><body><p>This page has moved. <a href="'+target+'">Open the new page</a>.</p></body></html>')
  }
  console.log('Prepared root domain artifact with legacy page redirects.')
}
