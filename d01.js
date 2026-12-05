(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Role_Auth',HD=['ROLE','OBJECT','FIELD','VALUE'],HX=HD.concat(['','ROLES']),FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["Z_MM_00","S_TCODE","TCD","FK01"],["Z_MM_00","S_TCODE","TCD","SE16"],["Z_MM_00","S_TCODE","TCD","VA01"],["Z_MM_00","S_DEVELOP","ACTVT","02"],["Z_MM_00","S_DEVELOP","OBJTYP","PROG"],["Z_MM_00","F_BKPF_BUK","BUKRS","1000"],["Z_BASIS_01","S_TCODE","TCD","FBL1N"],["Z_BASIS_01","S_TCODE","TCD","FB60"],["Z_BASIS_01","S_TCODE","TCD","FK01"],["Z_BASIS_01","F_BKPF_BUK","BUKRS","2000"],["Z_FI_02","S_TCODE","TCD","SE16"],["Z_FI_02","S_TCODE","TCD","FBL1N"]],sheet:'ROLE_AUTH',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HX,rows:[["Z_MM_00","S_TCODE","TCD","FK01","",""],["Z_MM_00","S_TCODE","TCD","SE16","",""],["Z_MM_00","S_TCODE","TCD","VA01","",""],["Z_MM_00","S_DEVELOP","ACTVT","02","",""],["Z_MM_00","S_DEVELOP","OBJTYP","PROG","",""],["Z_MM_00","F_BKPF_BUK","BUKRS","1000","",""],["Z_BASIS_01","S_TCODE","TCD","FBL1N","",""],["Z_BASIS_01","S_TCODE","TCD","FB60","",""],["Z_BASIS_01","S_TCODE","TCD","FK01","",""],["Z_BASIS_01","F_BKPF_BUK","BUKRS","2000","",""],["Z_FI_02","S_TCODE","TCD","SE16","",""],["Z_FI_02","S_TCODE","TCD","FBL1N","",""]],sheet:'ROLE_AUTH',stat:'Count: 198',active:'F2'},
 a3:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HX,rows:[["Z_MM_00","S_TCODE","TCD","FK01","","40"],["Z_MM_00","S_TCODE","TCD","SE16","",""],["Z_MM_00","S_TCODE","TCD","VA01","",""],["Z_MM_00","S_DEVELOP","ACTVT","02","",""],["Z_MM_00","S_DEVELOP","OBJTYP","PROG","",""],["Z_MM_00","F_BKPF_BUK","BUKRS","1000","",""],["Z_BASIS_01","S_TCODE","TCD","FBL1N","",""],["Z_BASIS_01","S_TCODE","TCD","FB60","",""],["Z_BASIS_01","S_TCODE","TCD","FK01","",""],["Z_BASIS_01","F_BKPF_BUK","BUKRS","2000","",""],["Z_FI_02","S_TCODE","TCD","SE16","",""],["Z_FI_02","S_TCODE","TCD","FBL1N","",""]],sheet:'ROLE_AUTH',stat:'Ready',active:'F2'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_MM_00","S_TCODE","TCD","FK01"],["Z_MM_00","S_TCODE","TCD","SE16"],["Z_MM_00","S_TCODE","TCD","VA01"],["Z_MM_00","S_DEVELOP","ACTVT","02"],["Z_MM_00","S_DEVELOP","OBJTYP","PROG"],["Z_MM_00","F_BKPF_BUK","BUKRS","1000"],["Z_BASIS_01","S_TCODE","TCD","FBL1N"],["Z_BASIS_01","S_TCODE","TCD","FB60"],["Z_BASIS_01","S_TCODE","TCD","FK01"],["Z_BASIS_01","F_BKPF_BUK","BUKRS","2000"],["Z_FI_02","S_TCODE","TCD","SE16"],["Z_FI_02","S_TCODE","TCD","FBL1N"]],sheet:'ROLE_AUTH',stat:'Ready',active:'B1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_HR_06","S_TCODE","TCD","*"],["Z_HR_15","S_TCODE","TCD","*"],["Z_SD_20","S_TCODE","TCD","*"],["Z_AUD_21","S_TCODE","TCD","*"],["Z_AUD_29","S_TCODE","TCD","*"],["Z_BASIS_30","S_TCODE","TCD","*"]],rn:[31,75,100,105,144,151],sheet:'ROLE_AUTH',stat:'6 of 197 records found',active:'D1'},
 c1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_HR_06","S_DEVELOP","OBJTYP","DEBUG"],["Z_FI_13","S_DEVELOP","OBJTYP","DEBUG"],["Z_HR_19","S_DEVELOP","OBJTYP","DEBUG"],["Z_MM_22","S_DEVELOP","OBJTYP","DEBUG"],["Z_FI_26","S_DEVELOP","OBJTYP","DEBUG"],["Z_AUD_29","S_DEVELOP","OBJTYP","DEBUG"]],rn:[33,66,95,112,130,146],sheet:'ROLE_AUTH',stat:'6 of 197 records found',active:'D1'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_HR_06","S_DEVELOP","ACTVT","03"],["Z_HR_06","S_DEVELOP","OBJTYP","DEBUG"],["Z_FI_13","S_DEVELOP","ACTVT","03"],["Z_FI_13","S_DEVELOP","OBJTYP","DEBUG"],["Z_HR_19","S_DEVELOP","ACTVT","03"],["Z_HR_19","S_DEVELOP","OBJTYP","DEBUG"],["Z_MM_22","S_DEVELOP","ACTVT","03"],["Z_MM_22","S_DEVELOP","OBJTYP","DEBUG"],["Z_FI_26","S_DEVELOP","ACTVT","02"],["Z_FI_26","S_DEVELOP","OBJTYP","DEBUG"],["Z_AUD_29","S_DEVELOP","ACTVT","02"],["Z_AUD_29","S_DEVELOP","OBJTYP","DEBUG"]],rn:[32,33,65,66,94,95,111,112,129,130,145,146],bad:["D129","D130","D145","D146"],sheet:'ROLE_AUTH',stat:'12 of 197 records found',active:'A1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Role review: critical authorisations',static:[['Extract','ROLE_AUTH: 197 rows, 40 roles'],['Any transaction','6 roles hold S_TCODE with value *']],areas:[{id:'n1',label:'Debug with change',h:70}]}
},
pops:{
 p1:{title:'Filter: OBJECT and VALUE',lines:['OBJECT: only S_TCODE ticked','VALUE: only * ticked'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: OBJECT and VALUE',lines:['OBJECT: only S_DEVELOP ticked','VALUE: only DEBUG ticked'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]},
 p3:{title:'Filter: ROLE',lines:['VALUE filter cleared. OBJECT stays on S_DEVELOP','ROLE: only the six roles from the last step ticked'],buttons:[{id:'ok3',label:'OK'},{id:'cn3',label:'Cancel'}]}
},
steps:[
{title:'Read the extract and count the roles',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the four columns, then count the different roles. (Task 1)',why:'A role review starts with the population: how many rows, how many roles. Then you know what the counts that follow are out of.',acts:[
 {go:'a1',say:'Unit A one point one. Open the Thornfield role authorisation extract, on your own copy.'},
 {hl:['row-1'],say:'Each row is one authorisation value: the role, the authorisation object, the field, and the value.'},
 {hl:['B2','D2'],say:'Row two says: role Z M M zero zero can start transaction F K zero one. S T code is the object that controls which transactions a role can start.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'Click the heading of column A. The count is one hundred and ninety eight, so the extract has one hundred and ninety seven rows.'},
 {type:{f:'F2',s:'=COUNTA(UNIQUE(A2:A198))'},say:'Rows are not roles. To count the different roles, type: equals count A, unique, A two to A one hundred and ninety eight.'},
 {go:'a3',hl:['F2'],say:'Forty. The extract covers forty roles. That is the answer to task one. In older Excel, a pivot with role in rows gives the same count.'}]},
{title:'Find roles that can start any transaction',do:'Filter OBJECT to <b>S_TCODE</b> and VALUE to <b>*</b>. Read the count and note the roles. (Task 2)',why:'A star in S_TCODE means any transaction. It is the widest access a role can hold, so it is the first thing a reviewer looks for.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'B1',then:{popup:'p1'},say:'Open the filters on object and on value.'},
 {hl:['pl0','pl1'],say:'Tick only S T code in the object column, and only the star in the value column.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Six rows, each in a different role. Six roles can start any transaction. That is the answer to task two.'},
 {hl:['col-A'],say:'Note the role names. For each one you will ask: why, who holds this role, and is there a compensating control?'}]},
{title:'Find roles that can change data in debug',do:'Filter OBJECT to <b>S_DEVELOP</b> and VALUE to <b>DEBUG</b>. Then show all S_DEVELOP rows for those roles and look for ACTVT 02. (Task 3)',why:'Debug with change activity lets a person alter data while a program runs. The risk needs both rows in the same role, so you must look at them together.',acts:[
 {go:'b2',click:'D1',then:{popup:'p2'},say:'Change the filter. Object: S develop. Value: debug.'},
 {click:'ok2',then:{go:'c1'},say:'Press O K.'},
 {hl:['col-A'],say:'Six roles have debug. But debug alone can be display only. The risk is debug together with activity zero two, which means change.'},
 {click:'A1',then:{popup:'p3'},say:'So clear the value filter, keep S develop, and filter the role column to just these six roles.'},
 {click:'ok3',then:{go:'c2'},say:'Press O K. Now each role shows both of its S develop rows.'},
 {hl:["D129","D130","D145","D146"],say:'Read them in pairs. Four of the roles have activity zero three, which is display. Two roles have activity zero two together with debug.'},
 {hl:['stat'],say:'Two roles can change data in debug. That is the answer to task three.'},
 {go:'w1',type:{f:'n1',s:'2 roles hold S_DEVELOP with ACTVT 02 and OBJTYP DEBUG: Z_FI_26 and Z_AUD_29. Ask for the business reason and who holds them.'},say:'Write the two roles down, and what you will ask about them.'}]}
]};
day.n=1;day.shown=3;day.title="Role design and critical authorisations";window.WD.days[1]=day;if(window.SIM)window.SIM.add(day);})();
