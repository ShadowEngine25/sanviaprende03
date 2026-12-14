const titles={acceso:'Iniciar sesión',registro:'Registro',recuperar:'Recuperar cuenta',inicio:'Mi inicio',perfil:'Mi perfil',avisos:'Notificaciones',modulos:'Mis módulos',actividades:'Mis actividades',progreso:'Mi progreso',resultados:'Mis resultados',modulo:'Lección',quiz:'Cuestionario interactivo',resultado:'Resultados de tu evaluación',reportes:'Reportes',usuarios:'Usuarios',gestion:'Gestionar módulos',evidencias:'Evidencias de pruebas',asignar:'Actividades',editor:'Editar actividad'};
function login(u,remember=false){user=u;course=user.role===roles[3]?'Todas':user.section;period='Todos';grade='Todos';editor=null;current=null;try{localStorage.removeItem(sessionKey);sessionStorage.removeItem(sessionKey);(remember?localStorage:sessionStorage).setItem(sessionKey,u.id)}catch{}if(user.pref){prefs={...user.pref};applyPrefs()}go('inicio')}
function logout(){user=null;editor=null;current=null;course='4° B';try{localStorage.removeItem(sessionKey);sessionStorage.removeItem(sessionKey)}catch{}go('acceso')}
function canSee(p){if(!user)return ['acceso','registro','recuperar'].includes(p);if(['inicio','perfil','avisos'].includes(p))return true;
 if(user.role===roles[0])return ['modulos','actividades','progreso','resultados','modulo','quiz','resultado'].includes(p)&&!(p==='quiz'&&!currentQuiz())&&!(p==='resultado'&&!current);
 return p==='reportes'||(canTeach()&&['usuarios','gestion','asignar','evidencias','editor'].includes(p)&&!(p==='editor'&&!editor))}
function go(p,replace=false){closeModal();window.speechSynthesis?.cancel();showNav=false;if(!canSee(p))p=user?'inicio':'acceso';if(p!=='recuperar')resetEmail='';page=p;
 try{if(location.hash!=='#'+p)history[replace?'replaceState':'pushState']({page:p},'',location.pathname+location.search+'#'+p)}catch{}
 render();$('#contenido')?.focus({preventScroll:true});window.scrollTo(0,0);if(p==='quiz'&&prefs.audio)setTimeout(readAloud,100)}
function render(){clearInterval(quizTick);const isStudent=user?.role===roles[0];if(!canSee(page))page=user?'inicio':'acceso';
 document.title='Sanvi Aprende 3.0 · '+titles[page];
 let content;if(!user)content=page==='recuperar'?recoveryPage():accessPage();else if(page==='modulo')content=lessonPage();else if(page==='quiz')content=quizPage();else if(page==='resultado')content=resultPage();else if(page==='perfil')content=shell(profile());else if(page==='avisos')content=shell(`<div class="between"><h1>Notificaciones</h1>${link('Marcar como leídas','readall','tick')}</div><section class="panel stack">${notices().map(n=>b(`<span><b>${esc(n.title)}</b><small>${esc(n.text)}</small></span>${(db.read[user.id]||[]).includes(n.id)?'':`<span class="pill yellow">Nueva</span>`}`,'notice:'+n.id,'bell','activity soft')).join('')||'<p>Estás al día. No tienes avisos pendientes.</p>'}</section>`);else content=shell(isStudent?studentPage():staffPage());
 app.innerHTML=`<div class="site page-${page}">${bg()}<div class="inner">${content}</div></div>${footer()}`;
 if(page==='quiz')quizTick=setInterval(()=>{if($('#timer')&&currentQuiz())$('#timer').textContent=elapsed(currentQuiz())},1000)
}
function readAloud(){const r=$('#reading');if(r)speak(r.innerText)}
function refreshFocus(selector){const pos=window.scrollY;render();window.scrollTo(0,pos);if(selector){const el=$(selector);if(el){if(!el.matches('input,button,textarea,select'))el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}}}
function updatePrefs(){applyPrefs();if(user){user.pref={...prefs};save()}
 $$('.sizes').forEach(el=>{el.children[0].disabled=prefs.size===0;el.children[1].disabled=prefs.size===4});
 $$('[data-do="toggleaudio"]').forEach(el=>el.setAttribute('aria-checked',String(prefs.audio)));$$('[data-do="contrast"]').forEach(el=>el.setAttribute('aria-checked',String(prefs.contrast)));$$('#scale').forEach(el=>el.textContent=[90,100,115,130,150][prefs.size]+' %');if(!prefs.audio)window.speechSynthesis?.cancel()}
