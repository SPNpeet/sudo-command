import test from 'node:test'
import assert from 'node:assert/strict'
import { DATA, L10N } from '../src/i18n.js'
for (const lang of ['th','en']) {
  test(`${lang}: application examples use reviewed screenshots or labeled UI reconstructions`,()=>{
    const items = L10N[lang].gallery.items
    for (const [i,file] of [[1,'work-sudochatbot.png'],[2,'work-natee-admin.jpg']]) {assert.equal(items[i].flowOnly,false);assert.equal(items[i].src,`/sudo-command/gallery/${file}`);assert.ok(!items[i].href)}
    for (const [i,file] of [[5,'crew-change-interface.svg'],[7,'payment-tracking-interface.svg']]) {assert.equal(items[i].flowOnly,true);assert.equal(items[i].src,`/sudo-command/gallery/${file}`);assert.ok(!items[i].href)}
  })
  test(`${lang}: project destinations do not expose live systems or source`,()=>{
    assert.ok(L10N[lang].gallery.items.every(item=>!item.href))
    assert.ok(DATA[lang].works.every(item=>!item.href || item.href.startsWith('https://www.facebook.com/')))
  })
}


for (const lang of ["th","en"]) test(lang+": new specialist examples preserve privacy and provenance",()=>{const items=L10N[lang].gallery.items; assert.equal(items.length,11); assert.equal(items[8].src,"/sudo-command/gallery/tded-feed-calculator.png"); assert.equal(items[8].flowOnly,false); for(const [i,file] of [[9,"oceanprice-board-interface.svg"],[10,"sudo-home-admin-interface.svg"]]){assert.equal(items[i].src,"/sudo-command/gallery/"+file);assert.equal(items[i].flowOnly,true);assert.ok(!items[i].href)}})
