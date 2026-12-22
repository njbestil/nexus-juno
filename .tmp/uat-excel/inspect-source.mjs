import fs from 'node:fs/promises';
const root='D:/Developer/nexus-juno/engineering-playbook/products/b2b-portal/uat';
const names=(await fs.readdir(root+'/test-cases')).filter(x=>x.endsWith('.md'));
let distribution={};
for (const n of names){const s=await fs.readFile(root+'/test-cases/'+n,'utf8');const p=s.match(/\*\*Provider \/ environment:\*\* (.*)/)?.[1];distribution[p]=(distribution[p]||0)+1;}
console.log(JSON.stringify({cases:names.length,distribution},null,2));
