'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const ignored = new Set(['.git','node_modules','dist','build','coverage','.next']);
const textExtensions = new Set(['.md','.html','.js','.css','.json','.yml','.yaml','.txt','.ts','.tsx','.xml','.svg']);
const needles = [
  { id:'obsolete_workspace_codex_url', value:['workspace.fao.org','sites','codex','Standards','CXC'].join('/'), note:'Superseded workspace URL; classify each hit as active, historical or corrective warning.' },
  { id:'obsolete_codex_pdf_name', value:['CXC','001e.pdf'].join('_'), note:'Superseded PDF filename; inspect source and context.' },
  { id:'codex_rome_2023_doi', value:['10.4060','cc6125en'].join('/'), note:'Canonical DOI reference; not a defect by itself.' },
  { id:'codex_standard_identifier', value:'CXC'+' 1'+'-1969', note:'Codex identifier; determine whether it is a valid metadata reference or an obsolete locator.' },
  { id:'suspect_section_19_11_3', value:'19.11'+'.'+'3', note:'Suspect locator requiring comparison with Rome 2023 source.' }
];
const files = [];
const errors = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const absolute = path.join(dir,entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.isFile() && textExtensions.has(path.extname(entry.name).toLowerCase())) files.push(absolute);
  }
}
walk(root);
const occurrences = [];
let scanned = 0;
for (const file of files.sort()) {
  const relative = path.relative(root,file).split(path.sep).join('/');
  try {
    const buffer = fs.readFileSync(file);
    if (buffer.includes(0)) continue;
    const content = new TextDecoder('utf-8',{fatal:true}).decode(buffer);
    scanned++;
    const lines = content.split(/\r?\n/);
    for (let index=0; index<lines.length; index++) {
      for (const needle of needles) {
        if (lines[index].includes(needle.value)) {
          const pathClass = relative.startsWith('docs/consulting/') && !relative.startsWith('docs/consulting/rebuild/')
            ? 'product-facing-or-runtime'
            : relative.includes('/rebuild/') || /C1[0-9]{2}|CYCLE|CONTINUITY|OPERATING_BOARD/i.test(relative)
              ? 'historical-or-governance-record'
              : relative.startsWith('projects/') ? 'project-artifact' : 'other';
          occurrences.push({path:relative,line:index+1,term:needle.id,classificationHint:pathClass,context:lines[index].trim().slice(0,700),reviewNote:needle.note});
        }
      }
    }
  } catch (error) {
    errors.push({path:relative,error:String(error)});
  }
}
const report = {
  generatedAt:new Date().toISOString(),
  commit:process.env.GITHUB_SHA||'local-unpinned',
  branch:process.env.GITHUB_REF_NAME||'local',
  method:'Recursive whole-repository scan of current Cycle 170 checkout, including governance closeout records, across text-like files by extension; UTF-8 decode; line-level matching.',
  filesDiscovered:files.length,
  textFilesScanned:scanned,
  readErrors:errors.length,
  patterns:needles.map(x=>({id:x.id,pattern:x.value})),
  occurrenceCount:occurrences.length,
  occurrences,
  errors,
  limits:['This is lexical occurrence detection, not semantic source-to-sink analysis.','Path classification is only a review hint; every occurrence needs human classification.','Does not inspect deployed Pages runtime, browser caches, user LocalStorage or external copies.','Binary/non-text assets are not searched.']
};
fs.mkdirSync(path.join(root,'artifacts'),{recursive:true});
fs.writeFileSync(path.join(root,'artifacts','d19-repository-scan.json'),JSON.stringify(report,null,2)+'\n');
console.log('D19 full repository text scan:',JSON.stringify({commit:report.commit,filesDiscovered:report.filesDiscovered,textFilesScanned:report.textFilesScanned,readErrors:report.readErrors,occurrenceCount:report.occurrenceCount,counts:Object.fromEntries(needles.map(n=>[n.id,occurrences.filter(o=>o.term===n.id).length]))}));
if (errors.length) process.exitCode=1;
