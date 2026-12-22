import {Workbook,SpreadsheetFile,FileBlob} from '@oai/artifact-tool'
import fs from 'node:fs/promises'
const wb=Workbook.create(), date=new Date('2026-12-19'), names=['Instructions','Scenarios','Test Cases','Test Data','Execution History','Defects','Progress']
const sheets=names.map(n=>wb.worksheets.add(n))
function tab(i,headers,data,widths=[]){
 const s=sheets[i],h=headers.split('|'),r=s.getRangeByIndexes(0,0,data.length+1,h.length)
 r.values=[h,...data];s.tables.add(r,true,'Explore'+names[i].replaceAll(' ',''))
 r.format.wrapText=true;r.format.verticalAlignment='center';r.format.rowHeight=i===2?86:50
 r.format.font={name:'Helvetica Neue',size:10}
 h.forEach((_,j)=>s.getCell(0,j).format.columnWidth=widths[j]||24)
 r.getRow(0).format={fill:'#172452',font:{bold:true,color:'#FFFFFF',size:10},rowHeight:36}
 s.freezePanes.freezeRows(1);s.freezePanes.freezeColumns(1);return s
}
tab(0,'Explore Nexus Juno|Owner acceptance guide',[
['Scope','njbestil/nexus-juno • UI v1. QA maintains cases. The local browser build and safe inputs await verification.'],
['Prepare','Open the local app in a fresh browser tab. Filter Test Cases to Ready for UAT. Follow each numbered step. Close the tab after testing.'],
['Status','Development tracks coding. Readiness tracks availability. Blocked requires help. Requires Retesting invalidates the old result. Only the Project Owner assigns human results.'],
['Record','Append a unique run in Execution History. Copy the latest run ID, observations and result to the yellow case cells. Link corrections and retests to earlier runs.'],
['Changes','After a revision change, mark previous runs for retesting. Record invalidation in history. Link any blocking issue on Defects.'],
['Extend','Insert a table row up to row 100. Copy the previous case format, validation and current result formula. Assign a fresh ID and clear run fields. Set Not Tested.'],
['Final approval','Pending. Project Owner records decision, date, build, scope and run IDs here after mandatory passes and defect review.']
],[28,90])
const rows=[
['Landing page','1. Open at 1672 × 941.\n2. Compare with ui-reference.png.','1. Galaxy and heading are centered.\n2. Five ships, role labels and question bar remain visible.'],
['Role selection','1. Select each ship.\n2. Choose a different role using its label.','1. The selected role appears and the input gains focus.\n2. Only the new role stays selected.'],
['Draft preservation','1. Type UAT and select QA.\n2. Switch to DevOps and remove it.','1. The draft remains visible.\n2. The text survives both changes and the role clears.'],
['Help','1. Open information.\n2. Close it.','1. Guidance explains roles and available sources.\n2. The galaxy is usable again.'],
['Local search','1. Submit UAT with Enter.\n2. Search for project manager with the arrow.','1. Relevant playbook content appears.\n2. Results reflect the new topic.'],
['Empty input','1. Enter spaces only.\n2. Try to submit.','1. Input stays editable.\n2. No empty question is submitted.'],
['Mobile','1. Open at 390 × 844.\n2. Focus the question field.','1. All five roles are reachable without horizontal scrolling.\n2. The keyboard leaves the draft accessible.'],
['Keyboard','1. Tab through roles.\n2. Use Enter to select QA.','1. Focus is always visible.\n2. QA activates and the input receives focus.']]
const owner='Project Owner',build='UI v1',env='Local browser',ref='Explore NJ ui.md',issue='No issue supplied'
tab(1,'Scenario ID|Workflow|Role|Requirement|Issue|Dependency|Path|Case ID|Updated',rows.map(([n],i)=>['S'+(i+1),n,owner,ref,issue,env,i===5?'Negative':i>5?'Edge':'Positive','NJ-'+(i+1),date])).getRange('I2:I9').setNumberFormat('yyyy-mm-dd')
const s=tab(2,'Case ID|Scenario|Steps|Expected results|Development Status|UAT Readiness Status|UAT Result|Actual result|Latest run ID|Current result|Active|Mandatory|Revision|Build|Provider and environment|Role|Test data|Requirement|GitHub issue|QA evidence and prerequisites|Remarks or defect|Last updated|Feature',rows.map(([n,a,b],i)=>['NJ-'+(i+1),'S'+(i+1),a,b,'In Development','Not Ready','Not Tested','Not executed by Project Owner',null,null,'Yes','Yes',1,build,env,owner,'D1',ref,issue,'QA must verify the local build and data before testing.',null,date,n]),[17,17,38,45])
s.getRange('V2:V9').setNumberFormat('yyyy-mm-dd')
s.getRange('G2:I9').format.fill='#FFF2CC'
for(let [c,values] of Object.entries({E:['Not Started','In Development','In QA','Completed'],F:['Not Ready','Ready for UAT','Blocked','Requires Retesting'],G:['Not Tested','Passed','Failed']})){
 let r=s.getRange(c+'2:'+c+'100');r.dataValidation={rule:{type:'list',values}}
 if(c!=='E')for(let v of values.slice(1))r.conditionalFormats.add('containsText',{text:v,format:{fill:['Ready for UAT','Passed'].includes(v)?'#BBF7D0':'#FECACA'}})
}
tab(3,'Dataset|Role|Input|Setup|Cleanup|Availability',[['D1',owner,'UAT, project manager, spaces','Fresh tab with local playbook. No account.','Close the tab','QA verification pending']])
tab(4,'Run ID|Case ID|Revision|Build|Provider and environment|Tester|Date and zone|Result|Step actuals|Observations|Evidence and defects|Prior run ID',[Array(12).fill(null)])
tab(5,'GitHub issue|Case ID|Run ID|Observation|Impact|Blocking|Owner|Resolution|Retest evidence',[Array(9).fill(null)])
const hist=c=>"'Execution History'!"+c+"$2:"+c+"$100"
for(let j=2;j<=9;j++)s.getRange('J'+j).formulas=[['=IF(AND(I'+j+'<>"",F'+j+'<>"Requires Retesting",COUNTIFS('+['I','A','M','N','O','<>','<>','G'].map((c,k)=>hist('ABCDEFGH'[k])+','+(c==='<>‘' || c==='<>'?'"<>"':c+j)).join(',')+')=1),G'+j+',"Not Tested")']]
const count=(...args)=>'=COUNTIFS('+['K','Yes',...args].map((v,i)=>i%2?'"'+v+'"':"'Test Cases'!"+v+'2:'+v+'100').join(',')+')'
const p=tab(6,'UI v1 local browser|Status',['Active cases','Ready','Not yet ready','Blocked','Requires retesting','Current passes','Current failures','Mandatory cases','Mandatory passes','Readiness','Execution','Acceptance','Final approval','Last updated','Outstanding checks'].map((n,i)=>[n,i===13?date:i===14?'Local QA pending':null]),[35,65])
p.getRange('B2:B14').formulas=[count(),count('F','Ready for UAT'),'=B2-B3',count('F','Blocked'),count('F','Requires Retesting'),count('J','Passed'),count('J','Failed'),count('L','Yes'),count('L','Yes','J','Passed'),'=IF(B2=0,"N/A",B3/B2)','=IF(B2=0,"N/A",(B7+B8)/B2)','=IF(B9=0,"N/A",B10/B9)','=Instructions!B8'].map(x=>[x])
p.getRange('B11:B13').setNumberFormat('0.00%');p.getRange('B15').setNumberFormat('yyyy-mm-dd')
wb.recalculate()
const dir='engineering-playbook/products/explore-nj/uat',file=dir+'/UAT-Test-Suite.xlsx'
await fs.mkdir(dir,{recursive:true});await(await SpreadsheetFile.exportXlsx(wb)).save(file)
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(file))
console.log(w.worksheets.getItem('Progress').getRange('B2:B14').values)
for(let [i,sheetName] of names.entries())await fs.writeFile('.tmp/exploreuat/'+i+'.png',new Uint8Array(await(await wb.render({sheetName,range:['A1:B8','A1:D3','A1:D4','A1:F2','A1:F2','A1:F2','A1:B16'][i],scale:.55})).arrayBuffer()))