function help(){const q=currentQuiz();modal('Ayuda y soporte',`<div class="stack">${page==='quiz'&&q?`<h3>${esc(q.qs[q.index].tag)}</h3><p>${lessons[initial[q.m]].content}</p><div class="note yellow">${lessons[initial[q.m]].example}</div><p>Usa «Solicitar pista» para recibir una orientación más precisa. Solo se descuentan dos puntos si aciertas después de pedir ayuda.</p>`:`<h3>¿Cómo empiezo?</h3><p>${user?.role==='Estudiante'?'En Mis módulos, selecciona Continuar. Lee el contenido, revisa un ejemplo y abre la actividad. Al terminar podrás revisar tus errores y volver a intentarlo.':'En Asignar actividades, crea preguntas y elige la sección. Revisa las entregas en el reporte de progreso.'}</p>`}<p>Usa Tab para recorrer los controles, Enter para activarlos y las flechas para seleccionar una alternativa. Pulsa Esc para cerrar este panel.</p>${b('Ajustar accesibilidad','access','access','btn outline')}</div>`)}
function nextQuestion(direction){
 let a=currentQuiz();if(!a)return;const j=a.index+direction;
 if(j>=a.qs.length){const missing=a.answers.filter(r=>!r.sent).length;if(missing)return modal('Preguntas sin enviar',`<p>Quedan ${missing} preguntas sin enviar. Si terminas ahora, contarán como cero puntos.</p><div class="end">${b('Revisar pendientes','missing','','btn outline')}${b('Finalizar','finish')}</div>`);return finishQuiz()}
 if(j<0)return;a.index=j;save();window.speechSynthesis?.cancel();refreshFocus('legend');if(prefs.audio)readAloud()
}
async function action(el,cmd=el.dataset.do){
 let [op,id,k]=cmd.split(':'),i=Number(id);
 if(op==='go'){return go(id)}
 if(op==='eye'){let input=document.getElementById(id),shown=input.type==='text';input.type=shown?'password':'text';el.innerHTML=icon(shown?'eye':'hide');el.setAttribute('aria-label',shown?'Mostrar contraseña':'Ocultar contraseña');el.title=el.getAttribute('aria-label');return}
 if(op==='demo')return demoDialog();
 if(op==='demoIn'&&(!user||user.demo))return login(findUser('demo'+id));
 if(op==='close')return closeModal();
 if(op==='access')return modal('Opciones de lectura',accessibility());
 if(op==='size'){prefs.size=Math.max(0,Math.min(4,prefs.size+i));return updatePrefs()}
 if(op==='toggleaudio'){prefs.audio=!prefs.audio;updatePrefs();if(prefs.audio&&$('#reading'))readAloud();return}
 if(op==='contrast'){prefs.contrast=!prefs.contrast;return updatePrefs()}
 if(op==='defaultPrefs'){prefs={size:1,contrast:false,audio:false};return updatePrefs()}
 if(!user)return;
 if(op==='logout')return logout();
 if(op==='menu'){showNav=!showNav;el.setAttribute('aria-expanded',showNav);$('.navlinks').classList.toggle('open',showNav);return}
 if(op==='account')return accountDialog();
 if(op==='help')return help();
 if(op==='focus'){const e=id==='email'?$('#datos input[name="email"]'):document.getElementById(id);if(e){e.tabIndex=id==='email'?0:-1;e.focus();e.scrollIntoView({block:'center'})}return}
 if(op==='password'&&!user.demo)return modal('Cambiar contraseña',`<form class="stack" id="passwordform">${passfield('Contraseña actual','previous')}${passfield('Nueva contraseña','updated','new-password')}${warnBox}<button class="btn">Guardar contraseña</button></form>`);
 if(op==='session')return modal('Administrar sesión',`<p>${esc(user.name)} · ${user.role}</p><p>Esta sesión y sus datos corresponden a este navegador.</p>${b('Cerrar sesión','logout','logout')}`);
 if(op==='readall'){db.read[user.id]=notices().map(t=>t.id);save();return render()}
 if(op==='notice'){const n=notices().find(a=>a.id===id);if(n){(db.read[user.id]??=[]).push(id);save();return action(el,n.op)}return}
 if(user.role===roles[0]){
 switch(op){
 case 'resources':return modal('Recursos de aprendizaje',`<div class="menulist">${allowedMods().map(m=>b(topics[m],'module:'+m,moduleIcon(m),'menuline')).join('')}</div>`);
 case 'module':return enterModule(i);
 case 'study':return enterModule(i,Number(k));
 case 'unit':unit=unit===i?-1:i;refreshFocus(`[data-do="${cmd}"]`);if($('.unitlist'))$('.unitlist').open=true;return;
 case 'lesson':markLesson();lesson=i;unit=lessons[i].u;tab=0;db.last[user.id][mod]=i;save();refreshFocus('.lessonbody h1');return;
 case 'tab':tab=i;refreshFocus(`[data-do="${cmd}"]`);return;
 case 'continue':{if(tab<2){tab++;if(tab===2)markLesson();refreshFocus('.theory h2');return}markLesson();const a=assigned().find(t=>t.m===mod&&!completed(t))||assigned().find(t=>t.m===mod);if(a)return startQuiz(a.id);return go('modulos')}
 case 'listen':return readAloud();
 case 'start':return startQuiz(id);
 case 'newquiz':case 'retry':return startQuiz(id,true);
 case 'result':current=historyOf().find(a=>a.id===id);return go('resultado');
 case 'hint':case 'sendanswer':{let a=currentQuiz(),r=a.answers[a.index];if(r.sent)return;
 if(op==='hint'){r.h=Math.min(2,r.h+1);save();refreshFocus('.hint');return}
 if(r.sel===-1){notify('Selecciona una alternativa antes de enviarla.');$('#reading input')?.focus();return}
 r.sent=true;save();refreshFocus('.question .note');return}
 case 'prev':return nextQuestion(-1);
 case 'next':{const a=currentQuiz(),r=a.answers[a.index];if(!r.sent&&r.sel!==-1)return action(el,'sendanswer');return nextQuestion(1)}
 case 'missing':{let a=currentQuiz();a.index=a.answers.findIndex(v=>!v.sent);closeModal();save();return refreshFocus('legend')}
 case 'finish':{let a=currentQuiz();a.answers.forEach(x=>{if(!x.sent)x.sel=-1});return finishQuiz()}
 }return}
 if(op==='student')return studentInfo(id);
 if(op==='print')return window.print();
 if(op==='xlsx')return exportExcel();
 if(!canTeach())return;
 switch(op){
 case 'matrix':return matrix();
 case 'upload':return proofForm(i);
 case 'proof':case 'editproof':case 'removeproof':case 'confirmproof':case 'downproof':return proofAction(op,id);
 case 'edituser':return userForm(id);
 case 'visibility':db.hidden=db.hidden.includes(i)?db.hidden.filter(n=>n!==i):db.hidden.concat(i);save();render();break;
 case 'editact':case 'draft':return openEditor(id,op==='draft');
 case 'discard':delete db.drafts[id];save();render();break;
 case 'preview':{if(!id)saveDraft();const a=id?db.items.find(x=>x.id===id):editor;return modal('Vista previa',`<h3>${esc(a.title||'Actividad sin título')}</h3><p>${a.section} · ${dt(a.due)} · ${dueText(a.due)}</p>${a.qs.map((q,j)=>`<div class="soft stack"><b>${j+1}. ${esc(q.prompt)}</b>${q.options.map((o,n)=>`<p>${'ABCD'[n]}. ${esc(o)} ${n===q.ans?icon('check'):''}</p>`).join('')}<p>${esc(q.why)}</p></div>`).join('')}`,true)}
 case 'bank':saveDraft();return modal('Banco de preguntas',`<p>${topics[editor.m]} · Selecciona una pregunta para incorporarla y editarla antes de publicar.</p><div class="menulist">${bank[editor.m].map((q,j)=>b(esc(q.prompt),'useq:'+j,'plus','menuline')).join('')}</div>`,true);
 case 'setq':case 'addq':case 'removeq':case 'useq':{
 saveDraft();if(op==='setq')editor.active=i;else if(op==='removeq'&&editor.qs.length>1){editor.qs.splice(editor.active,1);editor.active=0}else if(op==='addq'||op==='useq'){
 let q=op==='useq'?structuredClone(bank[editor.m][i]):blankQuestion();
 if(op==='useq'&&!editor.qs[editor.active].prompt)editor.qs[editor.active]=q;else{editor.qs.push(q);editor.active=editor.qs.length-1}}
 closeModal();db.drafts[editor.id]=structuredClone(editor);save();refreshFocus('[name="prompt"]');break}
 }}
