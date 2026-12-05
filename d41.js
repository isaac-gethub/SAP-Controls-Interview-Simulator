(function(){window.WD=window.WD||{days:{}};
var HD=["TR_ID","SYSTEM","TYPE","REQUESTOR","APPROVER","IMPORT_DATE","TICKET","EMERGENCY"],TOP=[["TR00100","QAS","Workbench","Chen","Fay","2026-01-08","CHG0588","N"],["TR00101","PRD","Workbench","Chen","Dana","2026-03-25","CHG0422","N"],["TR00102","PRD","Customizing","Eli","Dana","2026-01-14","CHG0275","N"],["TR00103","QAS","Workbench","Chen","","2026-02-18","","N"],["TR00104","QAS","Customizing","Dana","Fay","2026-07-05","CHG0030","N"],["TR00105","QAS","Customizing","Bo","","2026-02-19","","N"],["TR00106","DEV","Customizing","Ana","Ana","2026-05-10","","N"],["TR00107","QAS","Customizing","Ana","Eli","2026-09-03","CHG0585","N"],["TR00108","DEV","Workbench","Bo","Bo","2026-02-26","CHG0122","N"],["TR00109","DEV","Workbench","Chen","Ana","2026-01-29","CHG0019","N"],["TR00110","QAS","Customizing","Bo","","2026-07-11","CHG0766","N"],["TR00111","QAS","Workbench","Fay","Chen","2026-04-27","CHG0453","N"]],END=[["TR00328","PRD","Customizing","Chen","Bo","2026-04-15","CHG0148","N"],["TR00329","QAS","Workbench","Chen","","2026-07-20","CHG0548","N"],["TR00330","QAS","Workbench","Fay","Ana","2026-08-05","CHG0109","N"],["TR00331","PRD","Customizing","Bo","Fay","2026-02-27","CHG0638","Y"],["TR00332","DEV","Customizing","Chen","Chen","2026-02-10","","N"],["TR00333","QAS","Customizing","Eli","Bo","2026-01-08","CHG0512","N"],["TR00334","PRD","Workbench","Dana","Ana","2026-09-11","","N"],["TR00335","QAS","Customizing","Dana","Bo","2026-04-05","CHG0659","N"],["TR00336","PRD","Workbench","Ana","Eli","2026-02-15","CHG0443","N"],["TR00337","QAS","Customizing","Ana","Ana","2026-08-08","CHG0831","N"],["TR00338","DEV","Customizing","Fay","","2026-02-02","CHG0128","N"],["TR00339","DEV","Customizing","Chen","Dana","2026-02-09","","N"]],AL=["l","l","l","l","l","r","l","l"],FL=HD,F='Thornfield_Adv_Transport_Log';
var PB=[{id:'bt-pv',label:'PivotTable'},{id:'bt-tb',label:'Table'}],SB=[{id:'bt-srt',label:'Sort Largest to Smallest'},{id:'bt-ref',label:'Refresh'}];
function pv(rows,hd,pf,stat,btns){return {kind:'xl:sheet',file:F,tab:'PivotTable Analyze',btns:btns||SB,cols:['',''],nohd:true,hd:hd,rows:rows,align:['l','r'],sheet:'Sheet1 (pivot)',stat:stat||'Ready',pf:pf,active:'A3'}}
var day={n:41,shown:3,title:'Pivot tables: summarise a full population',
screens:{
 c1a:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:TOP,align:AL,sheet:'TRANSPORTS',stat:'Ready',active:'A1'},
 c1b:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:END,skip:229,align:AL,sheet:'TRANSPORTS',stat:'Ready',active:'H241'},
 c1c:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:TOP,align:AL,sheet:'TRANSPORTS',stat:'Count: 241',active:'A1'},
 c1w:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Transport log: what I received',static:[['File',F+'.xlsx, sheet TRANSPORTS'],['Columns','TR_ID, SYSTEM, TYPE, REQUESTOR, APPROVER, IMPORT_DATE, TICKET, EMERGENCY']],areas:[{id:'n1',label:'Total transports, and how I counted them',h:60}]},
 c2a:{kind:'xl:sheet',file:F,tab:'Insert',btns:PB,cols:HD,rows:TOP,align:AL,sheet:'TRANSPORTS',stat:'Ready',active:'A2'},
 c2b:pv([['',''],['PivotTable1',''],['To build a report, choose',''],['fields from the field list','']],[],{fields:FL},'Ready'),
 c2c:pv([['',''],['Row Labels',''],['DEV',''],['PRD',''],['QAS',''],['Grand Total','']],[3,7],{fields:FL,rows:['SYSTEM']}),
 c2d:pv([['',''],['Row Labels','Count of TR_ID'],['DEV','79'],['PRD','85'],['QAS','76'],['Grand Total','240']],[3,7],{fields:FL,rows:['SYSTEM'],values:['Count of TR_ID']}),
 c3a:{kind:'xl:sheet',file:F,tab:'PivotTable Analyze',btns:SB,cols:['SYSTEM','(All)'],nohd:true,hd:[3,4],rows:[['',''],['Count of TR_ID',''],['240','']],align:['l','r'],sheet:'Sheet1 (pivot)',stat:'Ready',pf:{fields:FL,filters:['SYSTEM'],values:['Count of TR_ID']},active:'B1'},
 c3b:{kind:'xl:sheet',file:F,tab:'PivotTable Analyze',btns:SB,cols:['SYSTEM','PRD'],nohd:true,hd:[3,4],rows:[['',''],['Count of TR_ID',''],['85','']],align:['l','r'],sheet:'Sheet1 (pivot)',stat:'Filter: SYSTEM = PRD',pf:{fields:FL,filters:['SYSTEM'],values:['Count of TR_ID']},active:'B1'},
 c3c:{kind:'xl:sheet',file:F,tab:'PivotTable Analyze',btns:SB,cols:['SYSTEM','PRD'],nohd:true,hd:[3,10],rows:[['',''],['Row Labels','Count of TR_ID'],['Ana','9'],['Bo','14'],['Chen','17'],['Dana','13'],['Eli','20'],['Fay','12'],['Grand Total','85']],align:['l','r'],sheet:'Sheet1 (pivot)',stat:'Filter: SYSTEM = PRD',pf:{fields:FL,filters:['SYSTEM'],rows:['REQUESTOR'],values:['Count of TR_ID']},active:'B4'},
 c3d:{kind:'xl:sheet',file:F,tab:'PivotTable Analyze',btns:SB,cols:['SYSTEM','PRD'],nohd:true,hd:[3,10],rows:[['',''],['Row Labels','Count of TR_ID'],['Eli','20'],['Chen','17'],['Bo','14'],['Dana','13'],['Fay','12'],['Ana','9'],['Grand Total','85']],align:['l','r'],sheet:'Sheet1 (pivot)',stat:'Filter: SYSTEM = PRD. Sorted largest to smallest',pf:{fields:FL,filters:['SYSTEM'],rows:['REQUESTOR'],values:['Count of TR_ID']},active:'B4'},
 c3w:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Pivot settings: keep these with the source data',static:[['Source','Sheet TRANSPORTS, range A1 to H241, 240 transports'],['Check','Pivot grand total 240 agrees to the source count']],areas:[{id:'n2',label:'Pivot settings and result',h:70}]}
},
pops:{
 c2p:{title:'PivotTable from table or range',lines:['Table/Range: TRANSPORTS!$A$1:$H$241','Place the PivotTable in: New Worksheet'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 c3p:{title:'SYSTEM',lines:['(All)','DEV','PRD','QAS'],buttons:[{id:'ok3',label:'OK'},{id:'cn3',label:'Cancel'}]}
},
steps:[
{title:'Count the population',do:'Open your copy of <b>'+F+'.xlsx</b>. Find the last row and count the transports before you build anything. (Task 1)',why:'A pivot of incomplete data misleads. Know how many records you have, and where they came from, first.',acts:[
 {go:'c1a',say:'Unit C one. Open the Thornfield transport log. Work on your own copy, never on the original.'},
 {hl:['row-1'],say:'Row one holds the headings: transport I D, system, type, requestor, approver, import date, ticket and emergency.'},
 {hl:['col-B'],say:'The system column shows where each transport went: development, quality, or P R D, which is production.'},
 {key:'Ctrl + End',cur:'H2',then:{go:'c1b'},say:'Press Control and End to jump to the last cell of the data.'},
 {hl:['row-241'],say:'The data ends on row two hundred and forty one.'},
 {go:'c1c',hl:['col-A'],cur:'col-A',say:'Go back to the top and click the heading of column A. The status bar at the bottom shows a count of two hundred and forty one.'},
 {hl:['col-A'],say:'Take away the heading row. There are two hundred and forty transports in the log. That is the answer to task one.'},
 {go:'c1w',type:{f:'n1',s:'240 transports (rows 2 to 241). Counted column A, less the heading row.'},say:'Write the total and how you counted it in your notes, before you build anything.'}]},
{title:'Build a pivot by system',do:'Click inside the data. Choose <b>Insert, PivotTable</b>. Put SYSTEM in Rows and TR_ID in Values. (Task 2)',why:'One pivot shows how the whole population splits by system, so you can see the size of production straight away.',acts:[
 {go:'c2a',hl:['A2'],cur:'A2',say:'Click any one cell inside the data.'},
 {hl:['rib-Insert'],cur:'rib-Insert',say:'Go to the Insert tab.'},
 {click:'bt-pv',then:{popup:'c2p'},say:'Choose Pivot Table.'},
 {hl:['pl0'],say:'Excel has picked the whole range for you, A one to H two hundred and forty one. Check it covers every row.'},
 {hl:['pl1'],say:'Keep New Worksheet, so the source data stays untouched.'},
 {click:'ok',then:{go:'c2b'},say:'Press O K. A new sheet opens, with the field list on the right.'},
 {go:'c2c',hl:['pf-SYSTEM','pa-rows'],cur:'pa-rows',say:'Drag SYSTEM into Rows. Rows is what you group by.'},
 {go:'c2d',hl:['pf-TR_ID','pa-values'],cur:'pa-values',say:'Drag T R I D into Values. Excel counts it, because it is text.'},
 {hl:['A7','B7'],say:'Check the grand total first. Two hundred and forty. It agrees with your count from step one, so nothing is missing.'},
 {hl:['A5','B5'],say:'Now read the P R D row. Eighty five transports were imported to production. That is the answer to task two.'}]},
{title:'Find the top requestor in production',do:'Move SYSTEM to Filters and choose PRD. Put REQUESTOR in Rows. Sort the count from largest to smallest. (Task 3)',why:'Knowing who raises most production changes tells you where to look first, and helps you choose a risk-based sample.',acts:[
 {go:'c3a',hl:['pf-SYSTEM','pa-filters'],cur:'pa-filters',say:'Now look at production only. Drag SYSTEM out of Rows and into Filters.'},
 {click:'B1',then:{popup:'c3p'},say:'Open the filter at the top of the sheet.'},
 {hl:['pl2'],cur:'pl2',say:'Choose P R D.'},
 {click:'ok3',then:{go:'c3b'},say:'Press O K. The count drops to eighty five, the production imports only.'},
 {go:'c3c',hl:['pf-REQUESTOR','pa-rows'],cur:'pa-rows',say:'Drag REQUESTOR into Rows.'},
 {hl:['A10','B10'],say:'Each requestor now has a count. The grand total is still eighty five, so the filter is working.'},
 {click:'bt-srt',then:{go:'c3d'},say:'Click a number in the count column, then sort largest to smallest.'},
 {hl:['A4','B4'],say:'Eli is at the top, with twenty production imports. That is the answer to task three.'},
 {go:'c3w',type:{f:'n2',s:'Filter SYSTEM = PRD. Rows REQUESTOR. Values Count of TR_ID. Top requestor: Eli, 20 of 85.'},say:'Write down the pivot settings and the filter you used. A pivot is not evidence on its own. Keep the source data with it.'}]}
]};
window.WD.days[41]=day;if(window.SIM)window.SIM.add(day);})();
