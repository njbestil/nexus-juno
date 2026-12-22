import fs from 'node:fs/promises';
import {Workbook, SpreadsheetFile, FileBlob} from '@oai/artifact-tool';
const root='D:/Developer/nexus-juno/engineering-playbook/products/b2b-portal/uat';
const work='D:/Developer/nexus-juno/.tmp/uat-excel';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(root+'/UAT-Test-Suite.xlsx'));
const sh=w.worksheets.getItem('Test Cases');
const keys=sh.getRange('T6:T95').values.map(([v])=>[String(v).startsWith('B2B-SCENARIO-')?v:'B2B-SCENARIO-'+v]);
sh.getRange('T6:T95').values=keys;
const history=w.worksheets.getItem('Execution History');
history.getRange('S6:S505').formulas=Array.from({length:500},(_,i)=>{const r=i+6;return [`=IF(AND(A${r}<>"",B${r}<>"",ISNUMBER(C${r}),D${r}<>"",E${r}<>"",F${r}<>"",ISNUMBER(G${r}),G${r}>0,H${r}<>"",I${r}<>"",Q${r}<>"",O${r}="Yes",P${r}="No"),"Yes","No")`];});
w.recalculate();
const errors=await w.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:10},maxChars:1000});console.log(errors.ndjson);
for(const [name,range]of [['Test Cases','K5:N6'],['Test Cases','T5:Y6'],['Scenarios','A2:D6'],['Progress','A2:C20'],['Test Data','A2:D10']]){
 const b=await w.render({sheetName:name,range,scale:1,format:'png'});await fs.writeFile(work+'/previews/final-'+name.replaceAll(' ','-')+'-'+range.replace(':','-')+'.png',new Uint8Array(await b.arrayBuffer()));
}
await (await SpreadsheetFile.exportXlsx(w)).save(root+'/UAT-Test-Suite.xlsx');
const sidecar=root+'/UAT-Test-Suite.xlsx.inspect.ndjson';
try{await fs.rename(sidecar,work+'/workbook-inspect.ndjson');}catch(e){if(e.code!=='ENOENT')throw e;}
console.log('Final workbook exported.');
