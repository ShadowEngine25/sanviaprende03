function exportExcel(){
 const enc=new TextEncoder(),files=[],stamp=dt(Date.now());
 const rows=[['Sanvi Aprende 3.0 · Reporte institucional'],[subject,grade,course,period,stamp],reportLabels,...reportData()];
 const declarations='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',relBase='http://schemas.openxmlformats.org/officeDocument/2006/relationships',wbns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
 const add=(path,x)=>files.push([enc.encode(path),enc.encode(declarations+x)]);
 add('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
 const rel=ar=>'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+ar.map(([type,target],i)=>`<Relationship Id="rId${i+1}" Type="${relBase}/${type}" Target="${target}"/>`).join('')+'</Relationships>';
 add('_rels/.rels',rel([['officeDocument','xl/workbook.xml']]));
 add('xl/workbook.xml',`<workbook xmlns="${wbns}" xmlns:r="${relBase}"><sheets><sheet name="Resultados" sheetId="1" r:id="rId1"/></sheets></workbook>`);add('xl/_rels/workbook.xml.rels',rel([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]));
 add('xl/styles.xml',`<styleSheet xmlns="${wbns}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="12"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF07599C"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFill="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`);
 add('xl/worksheets/sheet1.xml',`<worksheet xmlns="${wbns}"><cols><col min="1" max="1" width="38" customWidth="1"/><col min="2" max="5" width="22" customWidth="1"/></cols><sheetData>${rows.map((r,i)=>`<row r="${i+1}" ht="24" customHeight="1">${r.map((v,j)=>`<c r="${'ABCDE'[j]}${i+1}" s="${i===2||!i?1:0}" ${typeof v==='number'?`t="n"><v>${v}</v>`:`t="inlineStr"><is><t>${esc(v)}</t></is>`}</c>`).join('')}</row>`).join('')}</sheetData><mergeCells count="1"><mergeCell ref="A1:E1"/></mergeCells></worksheet>`);
 const u16=n=>[n&255,n>>>8&255],u32=n=>[...u16(n),...u16(n>>>16)],zip=[],dir=[];
 for(const [name,bytes] of files){let crc=-1;for(let c of bytes){crc^=c;for(let k=0;k<8;k++)crc=crc>>>1^(crc&1?0xedb88320:0)}const head=[20,0,0,0,0,0,0,0,33,0,...u32(~crc),...u32(bytes.length),...u32(bytes.length),...u16(name.length),0,0];dir.push(80,75,1,2,20,0,...head,...new Array(10).fill(0),...u32(zip.length),...name);zip.push(80,75,3,4,...head,...name,...bytes)}
 download(new Blob([new Uint8Array([...zip,...dir,80,75,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(dir.length),...u32(zip.length),0,0])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'Sanvi_Reporte_'+today()+'.xlsx')
}
async function proofAction(op,id){
 const p=db.proofs.find(x=>x.id===id);if(!p||!canTeach())return;
 if(op==='editproof')return proofForm(0,p);
 if(op==='removeproof')return modal('Eliminar evidencia',`<p>¿Quieres eliminar el registro y el archivo de ${esc(p.title)}?</p><div class="end">${b('Cancelar','close','','btn outline')}${b('Eliminar','confirmproof:'+id)}</div>`);
 if(op==='confirmproof'){await storeFile('delete',id);db.proofs=db.proofs.filter(x=>x.id!==id);save();closeModal();render();return}
 const blob=await storeFile('get',id);if(!blob)return notify('El archivo no está disponible en este navegador.');
 if(op==='downproof')return download(blob,p.filename);
 closeModal();blobUrl=URL.createObjectURL(blob);modal(p.title,`<p>${esc(p.test)} · ${esc(p.status)}</p><p>${esc(p.note)}</p>${blob.type.startsWith('image/')?`<img class="proofpreview" src="${blobUrl}" alt="${esc(p.title)}">`:blob.type==='video/mp4'?`<video controls class="proofpreview" src="${blobUrl}"></video>`:`<object class="proofpreview" data="${blobUrl}" type="application/pdf" aria-label="Documento de prueba">Descarga el PDF para consultarlo.</object>`}${b('Descargar archivo','downproof:'+id,'download')}`,true)
}
async function hash(text,salt){const en=new TextEncoder(),k=await crypto.subtle.importKey('raw',en.encode(text),'PBKDF2',false,['deriveBits']);const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:en.encode(salt),iterations:210000},k,256);return [...new Uint8Array(bytes)].map(n=>n.toString(16).padStart(2,'0')).join('')}
function findEmail(email){return db.users.find(u=>u.email.toLowerCase()===email.trim().toLowerCase())}
async function createUser(f,d,admin){
 const u=admin&&f.dataset.id?findUser(f.dataset.id):null;
 if(admin&&user?.role!==roles[4]||u?.demo)return;
 if(!d.name.trim()||!f.email.validity.valid||!d.email.trim())return problem(f,'Escribe tu nombre y un correo válido.');
 if(db.users.some(a=>a.email.toLowerCase()===d.email.trim().toLowerCase()&&a!==u))return problem(f,'Ya existe una cuenta con ese correo. Inicia sesión o recupera tu contraseña.');
 if(!u&&d.password.length<8)return problem(f,'La contraseña debe tener al menos 8 caracteres.');
 const key=uid().replaceAll('-','').slice(-12).toUpperCase(),salt=uid();
 const data={name:d.name.trim(),email:d.email.trim().toLowerCase(),role:admin?d.role:roles[0],section:d.section,inactive:!!d.inactive};
 if(u){Object.assign(u,data);audit('Actualizó la cuenta de '+data.name+' · '+data.role);if(u===user&&u.inactive)return logout();closeModal();render();notify('Usuario actualizado.');return}
 const created={...data,id:uid(),since:Date.now(),salt,pw:await hash(d.password,salt),recovery:await hash(key,salt)};
 if(findEmail(d.email))return problem(f,'Ya existe una cuenta con ese correo.');
 db.users.push(created);if(!save()){db.users.pop();return problem(f,'No se pudo crear la cuenta. Comprueba el almacenamiento del navegador.')}
 if(admin)audit('Creó la cuenta de '+data.name+' · '+data.role);
 if(!admin)go('acceso');else render();
 modal('Cuenta creada',`<p>Guarda este código para recuperar la contraseña en este navegador. Se muestra una sola vez.</p><strong class="code">${key}</strong><p>El registro es local. No se envía un correo de confirmación.</p>${b(admin?'Listo':'Iniciar sesión','close','check')}`);
 if(!admin)$('#login').email.value=data.email
}
async function submit(f){
 const d=Object.fromEntries(new FormData(f));
 switch(f.id){
 case 'login':{
 if(!d.email.trim()||!f.email.validity.valid)return problem(f,'Ingresa un correo electrónico válido.');
 if(!d.password)return problem(f,'Ingresa tu contraseña para continuar.');
 const u=findEmail(d.email);if(u?.demo)return problem(f,'Para entrar con un perfil de ejemplo, selecciona Acceso de prueba.');
 if(!u||u.inactive||await hash(d.password,u.salt)!==u.pw)return problem(f,'Correo o contraseña incorrectos. Revisa tus datos y vuelve a intentarlo.');
 return login(u,!!d.remember)}
 case 'register':case 'edituser':return createUser(f,d,f.id==='edituser');
 case 'recovery':{if(!d.email||!f.email.validity.valid)return problem(f,'Ingresa un correo electrónico válido.');const u=findEmail(d.email);if(!u||u.demo||u.inactive)return problem(f,'No hay una cuenta personal activa con ese correo en este navegador.');resetEmail=u.email;render();$('#reset input').focus();break}
 case 'reset':{const u=findEmail(resetEmail);if(!u||await hash(d.key.trim().toUpperCase(),u.salt)!==u.recovery)return problem(f,'El código no es válido. Comprueba el que guardaste al registrarte.');if(d.resetpw.length<8)return problem(f,'Usa al menos 8 caracteres.');u.pw=await hash(d.resetpw,u.salt);save();go('acceso');notify('Contraseña actualizada. Ya puedes iniciar sesión.');break}
 case 'datos':{if(!d.first.trim())return problem(f,'Escribe tu nombre.');if(findEmail(d.email)&&findEmail(d.email)!==user)return problem(f,'Ese correo ya está registrado.');Object.assign(user,{name:(d.first+' '+d.last).trim(),email:d.email.trim().toLowerCase(),birthday:d.birthday});save();render();notify('Cambios guardados.');break}
 case 'passwordform':if(!user.demo){if(await hash(d.previous,user.salt)!==user.pw)return problem(f,'La contraseña actual es incorrecta.');user.pw=await hash(d.updated,user.salt);save();closeModal();notify('Contraseña actualizada.')}break;
 case 'calc':$('#calculated').textContent='Cada unidad cuesta '+(Number(d.total)/Number(d.amount)).toLocaleString('es-PE',{style:'currency',currency:'PEN'})+'.';break;
 case 'observe':{if(!d.note.trim()||![roles[1],roles[2],roles[4]].includes(user.role))return;db.notes.unshift({student:f.dataset.id,text:d.note.trim(),date:Date.now(),author:user.name});save();studentInfo(f.dataset.id);break}
 case 'editor':{if(!canTeach())return;saveDraft();if(!editor.title.trim())return problem(f,'Indica un título para la actividad.');
 const bad=editor.qs.findIndex(q=>[q.prompt,...q.options,...q.hints,q.why].some(v=>!v.trim())||new Set(q.options.map(v=>v.toLowerCase().trim())).size!==4);
 if(bad!==-1)return problem(f,'Completa la pregunta '+(bad+1)+' con cuatro opciones diferentes, dos pistas y una explicación.');
 if(!d.reviewed)return problem(f,'Confirma que revisaste las preguntas.');
 if(db.hidden.includes(editor.m))return problem(f,'Activa el módulo antes de publicar.');
 const a=structuredClone(editor);delete a.active;a.live=true;a.created=Date.now();a.qs.forEach(q=>q.tag=q.tag.trim()||topics[a.m]);let i=db.items.findIndex(x=>x.id===a.id);if(i===-1)db.items.unshift(a);else db.items[i]=a;delete db.drafts[a.id];save();editor=null;go('asignar');notify('Actividad publicada y aviso disponible para la sección asignada.');break}
 case 'proofForm':{if(!canTeach())return;let id=f.dataset.id||uid(),p=db.proofs.find(x=>x.id===id),file=proofFile||d.file;
 if(!d.title.trim()||!d.who.trim())return problem(f,'Escribe el nombre y el responsable de la prueba.');
 if(!p){if(!file||!file.size||!['image/png','image/jpeg','image/webp','video/mp4','application/pdf'].includes(file.type)||file.size>200*1024*1024)return problem(f,'Elige un JPG, PNG, WEBP, MP4 o PDF de hasta 200 MB.');await storeFile('put',id,file);p={id,filename:file.name};db.proofs.unshift(p)}
 Object.assign(p,{title:d.title.trim(),who:d.who.trim(),test:d.test,type:d.type,at:Date.parse(d.at+'T12:00:00-05:00'),note:d.note,status:d.status});save();closeModal();render();notify('Evidencia guardada.');break}
 }}
