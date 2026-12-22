from pathlib import Path
import json, re, zipfile, xml.etree.ElementTree as ET
root=Path('D:/Developer/nexus-juno/engineering-playbook/products/b2b-portal/uat')
work=Path('D:/Developer/nexus-juno/.tmp/uat-excel')
manifest=json.loads((work/'source-manifest.json').read_text())
ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
with zipfile.ZipFile(root/'UAT-Test-Suite.xlsx') as z:
    shared=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        shared=[''.join(e.itertext()) for e in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('s:si',ns)]
    def values(n):
        tree=ET.fromstring(z.read(f'xl/worksheets/sheet{n}.xml'))
        result={}
        for c in tree.findall('.//s:sheetData/s:row/s:c',ns):
            kind=c.get('t'); v=c.find('s:v',ns)
            if kind=='s': value=shared[int(v.text)] if v is not None else ''
            elif kind=='inlineStr': value=''.join(c.find('s:is',ns).itertext())
            else: value=v.text if v is not None else ''
            assert kind!='e',f'Formula error {n}:{c.get("r")} {value}'
            assert 'VERIFY-' not in str(value),f'Leftover temporary record {n}:{c.get("r")}'
            result[c.get('r')]=value
        return tree,result
    wb=ET.fromstring(z.read('xl/workbook.xml'))
    names=[x.get('name') for x in wb.findall('s:sheets/s:sheet',ns)]
    assert names==['Instructions','Scenarios','Test Cases','Test Data','Execution History','Defects','Progress']
    trees={};cells={}
    for i,name in enumerate(names,1): trees[name],cells[name]=values(i)
    case=cells['Test Cases']; scenario=cells['Scenarios']; progress=cells['Progress']; history=cells['Execution History']
    ids=[case.get('A'+str(r)) for r in range(6,96)]
    assert ids==manifest['caseIds']
    assert [scenario.get('A'+str(r)) for r in range(6,26)]==manifest['scenarioIds']
    for r in range(6,96):
        assert case['F'+str(r)]=='Blocked'
        assert case['G'+str(r)]=='Not Tested'
        assert case['AG'+str(r)]=='Not Tested'
        assert case['H'+str(r)]=='Not executed by Project Owner'
        assert case['Q'+str(r)]=='1'
        assert case['T'+str(r)] in manifest['scenarioIds'], 'Scenario key mismatch'
    assert [progress[f'B{r}'] for r in [6,7,9,10,12]]==['90','0','0','0','90']
    assert [progress[f'B{r}'] for r in [25,26,27]]==['74','86','2']
    assert not any(history.get('A'+str(r)) for r in range(6,506))
    assert trees['Test Cases'].find('s:dataValidations',ns) is not None
    assert trees['Execution History'].find('s:dataValidations',ns) is not None
    panes={}
    for name in ['Test Cases','Scenarios','Execution History']:
        pane=trees[name].find('s:sheetViews/s:sheetView/s:pane',ns)
        assert pane is not None
        panes[name]=pane.attrib
    tables={}
    for filename in z.namelist():
        if filename.startswith('xl/tables/') and filename.endswith('.xml'):
            t=ET.fromstring(z.read(filename));tables[t.get('name')]=t.get('ref')
            assert t.find('s:autoFilter',ns) is not None
    assert tables['UatCases']=='A5:AG95'
    assert tables['UatScenarios']=='A5:M25'
    assert tables['UatRuns']=='A5:T505'
    def plain(s):
        s=re.sub(r'\[([^\]]+)\]\(([^)]+)\)',lambda m: m[1]+' ('+m[2]+')' if m[2].startswith(('http:','https:')) else m[1],s)
        s=s.replace('**','').replace('`','')
        for a,b in [('test-results.md','Execution History worksheet'),('progress.md','Progress worksheet'),('test-data.md','Test Data worksheet'),('test-suite.md','Test Cases worksheet'),('requirements-coverage.md','Scenarios requirements table'),('evidence.md','Instructions evidence register')]:s=s.replace(a,b)
        return s
    step_count=0
    for r in range(6,96):
        src=(root/case['AC'+str(r)]).read_text(encoding='utf-8')
        body=src.split('## Step-by-Step Testing Instructions\n')[1].split('\n## ')[0]
        rows=[line for line in body.splitlines() if re.match(r'^\|\s*\d+\s*\|',line)]
        for line in rows:
            cols=[plain(c.strip()) for c in re.split(r'(?<!\\)\|',line)[1:-1]]
            assert cols[0]+'. '+cols[1] in case['K'+str(r)],'Missing action '+case['A'+str(r)]
            assert cols[0]+'. '+cols[2] in case['L'+str(r)],'Missing expected result '+case['A'+str(r)]
            step_count+=1
    report={'case_ids':len(ids),'scenarios':len(manifest['scenarioIds']),'requirements':manifest['requirements'],'checkpoints_preserved':step_count,'tables':len(tables),'panes':panes,'formula_errors':0,'human_runs':0,'result':'passed'}
    (work/'verification.json').write_text(json.dumps(report,indent=2))
    print(json.dumps(report))
