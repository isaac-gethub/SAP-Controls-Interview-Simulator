/* Adds the background briefing, the "your turn" step and the teach-back step to each unit, from units.js */
(function(){
var NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen'];
function unit(n){return (window.WU||[]).filter(function(u){return u.n===n})[0]}
window.dlabel=function(n){var u=unit(n);return u?'Unit '+u.id:'Unit '+n};
function toks(t){return t.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(function(w){return w.length>3})}
function best(sent,pts){var a=toks(sent),bi=-1,bs=0;pts.forEach(function(p,i){var b=toks(p),s=0;b.forEach(function(w){if(a.some(function(x){return x.slice(0,5)===w.slice(0,5)}))s++});s=s/Math.max(1,b.length);if(s>bs){bs=s;bi=i}});return bs>=.34?bi:-1}
function applyBrief(d){var u=unit(d.n);if(d.briefed||!u)return;d.briefed=true;var SIM=window.SIM,id='bf'+d.n;
 d.steps.forEach(function(s,i){s.aud=i+1});
 /* background */
 SIM.screens[id+'a']={kind:'web:notes',app:'Before you start',heading:'Unit '+u.id+': '+u.title,when:'Read this first',static:u.learn};
 SIM.screens[id+'b']={kind:'web:notes',app:'Before you start',heading:'Why this unit matters, and the file you will use',when:'Read this first',static:[['Why it matters',u.why],['The exercise file',u.intro],['How to use this watch-along','Watch the first '+NUM[d.shown]+' tasks worked on screen. Then do the remaining tasks yourself in the main app, which marks your answers.']]};
 var acts=[];u.learn.forEach(function(l,i){var a={hl:['s'+i],say:l[0]+'. '+l[1]};if(i===0)a.go=id+'a';acts.push(a)});
 acts.push({go:id+'b',hl:['s0'],say:'Why this matters. '+u.why});acts.push({hl:['s1'],say:u.intro});
 acts.push({hl:['s2'],say:'In this watch-along you see the first '+NUM[d.shown]+' tasks worked on screen. Then you do the rest yourself.'});
 d.steps.unshift({aud:0,title:'Before you start: the background',do:'Read or listen to the background first. Pause anywhere to take notes. Nothing to do in Excel yet.',acts:acts});
 /* your turn */
 var rest=u.tasks.slice(d.shown),k=d.steps.length;
 if(rest.length){SIM.screens[id+'t']={kind:'web:notes',app:'Your turn',heading:'Tasks '+(d.shown+1)+' to '+u.tasks.length+': do these yourself',when:u.file,static:rest.map(function(q,i){return ['Task '+(d.shown+1+i),q]})};
  var ta=[{go:id+'t',say:'Now it is your turn. Use the same method on the same file for the remaining tasks. Enter each answer in the Advanced Controls Skills app, which marks it and explains it.'}];
  rest.forEach(function(q,i){ta.push({hl:['s'+i],say:'Task '+(NUM[d.shown+1+i]||d.shown+1+i)+'. '+q})});
  d.steps.push({aud:k,title:'Your turn: the remaining tasks',do:'Open <b>'+u.file+'</b> and do tasks '+(d.shown+1)+' to '+u.tasks.length+' yourself. Enter your answers in the main app.',why:'You only learn the method by doing it. The main app checks every answer.',acts:ta});k++}
 /* teach-back */
 var tb=u.tb,st=[['The question',tb.prompt]].concat(tb.pts.map(function(p,i){return ['Key point '+(i+1),p]}));
 SIM.screens[id+'k']={kind:'web:notes',app:'Teach-back',heading:tb.title,when:'Model answer',static:st};
 var ka=[{go:id+'k',hl:['s0'],say:'Now the teach-back. The question is: '+tb.prompt},{hl:[],say:'Here is a model answer. Watch the key points light up as they are covered.'}],got=[];
 tb.model.match(/[^.!?]+[.!?]+/g).forEach(function(sn){sn=sn.trim();var b=best(sn,tb.pts);if(b>-1&&got.indexOf('s'+(b+1))<0)got=got.concat(['s'+(b+1)]);ka.push({hl:got.slice(),say:sn})});
 ka.push({hl:tb.pts.map(function(p,i){return 's'+(i+1)}),say:'Now record your own answer in your own words in the main app, then take the quiz.'});
 d.steps.push({aud:k,title:'Teach-back: the model answer',do:'Listen to the model answer. Then record your own teach-back in the main app and take the unit quiz.',why:u.why,acts:ka});}
window.applyBrief=applyBrief;})();
