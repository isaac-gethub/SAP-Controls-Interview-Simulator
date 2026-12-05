(function(){window.WD=window.WD||{days:{}};
var APP='Google Colab notebook',NB='thornfield_tests.ipynb',FL=[['Thornfield_Adv_Vendors.csv',''],['Thornfield_Adv_Invoices.csv','']];
var LOAD="import pandas as pd\nven = pd.read_csv(\"Thornfield_Adv_Vendors.csv\")\ninv = pd.read_csv(\"Thornfield_Adv_Invoices.csv\")\nlen(ven), len(inv)",G1="counts = ven.groupby(\"BANK_ACCT\").size()\nshared = counts[counts > 1]\nshared",G2="sv = ven[ven[\"BANK_ACCT\"].isin(shared.index)]\nsv[[\"VENDOR_ID\", \"NAME\", \"BANK_ACCT\", \"CREATED_BY\"]]",G3="hits = inv.merge(sv, on=\"VENDOR_ID\")\nround(hits[\"AMOUNT\"].sum(), 2)";
function nb(o){o.kind='code:run';o.app=APP;o.when='Notebook: '+NB;o.tables=FL;o.tlabel='Files';o.elabel='Code cell';o.run='Run cell (Shift + Enter)';o.olabel='Output';return o}
var day={screens:{
 n0:nb({heading:'A new notebook, with the two files uploaded'}),
 n1:nb({heading:'Cell 1: load the files',text:'(40, 500)'}),
 n2:nb({heading:'Cell 2: look at the vendor table',pre:LOAD,text:"  VENDOR_ID           NAME BANK_ACCT CREATED_BY CREATED_DATE\n0      V000  Vendor 00 Ltd     B0000        Fay   2025-08-09\n1      V001  Vendor 01 Ltd     B0001       Chen   2025-02-23\n2      V002  Vendor 02 Ltd     B0002       Dana   2025-04-19\n3      V003  Vendor 03 Ltd     B0003       Dana   2025-07-18\n4      V004  Vendor 04 Ltd     B0004       Dana   2025-07-17"}),
 n3:nb({heading:'Cell 3: group vendors by bank account',pre:LOAD}),
 n4:nb({heading:'Cell 3: group vendors by bank account',pre:LOAD,text:"BANK_ACCT\nB0003    3\nB0018    2\ndtype: int64"}),
 n5:nb({heading:'Cell 4: how many shared accounts',pre:G1,text:'2'}),
 n6:nb({heading:'Cell 5: which vendors share an account',pre:G1,text:"   VENDOR_ID           NAME BANK_ACCT CREATED_BY\n3       V003  Vendor 03 Ltd     B0003       Dana\n7       V007  Vendor 07 Ltd     B0003        Fay\n12      V012  Vendor 12 Ltd     B0003        Fay\n18      V018  Vendor 18 Ltd     B0018        Ana\n25      V025  Vendor 25 Ltd     B0018        Eli"}),
 n7:nb({heading:'Cell 6: how many vendors',pre:G2,text:'5'}),
 n8:nb({heading:'Cell 7: their invoices',pre:G2,text:"365878.33"}),
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Vendors sharing a bank account',static:[['Source','Vendors file, 40 rows. Invoices file, 500 rows.'],['Rule','Group vendors by BANK_ACCT. Flag any account used by more than one vendor.']],areas:[{id:'n1',label:'Result',h:80}]}
},
pops:{},
steps:[
{title:'Load the two files into pandas',do:'Open a notebook (Google Colab is free), upload the two CSV files, and load them with <b>pd.read_csv</b>. Check the row counts.',why:'With Python you write the test once and re-run it on any file. The notebook is your evidence of what you did.',acts:[
 {go:'n0',say:'Unit C six. Open a new notebook. Google Colab is free and needs no setup. Upload the two Thornfield files.'},
 {hl:['t-Thornfield_Adv_Vendors.csv','t-Thornfield_Adv_Invoices.csv'],say:'Both files are listed on the left: vendors and invoices.'},
 {type:{f:'q',s:LOAD},d:11,say:'In the first cell, import pandas as p d. Read the vendors file into a table called ven, and the invoices file into a table called inv. On the last line, ask for the length of each.'},
 {click:'run',then:{go:'n1'},say:'Run the cell with Shift and Enter.'},
 {hl:['out'],say:'Forty vendors and five hundred invoices. Both counts agree with the files, so the load is complete.'},
 {go:'n2',type:{f:'q',s:'ven.head()'},say:'In a new cell, type ven dot head, to see the first five rows.'},
 {hl:['out'],say:'Each vendor has an I D, a name, a bank account, who created it, and when. The bank account is the column for this test.'}]},
{title:'Find bank accounts used by more than one vendor',do:'Group the vendors by <b>BANK_ACCT</b>, count each group, and keep the groups with more than one vendor. (Task 1)',why:'Two vendors paid into one bank account can be a sign of a fictitious vendor. This test checks every vendor, not a sample.',acts:[
 {go:'n3',type:{f:'q',s:G1},d:10,say:'New cell. Group the vendors by bank account, and take the size of each group. That gives the number of vendors per account.'},
 {hl:['q'],say:'The second line keeps only the accounts where the count is more than one. The third line shows them.'},
 {click:'run',then:{go:'n4'},say:'Run the cell.'},
 {hl:['out'],say:'Two accounts come back. One is used by three vendors, and one by two.'},
 {go:'n5',type:{f:'q',s:'len(shared)'},say:'To get the number itself, type len of shared.'},
 {hl:['out'],say:'Two. Two bank accounts are used by more than one vendor. That is the answer to task one.'}]},
{title:'List the vendors that share an account',do:'Filter the vendor table to the shared accounts with <b>isin</b>, show the rows, and count them. (Task 2)',why:'The account numbers alone are not a finding. You need the vendors behind them, and who created each one.',acts:[
 {go:'n5',type:{f:'q',s:G2},d:10,say:'New cell. Keep the vendors whose bank account is in the shared list. Is in checks each row against that list. Then show four columns.'},
 {click:'run',then:{go:'n6'},say:'Run the cell.'},
 {hl:['out'],say:'Five vendors. Three share the first account, and two share the second. Look at who created them. That is your next question.'},
 {go:'n7',type:{f:'q',s:'len(sv)'},say:'Confirm the count with len of s v.'},
 {hl:['out'],say:'Five. Five vendors share a bank account with at least one other vendor. That is the answer to task two.'}]},
{title:'Total the invoices for those vendors',do:'Merge the invoices to the shared-account vendors on <b>VENDOR_ID</b> and sum the AMOUNT, rounded to 2 decimal places. (Task 3)',why:'Size the exposure. A finding with a value gets attention; a finding without one does not.',acts:[
 {go:'n7',type:{f:'q',s:G3},d:9,say:'New cell. Merge the invoices with the five vendors, on vendor I D. Merge keeps only the invoices that belong to those vendors.'},
 {hl:['q'],say:'Then sum the amount column, and round it to two decimal places. Without the round, Python can show a long tail of digits.'},
 {click:'run',then:{go:'n8'},say:'Run the cell.'},
 {hl:['out'],say:'Three hundred and sixty five thousand, eight hundred and seventy eight, point three three. That is the answer to task three.'},
 {go:'w1',type:{f:'n1',s:'2 bank accounts shared (B0003 by 3 vendors, B0018 by 2). 5 vendors. Their invoices total 365,878.33. Notebook saved as evidence.'},say:'Write the result with the rule you used, and keep the notebook. It shows every step, so anyone can re-run it.'}]}
]};
day.n=46;day.shown=3;day.title="Python basics: repeatable full-population tests";window.WD.days[46]=day;if(window.SIM)window.SIM.add(day);})();
