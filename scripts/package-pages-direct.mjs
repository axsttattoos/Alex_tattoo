// Preserve the existing Pages contact function for dashboard direct uploads.
// The production domain's separately deployed /api/* Worker is not changed.
import fs from 'node:fs/promises';
import ts from 'typescript';
const root = new URL('../dist/alex-tattoo/browser/', import.meta.url);
const source = await fs.readFile(new URL('../functions/api/contact.ts', import.meta.url), 'utf8');
const output = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const handler = `\nexport default { async fetch(request, env) {\n  const path = new URL(request.url).pathname;\n  if (path === '/api/contact') {\n    if (request.method === 'OPTIONS') return onRequestOptions({request, env, params:{}});\n    if (request.method === 'POST') return onRequestPost({request, env, params:{}});\n  }\n  return env.ASSETS.fetch(request);\n}};\n`;
await fs.writeFile(new URL('_worker.js',root), output + handler);
await fs.writeFile(new URL('_routes.json',root), JSON.stringify({version:1,include:['/api/contact'],exclude:[]})+'\n');
console.log('Packaged original Pages contact handler for direct upload.');
