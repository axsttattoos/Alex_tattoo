import { readFile,writeFile } from 'node:fs/promises';
import ts from 'typescript';
const root = new URL('../',import.meta.url);
const data = async path => {
  const src = await readFile(new URL(path,root),'utf8');
  const js = ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
  return import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
};
const {TATTOO_STYLES,stylePath,matchesStyle} = await data('src/app/data/tattoo-styles.ts');
const {PORTFOLIO_SEO} = await data('src/app/data/portfolio-seo.ts');
const {GALLERY_SNAPSHOT} = await data('src/app/data/gallery-snapshot.ts');
const sitemap = new URL('public/sitemap.xml',root);
let xml = await readFile(sitemap,'utf8');
xml = xml.replace(/  <url>\s*<loc>https:\/\/axst\.se\/(?:galleri|en\/gallery)\/[^<]+<\/loc>[\s\S]*?<\/url>\n/g,'');
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const base='https://axst.se';
const blocks=[];
for(const style of TATTOO_STYLES){
  const items = GALLERY_SNAPSHOT.filter(x=>PORTFOLIO_SEO[x.publicId]?.url===(x.fullUrl||x.url) && matchesStyle(style,PORTFOLIO_SEO[x.publicId].terms));
  if(items.length<3) throw new Error('Insufficient actual examples: '+style.id);
  const links = Object.fromEntries(['sv','en'].map(lang=>[lang,base+stylePath(style,lang)+'/']));
  for(const lang of ['sv','en']) {
    blocks.push('  <url>\n    <loc>'+links[lang]+'</loc>\n'+['sv','en','x-default'].map(l=>'    <xhtml:link rel="alternate" hreflang="'+l+'" href="'+links[l==='x-default'?'sv':l]+'"/>').join('\n')+'\n'+items.map(x=>'    <image:image><image:loc>'+esc(x.fullUrl||x.url)+'</image:loc></image:image>').join('\n')+'\n  </url>');
  }
  console.log(style.id+': '+items.length+' original photos');
}
await writeFile(sitemap,xml.replace('</urlset>',blocks.join('\n')+'\n</urlset>'));
