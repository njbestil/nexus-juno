import {FileBlob,SpreadsheetFile} from '@oai/artifact-tool'
import fs from 'node:fs/promises'
const file='engineering-playbook/products/explore-nj/uat/UAT-Test-Suite.xlsx',scratch='.tmp/exploreuat/'
const read=async f=>SpreadsheetFile.importXlsx(await FileBlob.load(f))
const wb=await read(file)
console.log((await wb.inspect({kind:'sheet',maxChars:400})).ndjson)
const [a,b,c]=wb.worksheets.items
if(c.getRange('A10').values[0][0])throw Error('occupied')
const rows=[
['Space motion','1. Open on desktop with motion on.\n2. Watch for 30 seconds.','1. Stars twinkle and the galaxy turns slowly.\n2. Five ships move independently with visible engine trails.'],
['Moving targets','1. Type UAT. Select a moving ship.\n2. Choose another role. Submit and return.','1. The correct role appears with the draft.\n2. The draft survives. The assistant answers and the galaxy reopens.'],
['Mobile layout','1. Open at 390 × 844.\n2. Choose QA and rotate the device while typing.','1. All roles are reachable.\n2. Typing remains responsive. The draft and role persist.'],
['Reduced motion','1. Enable reduced motion. Reload.\n2. Select QA, then restore settings.','1. The scene stays still.\n2. QA activates and the input receives focus.'],
['Static fallback','1. Reload without WebGL.\n2. Select DevOps and enter UAT.','1. A static scene and controls appear.\n2. DevOps stays selected and UAT is editable.']]
const ref='Owner request for animated space',date=new Date('2026-12-19')
for(const [i,[n,s,e]] of rows.entries()){
const id=i+9,j=id+1
b.tables.items[0].rows.add(null,[['S'+id,n,'Project Owner',ref,'No issue supplied','Local browser',i<2?'Positive':'Edge','NJ-'+id,date]])
c.tables.items[0].rows.add(null,[['NJ-'+id,'S'+id,s,e,'In Development','Not Ready','Not Tested','Not executed by Project Owner',null,null,'Yes','Yes',1,'UI v1 motion','Local browser','Project Owner','D1',ref,'No issue supplied','QA to verify build, motion settings and assistant availability.',null,date,n]])
c.getRange('J'+j).formulas=[[c.getRange('J9').formulas[0][0].replace(/([A-Z])9\b/g,'$1'+j)]]
}
for(const [sheet,range,dates] of [[b,'A10:I14','I10:I14'],[c,'A10:W14','V10:V14']]){
const fmt=sheet.getRange(range).format
fmt.wrapText=true;fmt.rowHeight=106;fmt.verticalAlignment='center';fmt.font={name:'Helvetica Neue',size:10}
sheet.getRange(dates).setNumberFormat('yyyy-mm-dd')
}
c.getRange('G10:I14').format.fill='#FFF2CC'
wb.recalculate()
const path=scratch+'motion.xlsx'
await(await SpreadsheetFile.exportXlsx(wb)).save(path)
const out=await read(path)
console.log(out.worksheets.getItem('Progress').getRange('B2:B4').values)
for(const [name,range] of [['Test Cases','A10:D14'],['Scenarios','A10:I14']])await fs.writeFile(scratch+name+'.png',new Uint8Array(await(await out.render({sheetName:name,range,scale:.65})).arrayBuffer()))
