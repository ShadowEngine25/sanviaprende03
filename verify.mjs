import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html', import.meta.url),'utf8'),code=html.split('<script>')[1].split('</script>')[0];
const stub=()=>({innerHTML:'',matches(){return false},hidden:false,dataset:{},classList:{toggle(){},add(){},remove(){}},style:{},focus(){},setAttribute(){},addEventListener(){},showModal(){this.open=true},close(){this.open=false},scrollIntoView(){},querySelector(){return this},email:{validity:{valid:true}},children:[{},{}]});
const dom=new Map(),node=s=>{if(!dom.has(s))dom.set(s,stub());return dom.get(s)};
const storage=()=>{const values=new Map();return {setItem:(k,v)=>values.set(k,v),getItem:k=>values.get(k),removeItem:k=>values.delete(k)}};
const context={node,console,crypto,Blob,TextEncoder,structuredClone,URL,assert,document:{querySelector:node,querySelectorAll:()=>[],getElementById:node,documentElement:stub(),addEventListener(){}},window:{addEventListener(){},scrollTo(){},scrollY:0},location:{pathname:'/sanvi-aprende-3-0/',hash:'',search:''},history:{pushState(){},replaceState(){}},matchMedia:()=>({matches:false}),clearTimeout(){},clearInterval(){},setInterval(){},setTimeout(){},localStorage:storage(),sessionStorage:storage(),FormData:class{constructor(f){return Object.entries(f.data)}}};
const tests=(async function(){
 console.log('Inicio de las pruebas con datos ficticios y una interfaz simulada.');
 const visible=t=>assert(app.innerHTML.includes(t),'Falta '+t+' en '+page);
 const call=op=>action({},op);
 visible('Iniciar sesión');assert.equal(lessons.length,18);assert.equal(cases.length,24);assert.equal(bank.flat().length,20);
 go('registro');visible('Crea tu cuenta');
 const form={id:'register',email:{validity:{valid:true}},dataset:{},data:{email:'prueba@example.test',name:'Prueba de aula',password:'abcdefgh',section:'4° B'},querySelector:()=>({focus(){}})};
 await submit(form);assert.equal(findEmail('prueba@example.test').role,'Estudiante');let N=db.users.length;await submit(form);assert.equal(db.users.length,N);form.id='login';await submit(form);assert.equal(page,'inicio');visible('¡Hola, Prueba!');
 go('usuarios');assert.equal(page,'inicio');go('actividades');visible('Ejercicio de costos unitarios');
 await call('module:0');visible('¿Qué son los costos de producción?');await call('size:1');await call('contrast');assert.equal(prefs.size,2);assert.ok(prefs.contrast);
 await call('continue');visible('Ejemplo práctico');await call('continue');visible('Ponlo en práctica');await call('continue');visible('Pregunta 1 de 10');assert.equal(prefs.size,2);
 let before=totalProgress();const a=currentQuiz();await call('hint');visible('Pista 1 de 2');assert(!app.innerHTML.includes(a.qs[0].why));await call('hint');visible('Pista 2 de 2');
 for(let j=0;j<a.qs.length;j++){a.answers[j].sel=j===2?(a.qs[j].ans+1)%4:a.qs[j].ans;await call('sendanswer');visible(j===2?'Revisa tu respuesta':'¡Correcto!');await call('next')}
 assert.equal(page,'resultado');assert.equal(current.points,88);assert.equal(current.answers[0].h,2);assert.equal((app.innerHTML.match(/<article/g)||[]).length,1);visible('9 de 10 aciertos');visible(a.qs[2].why);assert(!app.innerHTML.includes(a.qs[1].why));assert(totalProgress()>before);assert.equal(pending().length,2);
 const first=current;await call('retry:'+first.id);assert.equal(currentQuiz().index,0);assert.equal(currentQuiz().answers[0].sel,-1);assert.equal(historyOf().length,1);assert.equal(historyOf()[0].points,88);
 console.log('Registro, correo duplicado, rol, lección, escala, pistas y corrección: 9/10, 88 puntos, 1 error y 1 intento conservado.');
 const student=user;logout();go('recuperar');visible('Recuperar contraseña');login(findUser('demo1'));visible('Evidencias de pruebas');visible('Alertas académicas');go('asignar');await call('editact');visible('Guardado automático');
 const q=bank[1][0];node('#editor').data={title:'Nueva actividad',module:topics[1],section:'4° B',prompt:q.prompt,ans:'B',o0:q.options[0],o1:q.options[1],o2:q.options[2],o3:q.options[3],h0:q.hints[0],h1:q.hints[1],tag:q.tag,why:q.why,reviewed:true};
 saveDraft();assert.ok(db.drafts[editor.id]);await submit({id:'editor',data:node('#editor').data});assert.equal(page,'asignar');visible('Nueva actividad');assert(assigned(student).some(t=>t.title==='Nueva actividad'));assert(!assigned(findUser('al5')).some(t=>t.title==='Nueva actividad'));
 login(student);assert(notices().some(n=>n.title==='Nueva actividad'));go('perfil');visible('Alto contraste');
 login(findUser('demo2'));go('reportes');visible('Estudiantes y alertas');assert.ok(alerts().length);studentInfo(student.id);assert(dlg.innerHTML.includes('Seguimiento tutorial'));
 login(findUser('demo3'));visible('Reporte institucional');assert.equal(reportData().length,3);let captured;download=(v)=>captured=v;exportExcel();assert(captured.size>3000);assert.equal(new Uint8Array(await captured.arrayBuffer())[0],80);
 login(findUser('demo4'));go('usuarios');visible('Crear usuario');assert.equal(findUser(student.id).role,'Estudiante');go('evidencias');matrix();assert(dlg.innerHTML.includes('HU18'));assert(dlg.innerHTML.includes('PI04'));assert.equal(db.proofs.length,0);
 for(let i=0;i<5;i++){login(findUser('demo'+i));for(const p of Object.keys(titles)){if(!canSee(p)||['editor','resultado'].includes(p))continue;go(p);assert(!app.innerHTML.includes('undefined'),'Dato vacío en '+p);assert(app.innerHTML.includes('id="contenido"'))}}
 console.log('Cinco perfiles, creación, borrador, asignación exclusiva y notificación, reportes, alertas, Excel y matriz de pruebas verificados.');
});
await runInNewContext(code.replace(/\}\)\(\);\s*$/,()=> 'return ('+tests.toString()+')();})();'),context);