document.addEventListener('click',e=>{const el=e.target.closest('button[data-do]');if(el){e.preventDefault();action(el).catch(err=>{console.error(err);notify('No se pudo completar esta acción. Comprueba el almacenamiento del navegador.')})}});
document.addEventListener('submit',async e=>{e.preventDefault();let f=e.target,submitter=e.submitter;if(submitter)submitter.disabled=true;try{await submit(f)}catch(err){console.error(err);problem(f,'No se pudo guardar la información. Revisa el espacio disponible y los permisos de este navegador.')}finally{if(submitter)submitter.disabled=false}});
document.addEventListener('input',e=>{if(e.target.form?.id==='editor')saveDraft()});
document.addEventListener('change',e=>{const el=e.target;
 if(el.name==='answer'&&currentQuiz()){let a=currentQuiz(),r=a.answers[a.index];if(!r.sent){r.sel=Number(el.value);save();$$('.option').forEach((n,j)=>n.classList.toggle('chosen',j===r.sel))}}
 if(el.closest('.filters')){if(el.name==='course')course=el.value;if(el.name==='period')period=el.value;if(el.name==='grade'){grade=el.value;course='Todas'}refreshFocus('.filters [name="'+el.name+'"]')}
 if(el.dataset.preference){user[el.dataset.preference]=el.checked;save();refreshFocus('[data-preference="'+el.dataset.preference+'"]')}
 if(el.id==='photo'&&el.files[0]){const file=el.files[0];if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>600000)return notify('Elige una imagen JPG, PNG o WEBP de hasta 600 KB.');const r=new FileReader();r.onload=()=>{const prev=user.photo;user.photo=r.result;if(!save())user.photo=prev;render()};r.readAsDataURL(file)}
});
document.addEventListener('dragover',e=>{if(e.target.closest('#dropzone'))e.preventDefault()});
document.addEventListener('drop',e=>{if(e.target.closest('#dropzone')&&canTeach()){e.preventDefault();const f=e.dataTransfer.files[0];if(f)proofForm(f.type.includes('video')?1:f.type.includes('pdf')?3:0,null,f)}});
dlg.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
$('#skip').addEventListener('click',e=>{e.preventDefault();$('#contenido')?.focus()});
window.addEventListener('popstate',()=>{const v=location.hash.slice(1);if(v!=='contenido')go(v,true)});
window.addEventListener('storage',e=>{if(e.key===stateKey&&e.newValue){db=JSON.parse(e.newValue);if(user){user=findUser(user.id);if(!user||user.inactive)return logout();if(!dlg.open&&!['editor','perfil','quiz'].includes(page))render()}}});
try{user=findUser(sessionStorage.getItem(sessionKey)||localStorage.getItem(sessionKey));if(user?.inactive)user=null}catch{}
if(!loadObject(stateKey))save();applyPrefs();go(location.hash.slice(1)||(user?'inicio':'acceso'),true)
