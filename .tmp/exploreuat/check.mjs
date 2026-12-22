import {SpreadsheetFile,FileBlob} from '@oai/artifact-tool'
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load('engineering-playbook/products/explore-nj/uat/UAT-Test-Suite.xlsx'))
const get=n=>wb.worksheets.getItem(n)
const cases=get('Test Cases'),progress=get('Progress')
function check(){wb.recalculate();console.log(progress.getRange('B7:B13').values)}
get('Execution History').getRange('A2:H2').values=[['sim','NJ-1',1,'UI v1','Local browser','synthetic','temporary','Passed']]
cases.getRange('G2:I2').values=[['Passed','test','sim']]
check()
cases.getRange('M2').values=[[2]]
check()
cases.getRange('K2:K9').values=Array.from({length:8},()=>['No'])
check()
