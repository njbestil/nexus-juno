import {FileBlob,SpreadsheetFile} from '@oai/artifact-tool'
import fs from 'node:fs/promises'
const file='engineering-playbook/products/explore-nj/uat/UAT-Test-Suite.xlsx',scratch='.tmp/exploreuat/'
const read=async f=>SpreadsheetFile.importXlsx(await FileBlob.load(f))
const wb=await read(file)
console.log((await wb.inspect({kind:'sheet',maxChars:400})).ndjson)
const [a,b,c]=wb.worksheets.items
if(c.getRange('A15').values[0][0])throw Error('occupied')
const rows=[
['Galaxy depth','1. Compare the desktop at launch, 10 and 30 seconds.\n2. Follow an arm over several minutes.','1. Warm core, cool dust and stars at different depths remain visible.\n2. Arms turn slowly within a stable tilted plane.'],
['Flight direction','1. Compare ship silhouettes.\n2. Follow two ships through a turn.','1. Each role has a distinct ship.\n2. Noses lead, colored tails curve behind and fade. Paths change smoothly.'],
['Label tracking','1. Track two labels while ships turn.\n2. Check small screens by tapping a ship.','1. Labels stay upright near the correct ship, clear of controls.\n2. The chosen role remains identifiable.'],
['Camera movement','1. Move the pointer across the sky.\n2. Leave the viewport.','1. Foreground stars shift more than distant ones. Controls stay fixed.\n2. The camera eases back to center.'],
['Hover and release','1. Hover over a ship and select it.\n2. Clear the selection. Repeat by keyboard.','1. The ship slows and brightens. Other ships continue.\n2. Normal movement and framing return. Keyboard selection works.'],
['Assistant activity','1. Hover, select and type UAT.\n2. Submit once and return after the answer.','1. No answer starts before submission.\n2. One request produces one answer. Returning restores idle flight.'],
['Responsive scene','1. Compare 1920 × 1080, 1440 × 900 and 1366 × 768.\n2. Type at 768 × 1024 and 390 × 844.','1. The galaxy remains the focus without blocking the heading or input.\n2. Typing stays responsive and roles remain reachable.']]
const ref='Universe brief §19',date=new Date('2026-12-19')
for(const [i,[n,s,e]] of rows.entries()){
const id=i+14,j=id+1
b.tables.items[0].rows.add(null,[['S'+id,n,'Project Owner',ref,'No issue supplied','Local browser',i<2?'Positive':'Edge','NJ-'+id,date]])
c.tables.items[0].rows.add(null,[['NJ-'+id,'S'+id,s,e,'In Development','Not Ready','Not Tested','Not executed by Project Owner',null,null,'Yes','Yes',1,'UI v1 motion','Local browser','Project Owner','D1',ref,'No issue supplied','QA to verify build, motion settings and assistant availability.',null,date,n]])
c.getRange('J'+j).formulas=[[c.getRange('J9').formulas[0][0].replace(/([A-Z])9\b/g,'$1'+j)]]
}
for(const [sheet,range,dates] of [[b,'A15:I21','I15:I21'],[c,'A15:W21','V15:V21']]){
const fmt=sheet.getRange(range).format
fmt.wrapText=true;fmt.rowHeight=106;fmt.verticalAlignment='center';fmt.font={name:'Helvetica Neue',size:10}
sheet.getRange(dates).setNumberFormat('yyyy-mm-dd')
}
c.getRange('G15:I21').format.fill='#FFF2CC'
if(c.getRange('G14').values[0][0]==='Not Tested'&&!c.getRange('I14').values[0][0]){
c.getRange('C14').values=[['1. Open with canvas rendering disabled.\n2. Select DevOps and enter UAT.']]
c.getRange('M14').values=[[2]]
}
wb.recalculate()
const path=scratch+'universe.xlsx'
await(await SpreadsheetFile.exportXlsx(wb)).save(path)
const out=await read(path)
console.log(out.worksheets.getItem('Progress').getRange('B2:B4').values)
for(const [name,range] of [['Test Cases','A15:D21'],['Scenarios','A15:I21']])await fs.writeFile(scratch+name+'.png',new Uint8Array(await(await out.render({sheetName:name,range,scale:.65})).arrayBuffer()))

