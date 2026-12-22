import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {Workbook, SpreadsheetFile} from '@oai/artifact-tool';

const root='D:/Developer/nexus-juno/engineering-playbook/products/b2b-portal/uat';
const work='D:/Developer/nexus-juno/.tmp/uat-excel';
const out=root+'/UAT-Test-Suite.xlsx';
try { const stat=await fs.stat(out); assert.equal(stat.size,145812,'Only the unchanged intermediate workbook may be rebuilt.'); await fs.copyFile(out,work+'/intermediate-checkpoint.xlsx'); } catch(e) { if(e.code!=='ENOENT') throw e; }
const read=async p=>(await fs.readFile(path.join(root,p),'utf8')).replace(/\r/g,'');
const original={};
for(const f of ['README.md','test-suite.md','test-data.md','test-results.md','progress.md','requirements-coverage.md','evidence.md']) original[f]=await read(f);
assert(original['test-results.md'].includes('No human runs recorded.'),'Existing human runs need explicit migration parsing.');
const field=(s,k)=>s.split('\n').find(l=>l.startsWith('- **'+k+':** '))?.slice(('- **'+k+':** ').length)||'';
const section=(s,k)=>s.split('## '+k+'\n')[1]?.split('\n## ')[0]?.trim()||'';
function plain(s){return s.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,url)=>/^https?:/.test(url)?label+' ('+url+')':label).replace(/\*\*/g,'').replace(/`/g,'').replace(/<a id="[^"]+"><\/a>/g,'').replace(/test-results\.md/g,'Execution History worksheet').replace(/progress\.md/g,'Progress worksheet').replace(/test-data\.md/g,'Test Data worksheet').replace(/test-suite\.md/g,'Test Cases worksheet').replace(/requirements-coverage\.md/g,'Scenarios requirements table').replace(/evidence\.md/g,'Instructions evidence register');}
function tableRows(s){return s.split('\n').filter(l=>l.startsWith('|')).map(l=>l.split(/(?<!\\)\|/).slice(1,-1).map(v=>plain(v.trim().replace(/\\\|/g,'|')))).filter(r=>!r.every(v=>/^[-: ]+$/.test(v)));}
const cases=[];
for(const file of (await fs.readdir(root+'/test-cases')).filter(f=>f.endsWith('.md')).sort()){
 const s=await read('test-cases/'+file); original['test-cases/'+file]=s;
 const id=field(s,'Test Case ID'); const steps=tableRows(section(s,'Step-by-Step Testing Instructions')).slice(1);
 assert(id&&steps.length,'Missing case/steps '+file);
 const provider=field(s,'Provider / environment').split(';')[0];
 const contexts=/Hosted/.test(provider)?['Hosted']:[...(/JSON/.test(provider)?['JSON']:[]),...(/PostgreSQL/.test(provider)?['PostgreSQL']:[])];
 cases.push({s,file,id,title:s.split('\n')[0].replace(/^# .*? — /,''),steps,contexts});
}
assert.equal(cases.length,90);assert.equal(new Set(cases.map(c=>c.id)).size,90);
const scenarios=[];
for(const file of (await fs.readdir(root+'/test-scenarios')).filter(f=>f.endsWith('.md')).sort()){
 const s=await read('test-scenarios/'+file);original['test-scenarios/'+file]=s;
 scenarios.push({file,s,id:s.match(/^# (\S+)/)[1],title:s.split('\n')[0].replace(/^# .*? — /,'')});
}
assert.equal(scenarios.length,20);
const reqs=original['requirements-coverage.md'].split(/\n## Issue #/).slice(1).map(s=>({n:Number(s.match(/^\d+/)[0]),text:s}));
const w=Workbook.create();
const sheets={};for(const n of ['Instructions','Scenarios','Test Cases','Test Data','Execution History','Defects','Progress'])sheets[n]=w.worksheets.add(n);
const serial=d=>Date.parse(d)/86400000+25569;
const date=serial('2026-11-30T00:00:00Z'),sha=field(cases[0].s,'Implementation revision');
const navy='#263F5B',ink='#172B42',pale='#FFF2CC',grey='#EDF1F5';
function col(n){let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;}
function base(name,title,lastCol){const sh=sheets[name];sh.showGridLines=false;sh.tabColor=name==='Progress'?navy:'#7F95AB';sh.getRange('A1:'+lastCol+'4').format.font={name:'Arial',size:10,color:ink};sh.getRange('A2').values=[[title]];sh.getRange('A2').format.font={size:16,bold:true};sh.getRange('A2:'+lastCol+'2').format.borders={bottom:{style:'thin',color:navy}};sh.getRange('A3').values=[['B2B Portal · Baseline 30 Nov 2026 · Human execution pending']];sh.getRange('A3').format.font={italic:true,size:10,color:'#526579'};return sh;}
function makeTable(sh,row,headers,rows,name,widths){
 const last=col(headers.length-1),end=row+Math.max(rows.length,1);
 sh.getRange(`A${row}:${last}${end}`).values=[headers,...(rows.length?rows:[headers.map(()=>null)])];
 const range=sh.getRange(`A${row}:${last}${end}`);range.format.font={name:'Arial',size:10,color:ink};range.format.wrapText=true;range.format.verticalAlignment='top';
 const head=sh.getRange(`A${row}:${last}${row}`);head.format.fill=navy;head.format.font={bold:true,color:'#FFFFFF'};head.format.horizontalAlignment='center';head.format.rowHeight=42;
 const t=sh.tables.add(`A${row}:${last}${end}`,true,name);t.showFilterButton=true;t.showBandedRows=true;
 headers.forEach((_,i)=>sh.getRange(`${col(i)}${row}:${col(i)}${end}`).format.columnWidth=widths?.[i]||30);
 for(let i=0;i<rows.length;i++){const height=Math.max(30,...rows[i].map((v,j)=>String(v??'').split('\n').reduce((n,line)=>n+Math.max(1,Math.ceil(line.length/((widths?.[j]||30)*.85))),0)*13+10));sh.getRange(`A${row+i+1}:${last}${row+i+1}`).format.rowHeight=Math.min(409,height);}
 return {table:t,end};
}
function chunks(s,max=1250){const out=[];let piece='';for(const l of plain(s).split('\n')){if(piece.length+l.length>max){if(piece)out.push(piece);piece='';}if(l.length>max){if(piece){out.push(piece);piece='';}for(let i=0;i<l.length;i+=max)out.push(l.slice(i,i+max));}else piece+=(piece?'\n':'')+l;}if(piece)out.push(piece);return out;}
function sourceBlock(sh,start,title,text,name){const rows=chunks(text).map((p,i)=>[title+(i?' / '+(i+1):''),p]);const end=makeTable(sh,start,['Section','Details'],rows,name,[31,140]).end;return end+3;}

// Entry instructions and preserved source evidence.
const ins=base('Instructions','B2B Portal UAT workbook','H');
const instructions=[
 ['Live UAT record','Use this workbook for future definitions, results and progress. Existing Markdown files are retained as historical migration sources.'],
 ['Start testing','Read Progress blockers. QA releases only cases with implementation, internal QA, data and environment evidence. Filter Test Cases column F to Ready for UAT.'],
 ['During a test','Read the selected case steps (K), expected results (L), prerequisites (M) and data (N). Use actual private accounts, never a preview-role selector.'],
 ['Record a human run','In Execution History enter a unique Run ID, case ID/revision, exact build, required Context (JSON, PostgreSQL or Hosted), tester, actual date/time and timezone, step actuals, explicit human result and feedback source. Mark Current record Yes only for the latest applicable run in that case/context; mark prior runs No without deleting them.'],
 ['Results and projections','Only you supply human Passed/Failed and actual observations. QA updates Test Cases recorded result (G), actual result (H) and run reference (I) from your feedback. Current result (AG) is calculated separately from valid history; entering Passed in G alone cannot grant current acceptance.'],
 ['Multiple providers','Shared cases require separate current JSON and PostgreSQL runs. All required contexts must pass before the case counts as a current pass. A current failure counts once; partial passing remains incomplete.'],
 ['Changes and retests','After affected behavior/build/case changes, mark Requires Retesting; retain observations and historical results. Append invalidation/correction entries in Execution History, mark invalidated rows Yes and prior current rows No. Fresh verification and human retesting are required.'],
 ['Add cases or runs','Tables contain 90 current cases and 500 blank human-run input rows. Add cases by expanding the Test Cases table; copy AD:AG formulas from the prior case, adjust the new case ID/definition and apply the existing validation. Progress/validation support rows 6:505. History input rows 6:505 are preformatted with eligibility formulas. Beyond row 505 extend every formula, validation, conditional-format and table reference before use.'],
 ['Editable fields','Pale amber cells are owner/QA inputs. Grey cells are formulas. Test Cases G:I are recorded projections; write every original human run in Execution History. No passwords/proofs belong in any cell or screenshot.'],
 ['Final business acceptance','Requires every mandatory current pass, resolved blocking defects, completed retesting and your explicit dated approval for the exact scope/build/environment. Percentage completion never auto-approves. Production deployment remains separate.'],
 ['Final approval','Pending'],['Project Owner approver',''],['Approval date / timezone',''],['Approved scope / build / environment',''],['Approval source / supporting Run IDs',''],
 ['Target implementation',sha],['Environment availability','Blocked / unverified; conversion performed no behavioral QA, provisioning or deployment.'],['QA owner','QA / Code Reviewer; Engineer/DevOps supply verified data and environment.']
];
const insTable=makeTable(ins,5,['Topic','Instructions / human approval'],instructions,'UatInstructions',[31,140]);
ins.getRange('B16:B20').format.fill=pale;
let irow=insTable.end+3;
irow=sourceBlock(ins,irow,'Original overview and environment',original['README.md'],'LegacyOverview');
irow=sourceBlock(ins,irow,'Original QA evidence and limitations',original['evidence.md'],'LegacyEvidence');
irow=sourceBlock(ins,irow,'Original execution / approval history',original['test-results.md'],'LegacyRunPolicy');
irow=sourceBlock(ins,irow,'Original index / scope and provider notes',original['test-suite.md'],'LegacyMasterIndex');
sourceBlock(ins,irow,'Original progress context and blockers',original['progress.md'],'LegacyProgress');

// Scenario definitions plus exact approved Issue criteria and traceability.
const ss=base('Scenarios','Business scenarios and acceptance criteria','L');
const scenarioRows=scenarios.map(x=>[x.id,x.title,...['User roles and business goal','Preconditions, provider and environment boundaries','Positive path','Negative / edge paths','End-to-end dependencies','Test data','Cases','Approved requirements / acceptance criteria','Coverage gaps / evidence','Runbooks'].map(k=>plain(field(x.s,k))),date]);
let sr=makeTable(ss,5,['Scenario ID','Business workflow','Roles / goal','Preconditions / contexts','Positive path','Negative / edge paths','Dependencies','Data IDs','Case IDs','Approved criteria','Evidence gaps','Runbooks','Last updated'],scenarioRows,'UatScenarios',[27,38,60,65,60,75,75,32,70,75,65,80,14]).end+4;
makeTable(ss,sr,['Issue reference','Source URL','Coverage record','Approved scope / criteria / mapped cases'],reqs.flatMap(r=>chunks('Issue #'+r.text,850).map((p,i)=>['Issue #'+r.n,'https://github.com/njbestil/b2b-portal/issues/'+r.n,'Requirement / coverage part '+(i+1),p])),'UatRequirements',[27,38,60,65]);
ss.getRange('M6:M25').setNumberFormat('yyyy-mm-dd');ss.freezePanes.freezeRows(5);ss.freezePanes.freezeColumns(2);

const cs=base('Test Cases','Manual UAT cases','AG');
const headers=['Test Case ID','Title','Feature / module','User role','Development Status','UAT Readiness Status','UAT Result (recorded)','Actual Result (recorded)','Latest human run','Remarks / defect reference','Numbered testing instructions','Expected results by step','Preconditions','Required test data','Mandatory','Active','Case revision','Implementation revision','Required contexts','Scenario ID','GitHub Issues','Requirement / acceptance reference','Internal QA evidence','Readiness gate evidence','Last Updated Date','Setup / cleanup / retesting','Change history','Original provider / environment','Historical source','JSON current result','PostgreSQL current result','Hosted current result','Current acceptance result'];
const caseRows=cases.map(c=>[c.id,c.title,plain(field(c.s,'Feature or Module')),plain(field(c.s,'User Role')),field(c.s,'Development Status'),field(c.s,'UAT Readiness Status'),field(c.s,'UAT Result'),plain(field(c.s,'Actual Result')),field(c.s,'Latest human run'),plain(field(c.s,'Remarks or Defect Reference')),c.steps.map(r=>r[0]+'. '+r[1]).join('\n\n'),c.steps.map(r=>r[0]+'. '+r[2]).join('\n\n'),plain(field(c.s,'Preconditions')),plain(field(c.s,'Required Test Data')),'Yes','Yes',Number(field(c.s,'Case revision')),field(c.s,'Implementation revision'),c.contexts.join(';'),field(c.s,'Test Scenario').match(/\[([^\]]+)\]/)?.[1]||'',plain(field(c.s,'GitHub Issue Reference')),plain(field(c.s,'Business requirement / acceptance criterion')),plain(field(c.s,'Internal QA evidence')),plain(field(c.s,'Readiness gate evidence')),date,plain(section(c.s,'Setup, cleanup and retesting')),plain(section(c.s,'Change and retest history')),field(c.s,'Provider / environment'),'test-cases/'+c.file,null,null,null,null]);
const widths=[29,43,38,38,19,23,21,48,26,70,85,85,80,65,12,12,12,48,26,22,70,70,90,90,16,85,85,65,38,22,25,22,25];
makeTable(cs,5,headers,caseRows,'UatCases',widths);cs.freezePanes.freezeRows(5);cs.freezePanes.freezeColumns(2);cs.getRange('Y6:Y95').setNumberFormat('yyyy-mm-dd');cs.getRange('G6:I95').format.fill=pale;

const hs=base('Execution History','Human execution history','T');
const histHeads=['Run ID','Test Case ID','Case revision','Build SHA','Context','Project Owner tester','Executed at','Timezone','Actual results by step','UAT Result','Observations','Defect reference','Evidence reference','Prior run / correction','Current record','Invalidated','Human feedback source','Recorded by','Eligible human record','Invalidation / correction notes'];
makeTable(hs,5,histHeads,Array.from({length:500},()=>Array(20).fill(null)),'UatRuns',[26,30,13,48,20,28,22,18,85,18,75,45,60,28,18,18,65,25,23,70]);
hs.getRange('A6:R505').format.fill=pale;hs.getRange('T6:T505').format.fill=pale;hs.getRange('S6:S505').format.fill=grey;hs.getRange('G6:G505').setNumberFormat('yyyy-mm-dd hh:mm');hs.freezePanes.freezeRows(5);hs.freezePanes.freezeColumns(2);
hs.getRange('S6:S505').formulas=Array.from({length:500},(_,i)=>{let r=i+6;return [`=IF(AND(A${r}<>"",B${r}<>"",ISNUMBER(C${r}),D${r}<>"",E${r}<>"",F${r}<>"",ISNUMBER(G${r}),I${r}<>"",Q${r}<>"",O${r}="Yes",P${r}="No"),"Yes","No")`];});
for(const [colName,values] of [['J',['Not Tested','Passed','Failed']],['E',['JSON','PostgreSQL','Hosted']],['O',['Yes','No']],['P',['Yes','No']]])hs.getRange(`${colName}6:${colName}505`).dataValidation={rule:{type:'list',values}};
function contextFormula(r,context){const n=`'Execution History'!`;const count=result=>`COUNTIFS(${n}$B$6:$B$505,A${r},${n}$C$6:$C$505,Q${r},${n}$D$6:$D$505,R${r},${n}$E$6:$E$505,"${context}",${n}$J$6:$J$505,"${result}",${n}$S$6:$S$505,"Yes")`;return `=IF(ISNUMBER(SEARCH("${context}",S${r})),IF(${count('Failed')}>0,"Failed",IF(${count('Passed')}>0,"Passed","Not Tested")),"N/A")`;}
function caseFormulas(r){return [contextFormula(r,'JSON'),contextFormula(r,'PostgreSQL'),contextFormula(r,'Hosted'),`=IF(OR(F${r}="Requires Retesting",S${r}="",R${r}="",Q${r}=""),"Not Tested",IF(OR(AD${r}="Failed",AE${r}="Failed",AF${r}="Failed"),"Failed",IF(AND(OR(AD${r}="Passed",AD${r}="N/A"),OR(AE${r}="Passed",AE${r}="N/A"),OR(AF${r}="Passed",AF${r}="N/A")),"Passed","Not Tested")))`];}
cs.getRange('AD6:AG95').formulas=cases.map((c,i)=>caseFormulas(i+6));cs.getRange('AD6:AG95').format.fill=grey;
for(const [letter,values] of [['E',['Not Started','In Development','In QA','Completed']],['F',['Not Ready','Ready for UAT','Blocked','Requires Retesting']],['G',['Not Tested','Passed','Failed']],['O',['Yes','No']],['P',['Yes','No']]])cs.getRange(`${letter}6:${letter}505`).dataValidation={rule:{type:'list',values}};
function statusCF(sh,range){for(const [text,fill,color]of[['Ready for UAT','#DDEBDD','#205A32'],['Passed','#DDEBDD','#205A32'],['Blocked','#FCE1DC','#9B3327'],['Failed','#FCE1DC','#9B3327'],['Requires Retesting','#FFF0C7','#805700']])sh.getRange(range).conditionalFormats.add('containsText',{text,format:{fill,font:{color,bold:true}}});}
statusCF(cs,'F6:G505');statusCF(cs,'AD6:AG505');statusCF(hs,'J6:J505');

const ds=base('Test Data','Synthetic accounts and test fixtures','D');
const dataParts=original['test-data.md'].split(/^## /m);
const accounts=tableRows(dataParts.find(s=>s.startsWith('D-ACCOUNTS'))).slice(1);
let dr=makeTable(ds,5,['Account alias','Synthetic identity / email','Role / company','Verified usable?'],accounts,'UatAccounts',[28,65,65,40]).end+3;
const fixtures=tableRows(dataParts.find(s=>s.startsWith('Fixture catalogue'))).slice(1).map(r=>[...r,'Unverified']);
dr=makeTable(ds,dr,['Dataset ID','Sample inputs / required state','Setup / source','Availability'],fixtures,'UatFixtures',[28,65,65,40]).end+3;
for(const [idx,part]of dataParts.entries()){
 const title=idx?part.split('\n')[0]:'Data ownership and baseline';const body=(idx?part.slice(part.indexOf('\n')+1):part).split('\n').filter(l=>!l.startsWith('|')).join('\n');
 if(body.trim())dr=makeTable(ds,dr,['Section','Instructions / context','Source','Verification'],chunks(body,850).map((p,i)=>[title+(i?' / '+(i+1):''),p,'Original Test Data specification','Unverified']),'UatDataNotes'+idx,[28,65,65,40]).end+3;
}
ds.freezePanes.freezeRows(5);
const dfs=base('Defects','Defects and readiness blockers','H');
makeTable(dfs,5,['Defect / blocker ID','GitHub URL','Related cases / runs','Observation / impact','Blocks UAT?','Responsible role / next action','Resolution evidence','Retest evidence'],[
 ['B-ENV','', 'All active cases','Environment URLs, build identity and provider availability are unverified.','Yes','Engineer / DevOps verify the owned environment.','',''],
 ['B-QA','', 'All active cases','No complete applicable QA result verified for the exact target/provider.','Yes','QA verifies relevant commands/results/revision/limits.','',''],
 ['B-DATA','', 'All active cases','Private accounts and complete live fixtures are not verified.','Yes','Engineer/operator prepare safe accounts and fixture manifest.','',''],
 ['B-HOSTED','', 'Hosted cases','No selected/approved Render target or observed deployment.','Yes','Deployment owner / DevOps supply approved deployment evidence.','','']
 ],'UatDefects',[25,42,35,80,18,70,60,60]);dfs.getRange('A3').values=[['These four rows are readiness gaps, not reported product defects. No GitHub defects were created.']];dfs.freezePanes.freezeRows(5);

const ps=base('Progress','UAT readiness and human acceptance','F');
makeTable(ps,5,['Metric','Current value','Meaning'],[
 ['Total active cases',null,'Active case IDs; count each case once.'],['Ready for UAT',null,'Ready subset available for incremental testing.'],['Not yet ready',null,'Includes blocked and retesting.'],['Passed — current human results',null,'All required contexts have current explicit owner passes.'],['Failed — current human results',null,'At least one current required context failed.'],['Not Tested / incomplete',null,'Includes unexecuted, partial and invalidated results.'],['Blocked',null,'Readiness count; overlaps not yet ready.'],['Pending retesting',null,'Readiness count; overlaps not yet ready.'],['Mandatory active cases',null,'Current mandatory denominator.'],['Mandatory current passes',null,'Current mandatory accepted cases.'],['UAT readiness',null,'Ready / active.'],['UAT execution',null,'Current Passed + Failed / active.'],['Overall acceptance progress',null,'Mandatory current passes / mandatory active.'],['Final business approval',null,'Explicit Project Owner approval is still required.'],['Last updated',date,'Source snapshot / workbook conversion date.']
 ],'UatProgress',[40,24,85]);
const ref=c=>`'Test Cases'!$${c}$6:$${c}$505`;
const active=ref('P'),current=ref('AG');
const pf=[`=COUNTIFS(${active},"Yes",${ref('A')},"<>")`,`=COUNTIFS(${active},"Yes",${ref('F')},"Ready for UAT")`,'=B6-B7',`=COUNTIFS(${active},"Yes",${current},"Passed")`,`=COUNTIFS(${active},"Yes",${current},"Failed")`,'=B6-B9-B10',`=COUNTIFS(${active},"Yes",${ref('F')},"Blocked")`,`=COUNTIFS(${active},"Yes",${ref('F')},"Requires Retesting")`,`=COUNTIFS(${active},"Yes",${ref('O')},"Yes")`,`=COUNTIFS(${active},"Yes",${ref('O')},"Yes",${current},"Passed")`,'=IF(B6=0,"N/A",B7/B6)','=IF(B6=0,"N/A",(B9+B10)/B6)','=IF(B14=0,"N/A",B15/B14)',"='Instructions'!B16"];
ps.getRange('B6:B19').formulas=pf.map(x=>[x]);ps.getRange('B6:B19').format.fill=grey;ps.getRange('B16:B18').setNumberFormat('0.00%');ps.getRange('B20').setNumberFormat('yyyy-mm-dd');
makeTable(ps,24,['Required context','Applicable cases','Ready','Current owner passes'],['JSON','PostgreSQL','Hosted'].map(ctx=>[ctx,null,null,null]),'UatContextProgress',[40,24,24,27]);
for(let k=0;k<3;k++){let r=25+k;const resultCol=['AD','AE','AF'][k];ps.getRange(`B${r}:D${r}`).formulas=[[`=COUNTIFS(${active},"Yes",${ref(resultCol)},"<>N/A")`,`=COUNTIFS(${active},"Yes",${ref(resultCol)},"<>N/A",${ref('F')},"Ready for UAT")`,`=COUNTIFS(${active},"Yes",${ref(resultCol)},"Passed",${ref('F')},"<>Requires Retesting")`]];}
ps.getRange('A29').values=[['Context counts overlap for shared cases. Human runs: none. Approval: pending.']];ps.getRange('A29:D31').format.columnWidth=40;
makeTable(ps,33,['Blocker / context','State','Evidence and next action'],chunks(section(original['progress.md'],'Readiness blockers and responsible next actions'),750).map((p,i)=>['Readiness gaps / '+(i+1),'Open',p]),'ProgressBlockers',[40,24,85]);

// Verify meaningful recalculation in a temporary state, then restore all original inputs.
w.recalculate();
const metric=cell=>ps.getRange(cell).values[0][0];
assert.equal(metric('B6'),90);assert.equal(metric('B7'),0);assert.equal(metric('B9'),0);assert.equal(metric('B12'),90);
assert.deepEqual(ps.getRange('B25:B27').values,[[74],[86],[2]]);
const testCase=cases.findIndex(c=>c.contexts.length===2),tr=testCase+6;
const oldReady=cs.getRange(`F${tr}`).values;cs.getRange(`F${tr}`).values=[['Ready for UAT']];
const rows=['JSON','PostgreSQL'].map((ctx,i)=>['VERIFY-ONLY-'+i,cases[testCase].id,1,sha,ctx,'Temporary verification',date,'Asia/Dubai','Temporary formula test','Passed','Verification only',null,null,null,'Yes','No','Temporary verification input','Builder',null,null]);
hs.getRange('A6:T7').values=rows;hs.getRange('S6:S7').formulas=[6,7].map(r=>[`=IF(AND(A${r}<>"",B${r}<>"",ISNUMBER(C${r}),D${r}<>"",E${r}<>"",F${r}<>"",ISNUMBER(G${r}),I${r}<>"",Q${r}<>"",O${r}="Yes",P${r}="No"),"Yes","No")`]);w.recalculate();
assert.equal(metric('B9'),1,'Two required context passes must count as one case.');
hs.getRange('P7').values=[['Yes']];w.recalculate();assert.equal(metric('B9'),0,'Invalidated pass must be excluded.');
hs.getRange('P7').values=[['No']];hs.getRange('J7').values=[['Failed']];w.recalculate();assert.equal(metric('B10'),1);
cs.getRange(`Q${tr}`).values=[[2]];w.recalculate();assert.equal(metric('B10'),0,'Old revision must be excluded.');cs.getRange(`Q${tr}`).values=[[1]];
cs.getRange(`F${tr}`).values=[['Requires Retesting']];w.recalculate();assert.equal(metric('B10'),0,'Retesting must invalidate current acceptance.');
hs.getRange('A6:R7').clear({applyTo:'contents'});hs.getRange('T6:T7').clear({applyTo:'contents'});cs.getRange(`F${tr}`).values=oldReady;
cs.getRange('P6:P95').values=[['No']];w.recalculate();assert.equal(metric('B16'),'N/A');assert.equal(metric('B18'),'N/A');cs.getRange('P6:P95').values=[['Yes']];
cs.getRange('A96:AG96').values=[[...caseRows[0].slice(0,33)]];cs.getRange('A96').values=[['VERIFY-EXTENSION']];cs.getRange('AD96:AG96').formulas=[caseFormulas(96)];w.recalculate();assert.equal(metric('B6'),91);cs.getRange('A96:AG96').clear({applyTo:'contents'});
w.recalculate();assert.equal(metric('B6'),90);assert.equal(metric('B9'),0);assert.equal(metric('B10'),0);assert.equal(metric('B12'),90);
assert.equal(cs.getRange('A6:A95').values.length,90);
const errorScan=await w.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:20},maxChars:1500});
console.log(errorScan.ndjson);
console.log((await w.inspect({kind:'table',range:'Progress!A5:C20',include:'values,formulas',tableMaxRows:16,tableMaxCols:3,maxChars:2500})).ndjson);
await fs.mkdir(work+'/previews',{recursive:true});
for(const name of Object.keys(sheets)){
 const range=name==='Progress'?'A2:C20':name==='Instructions'?'A2:B9':name==='Test Cases'?'A2:G7':name==='Scenarios'?'A2:D6':name==='Test Data'?'A2:B7':name==='Execution History'?'A2:J8':'A2:F9';
 const blob=await w.render({sheetName:name,range,scale:1,format:'png'});await fs.writeFile(work+'/previews/'+name.replaceAll(' ','-')+'.png',new Uint8Array(await blob.arrayBuffer()));
}
const output=await SpreadsheetFile.exportXlsx(w);await output.save(out);
await fs.writeFile(work+'/source-manifest.json',JSON.stringify({caseIds:cases.map(c=>c.id),scenarioIds:scenarios.map(s=>s.id),requirements:reqs.length,sourceFiles:Object.keys(original),checks:['counts','two-context-pass','invalidation','failure','revision-change','requires-retesting','zero-denominator','appended-case'],contextCounts:[74,86,2]},null,2));
console.log(JSON.stringify({saved:out,cases:cases.length,scenarios:scenarios.length,requirements:reqs.length,bytes:(await fs.stat(out)).size}));
