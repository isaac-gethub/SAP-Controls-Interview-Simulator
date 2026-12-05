(function(){window.WD=window.WD||{days:{}};
var APP='DB Browser for SQLite',DBF='thornfield_practice.db',T0=[],T1=[['invoices','500 rows']],T2=[['vendors','40 rows'],['invoices','500 rows']];
function sq(o){o.kind='code:run';o.app=APP;o.when=o.when||('Database: '+DBF+'  |  Execute SQL');o.tables=o.tables||T2;o.elabel='SQL';o.run='Run (Ctrl + Enter)';return o}
var day={screens:{
 s0:sq({heading:'A new, empty database',tables:T0,when:'Database: '+DBF+'  |  File, Import, Table from CSV file',text:'No tables yet. Import the two CSV files.',olabel:'Status'}),
 s1:sq({heading:'Table invoices: first rows',when:'Database: '+DBF+'  |  Browse Data',code:'SELECT * FROM invoices LIMIT 8;',out:{cols:["INV_ID","VENDOR_ID","PO_NO","AMOUNT","ENTERED_BY","APPROVED_BY","INV_DATE"],rows:[["IN01000","V037","PO05274","1246.12","Ana","Dana","2026-09-12"],["IN01001","V004","","1919.40","Eli","Bo","2026-03-13"],["IN01002","V018","PO03646","11622.52","Chen","Chen","2026-05-20"],["IN01003","V035","PO04600","11710.69","Dana","Bo","2026-08-03"],["IN01004","V005","PO07646","11789.04","Dana","Dana","2026-06-10"],["IN01005","V031","PO07807","9127.97","Dana","Bo","2026-06-22"],["IN01006","V030","PO02519","2536.81","Bo","Eli","2026-07-02"],["IN01007","V027","","1915.27","Fay","Fay","2026-01-11"]]}}),
 s2:sq({heading:'Execute SQL'}),
 s3:sq({heading:'Execute SQL',out:{cols:['COUNT(*)'],rows:[['500']]},stat:1}),
 s4:sq({heading:'Execute SQL',out:{cols:['ROUND(SUM(AMOUNT),2)'],rows:[['3184798.61']]}}),
 s5:sq({heading:'Execute SQL',out:{cols:['COUNT(*)'],rows:[['92']]}}),
 s6:sq({heading:'Execute SQL',out:{cols:['INV_ID','VENDOR_ID','AMOUNT','ENTERED_BY','INV_DATE'],rows:[["IN01001","V004","1919.40","Eli","2026-03-13"],["IN01007","V027","1915.27","Fay","2026-01-11"],["IN01008","V030","6762.68","Fay","2026-08-13"],["IN01012","V035","4935.39","Ana","2026-02-10"],["IN01021","V000","11004.40","Ana","2026-01-02"],["IN01028","V002","4967.65","Eli","2026-02-01"],["IN01029","V031","4762.14","Fay","2026-08-26"],["IN01030","V005","10911.02","Bo","2026-04-06"],["IN01047","V022","2224.08","Bo","2026-06-30"],["IN01049","V007","7919.95","Chen","2026-03-03"]]}}),
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Invoices: queries run and results',static:[['Source','Thornfield_Adv_Invoices.csv, loaded as table invoices, 500 rows'],['Total amount','3,184,798.61']],areas:[{id:'n1',label:'Invoices with no purchase order: the query and the result',h:80}]}
},
pops:{
 pi:{title:'Import CSV file',lines:['File: Thornfield_Adv_Invoices.csv','Table name: invoices','Column names in first line: ticked','Field separator: ,'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]}
},
steps:[
{title:'Load the files and count the rows',do:'In a SQL tool such as DB Browser for SQLite, import the two CSV files as tables <b>vendors</b> and <b>invoices</b>. Then run <b>SELECT COUNT(*) FROM invoices;</b> (Task 1)',why:'Count the rows as soon as the data is loaded. If the count is wrong, every later answer is wrong.',acts:[
 {go:'s0',say:'Unit C five. You need a S Q L tool. A free one is D B Browser for S Q Lite. Start a new, empty database.'},
 {popup:'pi',say:'Choose File, Import, Table from C S V file, and pick the invoices file.'},
 {hl:['pl1','pl2'],say:'Name the table invoices, and tick column names in first line, so the headings are not loaded as data.'},
 {click:'ok',then:{go:'s1'},say:'Press O K. Do the same for the vendors file, and name that table vendors.'},
 {hl:['t-vendors','t-invoices'],say:'Both tables are listed on the left. Forty vendors and five hundred invoices.'},
 {hl:['out'],say:'Browse the invoices table first. Each row has an invoice I D, a vendor I D, a purchase order number, an amount, who entered it, who approved it, and the date.'},
 {go:'s2',type:{f:'q',s:'SELECT COUNT(*) FROM invoices;'},say:'Now go to Execute S Q L, and type: select count star, from invoices. End with a semicolon.'},
 {click:'run',then:{go:'s3'},say:'Run it.'},
 {hl:['out'],say:'Five hundred. The table holds five hundred invoices, the same as the file. That is the answer to task one.'}]},
{title:'Total the invoice amounts',do:'Run <b>SELECT ROUND(SUM(AMOUNT),2) FROM invoices;</b> (Task 2)',why:'A total is your second completeness check. Agree it to the source before you test anything.',acts:[
 {go:'s3',type:{f:'q',s:'SELECT ROUND(SUM(AMOUNT),2) FROM invoices;'},say:'Now the total value. Type: select round, sum of amount, comma two, from invoices.'},
 {click:'run',then:{go:'s4'},say:'Run it.'},
 {hl:['out'],say:'Three million, one hundred and eighty four thousand, seven hundred and ninety eight, point six one. That is the answer to task two.'},
 {hl:['q'],say:'Sum adds the column. Round, comma two, keeps two decimal places, so you do not report a long string of digits.'}]},
{title:'Find the invoices with no purchase order',do:'Run a COUNT with <b>WHERE PO_NO = \'\' OR PO_NO IS NULL</b>. Then list the rows. (Task 3)',why:'An invoice with no purchase order skipped the ordering control. The WHERE clause is your test rule, written down exactly.',acts:[
 {go:'s4',type:{f:'q',s:"SELECT COUNT(*) FROM invoices\nWHERE PO_NO = '' OR PO_NO IS NULL;"},d:8,say:'Now a rule. Count the invoices where the purchase order number is empty. Type the where clause with both tests: equals two single quotes, or is null.'},
 {hl:['q'],say:'You need both, because a blank in a C S V file can load as an empty text value, or as null. Testing only one can miss rows.'},
 {click:'run',then:{go:'s5'},say:'Run it.'},
 {hl:['out'],say:'Ninety two. Ninety two of the five hundred invoices have no purchase order. That is the answer to task three.'},
 {go:'s5',type:{f:'q',s:"SELECT INV_ID, VENDOR_ID, AMOUNT, ENTERED_BY, INV_DATE\nFROM invoices\nWHERE PO_NO = '' OR PO_NO IS NULL;"},d:8,say:'A count is not enough for a workpaper. Change count star to the columns you want, to list the invoices themselves.'},
 {click:'run',then:{go:'s6',status:['ok','92 rows returned. First 10 shown.']},say:'Run it.'},
 {hl:['out'],say:'These are the exceptions to follow up. Each one needs a reason.'},
 {go:'w1',type:{f:'n1',s:"WHERE PO_NO = '' OR PO_NO IS NULL: 92 of 500 invoices. List exported. Query saved with the workpaper."},say:'Save the query text with the result. The query is your evidence of exactly what you tested.'}]}
]};
day.n=45;day.shown=3;day.title="SQL basics for controls testing";window.WD.days[45]=day;if(window.SIM)window.SIM.add(day);})();
