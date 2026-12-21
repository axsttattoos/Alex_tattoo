// Run during the build so the prerender can include original portfolio photos.
// On failure keep the last valid snapshot; no fabricated data is generated.
import { readFile, writeFile } from 'node:fs/promises';
const output = new URL('../src/app/data/gallery-snapshot.ts', import.meta.url);
const endpoint = 'https://axst.se/api/gallery';
const sitemap = new URL('../public/sitemap.xml', import.meta.url);
const escapeXml = value => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function validUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && u.hostname === 'res.cloudinary.com';
  } catch { return false; }
}
try {
  const response = await fetch(endpoint, {signal: AbortSignal.timeout(10000), headers: {Accept:'application/json'}});
  if (!response.ok) throw new Error('HTTP '+response.status);
  const data = await response.json();
  const raw = Array.isArray(data) ? data : data.items;
  if (!Array.isArray(raw)) throw new Error('Unexpected gallery response');
  const items = raw.filter(item => item && typeof item.publicId === 'string' && validUrl(item.url)).map(item => ({
      publicId: item.publicId, url:item.url, fullUrl:validUrl(item.fullUrl)?item.fullUrl:item.url,
      title: typeof item.title === 'string'?item.title:'',
      description:typeof item.description==='string'?item.description:'',
      category:typeof item.category==='string'?item.category:'',
      createdAt:typeof item.createdAt==='string'?item.createdAt:'',
      tags:Array.isArray(item.tags)?item.tags.filter(tag=>typeof tag==='string'):[]
  }));
  if (!items.length) throw new Error('No valid gallery photos');
  await writeFile(output,"import { CloudinaryItem } from '../models/sheets.model';\nexport const GALLERY_SNAPSHOT: CloudinaryItem[] = "+JSON.stringify(items,null,2)+";\n");
  const xml = await readFile(sitemap, 'utf8');
  const withNamespace = xml.includes('xmlns:image=') ? xml : xml.replace('<urlset ', '<urlset xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" ');
  const imageEntries = [...new Set(items.map(item => item.fullUrl))].map(url => '    <image:image><image:loc>'+escapeXml(url)+'</image:loc></image:image>').join('\n');
  const updated = withNamespace.replace(/<url>[\s\S]*?<\/url>/g, block => {
    if (!block.includes('<loc>https://axst.se/galleri/</loc>') && !block.includes('<loc>https://axst.se/en/gallery/</loc>')) return block;
    return block.replace(/ *<image:image>[\s\S]*?<\/image:image>\n?/g, '').replace('  </url>', imageEntries+'\n  </url>');
  });
  await writeFile(sitemap, updated);
  console.log('Prepared '+items.length+' original portfolio images.');
} catch (error) {
  const saved = await readFile(output,'utf8');
  if (saved.includes('= [];')) console.warn('Gallery snapshot unavailable; initial HTML may be empty. Verify before deployment.');
  else console.warn('Gallery snapshot refresh failed; retaining previous snapshot.');
  console.warn(error.message);
}
