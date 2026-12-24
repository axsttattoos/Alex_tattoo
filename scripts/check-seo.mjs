import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = new URL('../dist/alex-tattoo/browser/', import.meta.url);
const base = 'https://axst.se/';
const pages = [['','en/'],['galleri/','en/gallery/'],['kontakt/','en/contact/'],['gdpr/','en/privacy/']];
const sitemap = await readFile(new URL('sitemap.xml',root),'utf8');
for (const pair of pages) {
  for (const [i,path] of pair.entries()) {
    const html = await readFile(new URL(path+'index.html',root),'utf8');
    assert.match(html,new RegExp('<html[^>]*lang="'+(i?'en':'sv')+'"'));
    assert.ok(html.includes('href="'+base+path+'"'),'Missing canonical '+path);
    for(const peer of pair) assert.ok(html.includes('href="'+base+peer+'"'),'Missing language alternate '+peer);
    assert.ok(sitemap.includes('<loc>'+base+path+'</loc>'),'Missing sitemap URL '+path);
    assert.match(html,/<title>[^<]+<\/title>/);
    assert.match(html,/<h1[ >]/);
    for(const script of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(script[1]);
    if (path.includes('gallery') || path==='galleri/') assert.match(html, /<img[^>]*src="https:\/\/res\.cloudinary\.com\//,'Missing original gallery images: '+path);
  }
}
assert.match(sitemap,/<image:image>/,'Missing image sitemap entries');
console.log('SEO checks passed for all eight prerendered pages and gallery images.');
const styles = [...sitemap.matchAll(/<url>\s*<loc>https:\/\/axst\.se\/((?:galleri|en\/gallery)\/[^<]+)<\/loc>([\s\S]*?)<\/url>/g)];
assert.equal(styles.length,18,'Expected nine bilingual portfolio collections');
for(const [_,path,block] of styles) {
  const html = await readFile(new URL(path+'index.html',root),'utf8');
  assert.match(html,new RegExp('<html[^>]*lang="'+(path.startsWith('en/')?'en':'sv')+'"'));
  assert.ok(html.includes('href="'+base+path+'"'));
  assert.equal([...html.matchAll(/<h1[ >]/g)].length,1,'Expected one H1: '+path);
  for(const [_,href] of block.matchAll(/<xhtml:link[^>]*href="([^"]+)"/g)) assert.ok(html.includes('href="'+href+'"'));
  const images = [...block.matchAll(/<image:image>/g)].length;
  assert.ok(images>=3,'Insufficient portfolio examples: '+path);
  assert.equal([...html.matchAll(/<img[^>]*src="https:\/\/res\.cloudinary\.com\//g)].length,images,'Portfolio count mismatch: '+path);
}
console.log('SEO checks passed for all 18 bilingual style pages.');
