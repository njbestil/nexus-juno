import { Workbook } from '@oai/artifact-tool';
const w = Workbook.create(); w.worksheets.add('Probe');
console.log(w.help('range.format', {include:'index,notes', maxChars:1500}).ndjson);
console.log('artifact ready');
