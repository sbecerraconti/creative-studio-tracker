(() => {
 const limit=10;
 const maxBytes=25*1024*1024;
 let connection;
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 function open(){
  if(!connection)connection=new Promise((resolve,reject)=>{
   const request=indexedDB.open('cs-iberia-reference-assets',1);
   request.onupgradeneeded=()=>request.result.createObjectStore('initiatives');
   request.onsuccess=()=>resolve(request.result);
   request.onerror=()=>reject(request.error);
  }).catch(error=>{connection=null;throw error});
  return connection;
 }
 async function stored(id){
  if(!id)return [];
  const db=await open();
  return new Promise((resolve,reject)=>{
   const request=db.transaction('initiatives').objectStore('initiatives').get(id);
   request.onsuccess=()=>resolve(request.result||[]);
   request.onerror=()=>reject(request.error);
  });
 }
 async function save(id,files){
  const db=await open();
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('initiatives','readwrite');
   const table=tx.objectStore('initiatives');
   if(files.length)table.put(files,id);else table.delete(id);
   tx.oncomplete=resolve;
   tx.onabort=()=>reject(tx.error);
   tx.onerror=()=>reject(tx.error);
  });
 }
 const size=bytes=>bytes>=1024*1024?new Intl.NumberFormat('es-ES',{maximumFractionDigits:1}).format(bytes/1024/1024)+' MB':Math.max(1,Math.round(bytes/1024))+' KB';
 function download(file){
  const url=URL.createObjectURL(file);
  const a=document.createElement('a');a.href=url;a.download=file.name;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function fileList(host,files,editing,onRemove){
  host.innerHTML=files.length?'<ul class="reference-list">'+files.map((f,i)=>'<li><div class="reference-file"><strong>'+escape(f.name)+'</strong><small>'+size(f.size)+'</small></div><button type="button" class="btn" data-reference-index="'+i+'">'+(editing?'Quitar':'Descargar')+'</button></li>').join('')+'</ul>':'<p class="reference-empty">Todavía no hay archivos de referencia.</p>';
  host.querySelectorAll('[data-reference-index]').forEach(button=>button.onclick=()=>{
   const index=Number(button.dataset.referenceIndex);
   if(editing)onRemove(index);else download(files[index]);
  });
 }
 const editorMarkup='<section class="reference-section"><h3>Assets de referencia</h3><p class="sub">Añade imágenes, PDF, vídeos o documentos que ayuden a entender el brief.</p><div class="reference-drop"><label>Seleccionar archivos<input type="file" id="reference-input" multiple></label><small>También puedes arrastrarlos aquí. Hasta 10 archivos de 25 MB cada uno.</small></div><p class="reference-error" role="status" hidden></p><div class="reference-files"></div></section>';
 function editor(root,id){
  const input=root.querySelector('#reference-input');
  const drop=root.querySelector('.reference-drop');
  const list=root.querySelector('.reference-files');
  const error=root.querySelector('.reference-error');
  let files=[],dirty=false;
  const message=text=>{error.textContent=text;error.hidden=!text};
  const draw=()=>fileList(list,files,true,index=>{files.splice(index,1);dirty=true;message('');draw()});
  const ready=stored(id).then(result=>{files=result;draw();return true}).catch(()=>{message('No se pudieron cargar las referencias guardadas.');return false});
  async function add(incoming){
   if(!await ready)return;
   const skipped=[];
   for(const file of incoming){
    if(file.size>maxBytes){skipped.push(file.name+' supera los 25 MB.');continue}
    if(files.some(f=>f.name===file.name&&f.size===file.size&&f.lastModified===file.lastModified))continue;
    if(files.length>=limit){skipped.push('Se admiten hasta 10 archivos.');break}
    files.push(file);dirty=true;
   }
   message(skipped.join(' '));draw();
  }
  input.onchange=()=>{const incoming=[...input.files];input.value='';add(incoming)};
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('is-dragging')};
  drop.ondragleave=()=>drop.classList.remove('is-dragging');
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('is-dragging');add([...e.dataTransfer.files])};
  return {async save(targetId){
   const loaded=await ready;
   if(!loaded||!dirty)return true;
   try{await save(targetId,files);return true}catch{
    message('No se pudieron guardar los archivos. Revisa el espacio del navegador y vuelve a intentarlo.');error.scrollIntoView({block:'nearest'});return false;
   }
  }};
 }
 function detail(host,id){
  stored(id).then(files=>fileList(host,files,false)).catch(()=>{host.textContent='No se pudieron cargar las referencias.'});
 }
 window.ReferenceAssets={editorMarkup,editor,detail};
})();
