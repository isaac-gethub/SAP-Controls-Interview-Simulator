(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Mitigations',CH=['USER_ID','RULE_ID','RATING'],CX=CH.concat(['MITIGATED']),MH=["USER_ID","RULE_ID","CONTROL","OWNER","EXPIRY","LAST_TESTED"],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'Excel: sheet PARAMETERS',when:F+'.xlsx',heading:'What is in this file',static:[['As-of date','2026-09-30'],['Sheet CONFLICTS','Each row is one user breaking one rule, with a rating'],['Sheet MITIGATIONS','The register of mitigating controls recorded against a user and a rule']]},
 c1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:CH,rows:[["U003","R2","Medium"],["U004","R5","High"],["U006","R4","Medium"],["U007","R5","Medium"],["U008","R1","High"],["U009","R4","Medium"],["U010","R4","High"],["U010","R2","High"],["U011","R1","High"],["U012","R2","High"],["U013","R5","High"],["U014","R4","Medium"]],sheet:'CONFLICTS',stat:'Count: 57',active:'A1'},
 m1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:MH,rows:[["U003","R2","Dual approval","","2026-11-07","2026-04-24"],["U006","R4","Manager review of reports","","2026-12-02",""],["U008","R1","Manager review of reports","","2026-11-12","2026-02-20"],["U009","R4","Dual approval","Gus","2026-09-01",""],["U010","R4","Manager review of reports","Gus","2026-08-27","2026-01-26"],["U010","R2","Monthly transaction review","","2026-11-15","2026-02-01"],["U011","R1","Monthly transaction review","Gus","2026-06-08","2026-04-04"],["U012","R2","Monthly transaction review","","2026-11-05","2026-07-04"],["U013","R5","Manager review of reports","Fay","2026-12-28","2026-07-07"],["U014","R3","Dual approval","Gus","2026-06-24","2026-05-12"],["U015","R4","Monthly transaction review","Gus","2026-11-17",""],["U017","R3","Monthly transaction review","","2026-09-13","2026-08-20"]],align:['l','l','l','l','r','r'],sheet:'MITIGATIONS',stat:'Count: 48',active:'A1'},
 k1:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:CX,rows:[["U003","R2","Medium",""],["U004","R5","High",""],["U006","R4","Medium",""],["U007","R5","Medium",""],["U008","R1","High",""],["U009","R4","Medium",""],["U010","R4","High",""],["U010","R2","High",""],["U011","R1","High",""],["U012","R2","High",""],["U013","R5","High",""],["U014","R4","Medium",""]],sheet:'CONFLICTS',stat:'Ready',active:'D2'},
 k2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:CX,rows:[["U003","R2","Medium","1"],["U004","R5","High","0"],["U006","R4","Medium","1"],["U007","R5","Medium","0"],["U008","R1","High","1"],["U009","R4","Medium","1"],["U010","R4","High","1"],["U010","R2","High","1"],["U011","R1","High","1"],["U012","R2","High","1"],["U013","R5","High","1"],["U014","R4","Medium","0"]],sheet:'CONFLICTS',stat:'Formula filled down to row 57',active:'D2'},
 k3:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:CX,rows:[["U004","R5","High","0"],["U007","R5","Medium","0"],["U014","R4","Medium","0"],["U015","R2","Medium","0"],["U016","R3","Medium","0"],["U016","R4","Medium","0"],["U019","R3","Medium","0"],["U033","R1","High","0"],["U049","R2","Medium","0"],["U049","R1","High","0"],["U051","R2","Medium","0"],["U052","R3","Medium","0"],["U059","R2","High","0"],["U068","R2","High","0"],["U069","R1","Medium","0"]],rn:[3,5,13,15,17,18,22,30,39,40,41,43,47,56,57],sheet:'CONFLICTS',stat:'15 of 56 records found',active:'D1'},
 k4:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:CX,rows:[["U004","R5","High","0"],["U033","R1","High","0"],["U049","R1","High","0"],["U059","R2","High","0"],["U068","R2","High","0"]],rn:[3,30,40,47,56],sheet:'CONFLICTS',stat:'5 of 56 records found',active:'C1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Conflicts against the mitigation register',static:[['Population','56 conflicts. 47 rows in the mitigation register.'],['Unmitigated','15 conflicts have no mitigation row for the same user and rule']],areas:[{id:'n1',label:'Unmitigated and rated High',h:70}]}
},
pops:{
 p1:{title:'Filter: MITIGATED',lines:['0: ticked','1: cleared'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: RATING',lines:['MITIGATED stays on 0','RATING: High only'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]}
},
steps:[
{title:'Read both lists and count the conflicts',do:'Open your copy of <b>'+F+'.xlsx</b>. Read PARAMETERS, then count the rows on CONFLICTS and look at MITIGATIONS. (Task 1)',why:'A conflict that cannot be removed must be covered by a mitigating control. This test asks: is every conflict covered?',acts:[
 {go:'p0',say:'Unit A one point six. Open the Thornfield mitigations file. It has three sheets.'},
 {hl:['s0'],say:'The as of date is the thirtieth of September. You will need it for the expiry tests in the later tasks.'},
 {go:'c1',hl:['col-A','col-B'],say:'The conflicts sheet. Each row is one user breaking one rule. The user and the rule together identify the conflict.'},
 {hl:['col-A'],cur:'col-A',say:'The count of column A is fifty seven, so there are fifty six conflicts. That is the answer to task one.'},
 {go:'m1',hl:['col-A','col-B'],say:'The mitigations sheet is the register. It has forty seven rows, each with the same two keys, the control, an owner, an expiry date and a last tested date.'}]},
{title:'Find conflicts with no mitigation',do:'On CONFLICTS add a column <b>=COUNTIFS(MITIGATIONS!$A$2:$A$48,A2,MITIGATIONS!$B$2:$B$48,B2)</b>, fill down, and filter to 0. (Task 2)',why:'The match needs both keys together. A mitigation for the same user on a different rule does not cover this conflict.',acts:[
 {go:'k1',hl:['D1'],cur:'D1',say:'Go back to conflicts, and add a column called mitigated.'},
 {type:{f:'D2',s:'=COUNTIFS(MITIGATIONS!$A$2:$A$48,A2,MITIGATIONS!$B$2:$B$48,B2)'},d:9,say:'In D two, type a count ifs with two conditions: the user I D matches, and the rule I D matches. Both must be true on the same row of the register.'},
 {hl:['D2'],say:'You can also join the two keys into one helper key on each sheet, and use a single count if. The result is the same.'},
 {go:'k2',hl:['col-D'],say:'Fill it down. One means the conflict has a mitigation. Zero means it has none.'},
 {click:'D1',then:{popup:'p1'},say:'Filter the new column to zero.'},
 {click:'ok',then:{go:'k3'},say:'Press O K.'},
 {hl:['stat'],say:'Fifteen of fifty six conflicts have no mitigation at all. That is the answer to task two.'}]},
{title:'Pick out the high-rated ones',do:'Keep the filter on 0 and also filter <b>RATING</b> to High. (Task 3)',why:'Not every gap is equal. The unmitigated conflicts rated High are the priority list for management.',acts:[
 {go:'k3',click:'C1',then:{popup:'p2'},say:'Keep that filter, and add one on the rating column: High only.'},
 {click:'ok2',then:{go:'k4'},say:'Press O K.'},
 {hl:['stat'],say:'Five of the fifteen are rated High. That is the answer to task three.'},
 {hl:['col-A','col-B'],say:'These five users each hold a high risk conflict, with no control recorded to cover it.'},
 {go:'w1',type:{f:'n1',s:'5 unmitigated High conflicts: U004 R5, U033 R1, U049 R1, U059 R2, U068 R2. Priority: remove the access or record a mitigating control.'},say:'List them by user and rule. For each one, management either removes the access, or records a control and an owner.'}]}
]};
day.n=6;day.shown=3;day.title="Mitigating controls and risk acceptance";window.WD.days[6]=day;if(window.SIM)window.SIM.add(day);})();
