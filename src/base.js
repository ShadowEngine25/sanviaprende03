const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),app=$('#app'),dlg=$('#modal');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID?.()||[...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
const mean=a=>a.length?Math.round(a.reduce((s,n)=>s+n,0)/a.length):0;
const dt=(n,opts={day:'numeric',month:'short',year:'numeric'})=>new Date(n).toLocaleDateString('es-PE',{...opts,timeZone:'America/Lima'}).replaceAll('.','');
const shortDate=n=>dt(n,{day:'numeric',month:'short'});
const localTime=n=>new Date(Number(n)-18e6).toISOString().slice(0,16);
const today=()=>localTime(Date.now()).slice(0,10);
const dueText=n=>shortDate(n)+' · '+localTime(n).slice(11);
const opt=(a,sel)=>a.map(x=>`<option ${String(x)===String(sel)?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('');
const paths={
 home:'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a9 7 0 0 1 18 0Z',
 people:'M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a8 5 0 0 1 16 0v2M17 3a4 4 0 0 1 0 8m2 4q4 1 4 6',
 add:'M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-8 11-7m5-2v9m-4.5-4.5h9',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
 eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hide:'M3 3l18 18M9 5q7-2 13 7l-3 4M5 7l-3 5q7 10 14 6m-7-8a3 3 0 0 0 5 4',
 next:'M3 12h18m-7-7 7 7-7 7',back:'M21 12H3m7-7-7 7 7 7',right:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',up:'m5 15 7-7 7 7',
 book:'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',
 target:'M20.5 10A9 9 0 1 1 14 3.5M16 11a4.5 4.5 0 1 1-3-3.5M12 12l7-7m-2 2V4l4-3v3h2l-3 3z',
 chat:'M12 3q10 0 10 8.5T12 20H8l-5 2 1-5Q2 15 2 11.5 2 3 12 3ZM7 12h.35m4.5 0h.35m4.5 0h.35',
 chart:'M3 14h3v7H3zm7-5h3v12h-3zm7-6h3v18h-3z',task:'M8 5H4v17h16V5h-4M9 2h6l1 5H8zM8 14l3 3 5-6',
 bell:'M4 17h16l-2-3V9a6 6 0 1 0-12 0v5zM10 21q2 2 4 0M12 2V1',
 gear:'M10 2h4l.7 2.4 2.3.9 2.2-1.1 2.6 3.1-1.4 2 .6 2.1 2 1.4-1 3.7-2.5.1-1.5 1.9.2 2.4-3.7 1.3-1.6-1.8h-2L9 22l-3.5-1.5.4-2.5-1.4-1.8-2.6-.3L1.4 12 3.5 11l.9-2.3-1.3-2L6 4l2 1.3 1.6-.8zM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0',
 help:'M22 12A10 10 0 1 1 2 12 10 10 0 1 1 22 12M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.2',
 logout:'M10 3H3v18h7m-1-9h13m-6-6 6 6-6 6',
 cross:'M5 5l14 14M19 5 5 19',check:'m4 12 5 5L20 6',tick:'M22 12A10 10 0 1 1 2 12 10 10 0 1 1 22 12M7 12l3 3 7-7',
 access:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M6 8q6 2 12 0m-6 2v3m-3 6 3-6 3 6M13 6a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 factory:'M2 21V10l6-5v5l6-5v5h2l1-8h3l2 19ZM6 15h1m4 0h1m4 0h1',
 tag:'M2 14 13 3h8v8L10 22zM17 7h.15M13 12q-1-3-3-1c-2 2 3 3 1 5q-2 2-4-1m5-6-1 1m-2 6-1 1',
 calc:'M5 2h14q1 0 1 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 1-2ZM4 8h16M8 12h.3m3.7 0h.3m3.7 0h.3M8 16h.3m3.7 0h.3m3.7 0h.3M8 19h.3m3.7 0h.3m3.7 0h.3',
 coins:'M3 11a6 2.5 0 1 0 12 0 6 2.5 0 1 0-12 0v8a6 2.5 0 0 0 12 0v-8M3 15a6 2.5 0 0 0 12 0M9 5a6 2.5 0 1 0 12 0A6 2.5 0 1 0 9 5v3m12-3v12q0 2-6 2m6-10q0 2-6 2m6 2q0 2-6 2',
 calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M7 14h.2M12 14h.2M17 14h.2M7 18h.2M12 18h.2',
 clock:'M21 13a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 8v5l3 2M9 1h6',
 audio:'M3 9v6h4l5 5V4L7 9ZM16 8q4 4 0 8m3-11q7 7 0 14',
 contrast:'M22 12A10 10 0 1 1 2 12 10 10 0 1 1 22 12M12 2v20M15 4v16m3-14v12m2-10v8',
 grad:'M1 9 12 4l11 5-11 5zM5 11v6q7 5 14 0v-6m3-1v7',
 bulb:'M9 17h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9ZM10 20h4m-3 2h2',
 edit:'m3 17 13-14 5 5L7 21l-5 1zm10-11 5 5',
 repeat:'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6M21 13a9 9 0 0 1-16 5l-2-3m0 6v-6h6',
 medal:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 14l-4 8 5-2 3 2 1-6 2 6 3-2 4 2-4-8M16 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 trophy:'M6 3h12v5q0 8-6 8T6 8ZM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 5v5m-5 0h10',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6',
 play:'M6 3v18l15-9z',bolt:'M14 2 3 14h8l-1 8 11-12h-8Z',layers:'M2 7 12 2l10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 upload:'M6 18a5 5 0 0 1-1-10 7 7 0 0 1 14 0 5 5 0 0 1-1 10M12 22V11m-4 4 4-4 4 4',
 download:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',plus:'M3 12h18M12 3v18',menu:'M3 6h18M3 12h18M3 18h18',
 key:'M22 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0M11 12l-9 9m1-1 2 2m1-5 2 2m7-14h.2',
 shield:'m3 5 9-3 9 3q1 12-9 17Q2 17 3 5Zm5 6 3 3 5-5',
 alert:'M12 2 1 21h22zM12 9v5m0 3v.3',star:'m12 2 3 6 7 2-5 5 1 7-6-3-6 3 1-7-5-5 7-2z'
};
function icon(name,extra=''){return `<svg aria-hidden="true" focusable="false" class="ico ${extra}" viewBox="0 0 24 24" fill="${['bolt','play','chart'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]||paths.file}"/></svg>`}
function art(type='duo',alt=''){return `<span class="art ${type}" ${alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"'}></span>`}
const moduleIcon=m=>['factory','tag','calc'][m];
function b(label,op,ic='',cls='btn',a=''){return `<button type="button" class="${cls}" data-do="${esc(op)}" ${a}>${ic?icon(ic):''}${label}</button>`}
const ib=(label,op,ic,cls='iconbtn')=>b('',op,ic,cls,`aria-label="${esc(label)}" title="${esc(label)}"`);
const link=(label,op,ic='')=>b(label,op,ic,'link');
const btnNext=(label,op,cls='btn')=>b(label+icon('next'),op,'',cls);
function field(caption,name,type='text',value='',atts='',symbol=''){return `<label class="field"><span>${symbol?icon(symbol):''}${caption}</span><input name="${name}" type="${type}" value="${esc(value)}" ${atts}></label>`}
function sel(title,name,list,val,attrs=''){return `<label class="field"><span>${title}</span><select name="${name}" ${attrs}>${opt(list,val)}</select></label>`}
function bar(n,title='Avance'){return `<div class="bar" role="progressbar" aria-label="${esc(title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n}"><i style="width:${n}%"></i></div>`}
function ring(n,txt='Avance general'){return `<div class="ring" style="--pct:${n}%"><div><strong>${n}%</strong><span>${txt}</span></div></div>`}
const color=i=>['blue','mint','yellow','violet','rose'][i%5];
function cardTitle(ic,title,more=''){return `<div class="between title"><h2>${icon(ic)}${title}</h2>${more}</div>`}
const warnBox='<p role="alert" class="error" hidden></p>';
const stateKey='sanvi:3.0:v1',sessionKey='sanvi:sesion',prefKey='sanvi:preferencias';
function seed(){
 const now=Date.now(),day=86400000;
 const users=roleNames.map((name,i)=>({id:'demo'+i,name,role:roles[i],section:'4° B',email:roles[i].toLowerCase()+'@sanvi.demo',demo:true,since:now-120*day}));
 const attempts=[],items=topics.map((s,i)=>({id:'a'+i,m:i,title:['Ejercicio de costos unitarios','Cálculo del precio','Plan de presupuesto'][i],due:Date.parse(localTime(now+[2,4,5][i]*day).slice(0,10)+'T23:59:00-05:00'),section:'Todas',qs:bank[i],created:now-i,author:'demo1',live:true}));
 const names=['Valeria Rojas','Mateo Silva','Camila Pérez','Diego Morales','Lucía Ramos','Mauro Díaz','Sara López','Gabriel Torres','Marco Solís','Carmen Peña','Elena Sosa','Diego Arias','Eva García','Patricia Luque','Sofía Vera'];
 for(let i=0;i<names.length;i++){
   let id='al'+i;users.push({id,name:names[i],role:roles[0],section:['4° B','4° A','5° A'][Math.floor(i/5)],since:now-30*day,email:id+'@sanvi.demo',demo:true});
   let scores=[90,80,70,50,40,60,70,80,90,50,80,60,50,90,70];
   for(let m=0;m<(i%5<2?3:i%5<4?2:1);m++)attempts.push(exampleAttempt(id,m,scores[i],i+m+1));
 }
 function exampleAttempt(user,m,score,d){let a=items[m],qs=a.qs,correct=Math.round(score*qs.length/100);let answers=qs.map((q,i)=>({sel:i<correct?q.ans:(q.ans+1)%4,h:0}));return {id:uid(),user,activity:'practica'+m,m,title:'Práctica de '+topics[m].toLowerCase(),date:now-day*d,answers,qs,points:correct*10,max:qs.length*10,score:Math.round(correct*100/qs.length),demo:true}}
 for(let i=0;i<3;i++)attempts.push(exampleAttempt('demo0',i,[90,80,80][i],i+1));
 return {users,items,attempts,progress:{demo0:[[0,1,2,4,5,6,7,8,9,10,11,12,13,14,15],[6,7],[10,11,12]]},last:{},ongoing:{},proofs:[],notes:[],read:{},drafts:{},audit:[],hidden:[],started:now}
}
function loadObject(key){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
let db=loadObject(stateKey)||seed(),prefs=loadObject(prefKey)||{size:1,contrast:false,audio:false},user=null;
let page='acceso',mod=0,lesson=3,unit=1,tab=0,course='4° B',grade='Todos',period='Todos',msgTimer,photoUrl='',lastFocus=null,rolePick=0,picked=null,current=null,reportTarget=null,quizTick,resetEmail='',editor=null,proofFile=null,blobUrl='',showNav=false;
function save(){try{localStorage.setItem(stateKey,JSON.stringify(db));return true}catch{notify('No se pudo guardar en este navegador. Revisa el espacio disponible.');return false}}
function notify(t){clearTimeout(msgTimer);let out=$('#toast');out.textContent=t;out.classList.add('show');msgTimer=setTimeout(()=>out.classList.remove('show'),4400)}
function problem(form,msg){let e=form.querySelector('.error');if(!e){notify(msg);return}e.hidden=false;e.textContent=msg;e.tabIndex=-1;e.focus()}
function applyPrefs(){document.documentElement.style.fontSize=[90,100,115,130,150][prefs.size]+'%';document.documentElement.classList.toggle('contrast',prefs.contrast);document.documentElement.classList.toggle('enlarged',prefs.size>=2);document.documentElement.classList.toggle('huge',prefs.size>=3);try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch{}}
function modal(title,body,wide=false){if(!dlg.open)lastFocus=document.activeElement;dlg.className=wide?'wide':'';dlg.innerHTML=`<div class="between"><h2 id="modaltitle">${esc(title)}</h2>${ib('Cerrar','close','cross')}</div>${body}`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function closeModal(){if(dlg.open){dlg.close();if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}if(blobUrl){URL.revokeObjectURL(blobUrl);blobUrl=''}}
function speak(text){if(!('speechSynthesis' in window)){notify('La lectura en voz alta requiere un navegador con síntesis de voz.');return}
 let active=speechSynthesis.speaking;speechSynthesis.cancel();if(active){notify('Lectura detenida.');return}const a=new SpeechSynthesisUtterance(text);a.lang='es-PE';a.rate=0.94;a.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))notify('No hay una voz disponible. Revisa las opciones de voz del dispositivo.')};speechSynthesis.speak(a)}
function findUser(id){return db.users.find(x=>x.id===id)}
function historyOf(id=user.id){return db.attempts.filter(x=>x.user===id).sort((a,b)=>b.date-a.date)}
function assigned(u=user){return db.items.filter(a=>a.live&&!db.hidden.includes(a.m)&&(a.section==='Todas'||a.section===u.section))}
function completed(a,id=user.id){return db.attempts.some(x=>x.user===id&&x.activity===a.id)}
function pending(u=user){return assigned(u).filter(a=>!completed(a,u.id)).sort((a,b)=>a.due-b.due)}
function allowedMods(){return topics.map((_,i)=>i).filter(m=>!db.hidden.includes(m))}
function studied(m,u=user){return db.progress[u.id]?.[m]||[]}
function advancement(m,u=user){const [start,end]=windows[m],a=assigned(u).filter(x=>x.m===m);return Math.round(100*(studied(m,u).length+a.filter(t=>completed(t,u.id)).length)/(end-start+a.length))}
function totalProgress(u=user){return mean(allowedMods().map(m=>advancement(m,u)))}
function markLesson(){db.progress[user.id]??=[[],[],[]];let arr=db.progress[user.id][mod];if(!arr.includes(lesson))arr.push(lesson);db.last[user.id]??={};db.last[user.id][mod]=lesson;save()}
function enterModule(m,idx){if(db.hidden.includes(m)){notify('El módulo está desactivado.');return}mod=m;lesson=idx??db.last[user.id]?.[m]??initial[m];unit=lessons[lesson].u;tab=0;go('modulo')}
function currentQuiz(){return db.ongoing[user?.id]}
const canTeach=()=>user&&[roles[1],roles[4]].includes(user.role);
function notices(){
 if(user.role!==roles[0])return alerts().map((a,i)=>({id:'risk'+a.id+historyOf(a.id).length,title:'Seguimiento de '+a.name,text:'Su promedio está por debajo del 60 %. Revisa sus resultados.',op:'student:'+a.id}));
 const all=[];if(user.reminders!==false)pending().forEach(a=>all.push({id:a.id+'_'+a.due,title:a.title,text:'Entrega hasta el '+dueText(a.due)+'.',op:'start:'+a.id}));
 if(user.achieves!==false)historyOf().filter(a=>!a.demo).slice(0,4).forEach(a=>all.push({id:a.id,title:'Resultado disponible',text:a.title+' · '+a.score+' %',op:'result:'+a.id}));
 if(user.news)all.push({id:'welcome',title:'Recursos de aprendizaje',text:'Revisa los ejemplos y escucha las lecciones en voz alta.',op:'go:modulos'});return all
}
function unread(){return notices().filter(n=>!(db.read[user.id]||[]).includes(n.id)).length}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function storeFile(method,id,file){const d=await new Promise((ok,no)=>{const r=indexedDB.open('SanviArchivos',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});try{return await new Promise((ok,no)=>{const t=d.transaction('files',method==='get'?'readonly':'readwrite'),s=t.objectStore('files'),r=method==='put'?s.put(file,id):s[method](id);t.oncomplete=()=>ok(r.result);t.onabort=()=>no(t.error);t.onerror=()=>no(t.error)})}finally{d.close()}}
function audit(text){db.audit.unshift({who:user?.name||'Registro',text,date:Date.now()});save()}
