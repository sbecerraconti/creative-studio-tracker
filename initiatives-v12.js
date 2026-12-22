const main=document.querySelector('#main');
const sheet=document.querySelector('#sheet');
const dialog=document.querySelector('#dialog');
const key='cs-iberia-portfolio-demo-v1';
const statuses=['Backlog','En curso','Terminados'];
const owners=['Brand','Creative Studio','Externo'];
const teams=['Marca','Digital','Innovación'];
const teamById={a330:'Marca',style:'Marca',vip:'Marca',expo:'Marca',mood:'Digital',voice:'Innovación'};
const boards=[
 ['mood','Mood Library','mood.webp','Dirección visual y referencias de Marca'],
 ['audio','Demo Audio','audio.webp','Pruebas de voz y locución'],
 ['plane','Avión 100','plane.webp','Libreas y visuales del Centenario'],
 ['vip','Salas VIP','','Velázquez y Dalí · Referencias visuales'],
 ['expo','Espacio Iberia','','Piezas para la exposición del Centenario'],
 ['illus','Sistema ilustrativo','','Exploraciones del nuevo estilo Iberia']
].map(([id,name,image,desc])=>({id,name,image,desc}));
const boardsKey='cs-iberia-boards-v1';
try{boards.push(...(JSON.parse(localStorage.getItem(boardsKey))||[]))}catch{}
function saveBoard(board){
 if(boardFor(board.id))return;
 localStorage.setItem(boardsKey,JSON.stringify([...boards.filter(b=>b.local),board]));
 boards.push(board);
}
function linkedBoards(initiative){
 return [...new Set([initiative.board,...(initiative.boardIds||[])])].map(boardFor).filter(Boolean);
}
const seed=[
 ['a330','Librea A330','Centenario · FITUR','plane','En curso','Creative Studio','2027-01-20',18600,12.5,'Preparar renders y una pieza de vídeo. Marca aportará referencias y Flota validará el acabado.'],
 ['style','Sistema ilustrativo Iberia','Identidad visual','illus','En curso','Brand','2027-01-15',4200,3,'Probar referencias de estilo con una aplicación real y revisar con Marca.'],
 ['vip','Imágenes de salas VIP','Velázquez y Dalí','vip','Backlog','Brand','',null,null,'Recoger fotografías de referencia y decidir qué imágenes se necesitan.'],
 ['expo','Contenidos de exposición','FITUR · Espacio Iberia','expo','Backlog','Externo','',null,null,'Revisar con la agencia las adaptaciones de vídeo y materiales históricos.'],
 ['mood','Mood de casting y vestuario','Mood Iberia','mood','Terminados','Creative Studio','2026-11-25',12200,8,'Exploración visual de vestuario y perfiles para documentar el mood.'],
 ['voice','Exploración de voz','Demo de audio','audio','Terminados','Creative Studio','2026-11-30',1600,2,'Muestras internas de locución para mostrar la funcionalidad.']
].map(([id,name,campaign,board,status,owner,due,tokens,hours,brief])=>({id,name,campaign,board,status,owner,due,tokens,hours,brief,comments:[],log:[{label:'Iniciativa incorporada al seguimiento',date:'2026-12-01'}]}));
seed[0].comments=[
 {label:'@Marca, cuando lleguen los planos, revisamos qué variantes entran para FITUR.',date:'2026-12-01',time:'13:20',author:'Creative Studio'},
 {label:'Pendiente confirmar planos técnicos y feedback de Flota.',date:'2026-12-01',time:'12:45',author:'Equipo Marca'}
];
seed[0].log.unshift({label:'Board Avión 100 vinculado',date:'2026-12-01'});
let data=seed;
try{data=JSON.parse(localStorage.getItem(key))||seed}catch{}
data=data.map(item=>({...item,team:item.team||teamById[item.id]||'Marca'}));
let view='table',query='',status='',owner='',team='',boardQuery='',active=null,toastTimer;
const esc=text=>String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(text,action,value='',cls='')=>'<button type="button" class="btn '+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+text+'</button>';
const nf=new Intl.NumberFormat('es-ES');
const measure=(n,suffix='')=>n===null||n===undefined?'—':nf.format(n)+suffix;
const boardFor=id=>boards.find(b=>b.id===id);
const statusBadge=s=>'<span class="badge '+(s==='En curso'?'work':s==='Terminados'?'done':'')+'">'+esc(s)+'</span>';
const fmtDate=value=>value?value.slice(0,10).split('-').reverse().join('/'):'—';
const today=()=>new Date().toISOString().slice(0,10);
function persist(){try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
function notify(message){const toast=document.querySelector('#toast');toast.textContent=message;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,2700)}
function route(path){if(location.hash==='#'+path)render();else location.hash=path}
function opt(values,selected,empty){return (empty?'<option value="">'+esc(empty)+'</option>':'')+values.map(v=>{const [key,label]=Array.isArray(v)?v:[v,v];return '<option value="'+esc(key)+'"'+(selected===key?' selected':'')+'>'+esc(label)+'</option>'}).join('')}
function cover(b){return b.image?'<img src="'+b.image+'" alt="">':'<span aria-hidden="true">▧</span>'}
function gallery(list){return list.length?'<div class="cards">'+list.map(b=>'<button class="card" data-action="board" data-value="'+b.id+'"><div class="cover">'+cover(b)+'</div><div class="cardtext"><h3>'+esc(b.name)+(b.draft?' <span class="badge">Borrador</span>':'')+'</h3><small>'+esc(b.desc)+'</small></div></button>').join('')+'</div>':'<div class="empty">No se han encontrado boards.</div>'}
function listBoards(page){
 const list=boards.filter(b=>(b.name+' '+b.desc).toLowerCase().includes(boardQuery.toLowerCase()));
 main.innerHTML='<div class="head"><div class="row"><h1>'+ (page==='home'?'CS Agency':'Boards')+'</h1><span class="badge iberia">Iberia</span></div>'+button('+ Nuevo board','new-board','','primary pill')+'</div>'+
 (page==='home'?'<section class="promo row between"><div><h2>Seguimiento de iniciativas</h2><p class="sub">Consulta qué está en marcha, quién lo lleva y qué board tiene vinculado.</p></div>'+button('Abrir iniciativas','route','projects')+'</section>':'')+
 '<div class="tools"><h2>'+(page==='home'?'Boards del equipo':'Galería de boards')+'</h2><input id="boardSearch" type="search" aria-label="Buscar boards" placeholder="Buscar por nombre…" value="'+esc(boardQuery)+'"></div><div id="gallery">'+gallery(list)+'</div>';
 document.querySelector('#boardSearch').oninput=e=>{boardQuery=e.target.value;document.querySelector('#gallery').innerHTML=gallery(boards.filter(b=>(b.name+' '+b.desc).toLowerCase().includes(boardQuery.toLowerCase())))};
}
function linked(x){
 return linkedBoards(x).map(b=>'<button type="button" class="textbtn link" data-action="board" data-value="'+b.id+'">'+esc(b.name)+'</button>').join(' · ')||'—';
}
function visible(){return data.filter(x=>(!status||x.status===status)&&(!owner||x.owner===owner)&&(!team||x.team===team)&&[x.name,x.campaign,...linkedBoards(x).map(b=>b.name)].join(' ').toLowerCase().includes(query.toLowerCase()))}
function displayProjects(){
 const rows=visible();
 const mount=document.querySelector('#results');
 const name=x=>'<button class="textbtn" data-action="detail" data-value="'+x.id+'">'+esc(x.name)+'</button><br><small>'+esc(x.campaign)+'</small>';
 if(view==='table'){
 mount.innerHTML='<div class="tablewrap"><table><thead><tr>'+['Iniciativa','Estado','Owner','Fecha objetivo','Board','Tokens aprox.','Horas'].map(h=>'<th scope="col">'+h+'</th>').join('')+'<th scope="col"><span aria-label="Acciones"></span></th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+name(x)+'</td><td>'+statusBadge(x.status)+'</td><td><span class="badge">'+esc(x.owner)+'</span></td><td>'+fmtDate(x.due)+'</td><td>'+linked(x)+'</td><td>'+measure(x.tokens)+'</td><td class="hours">'+button(measure(x.hours,' h'),'hours',x.id)+'</td><td>'+button('Detalle','detail',x.id,'ghost')+'</td></tr>').join('')+(!rows.length?'<tr><td class="empty" colspan="8">No hay iniciativas para estos filtros.</td></tr>':'')+'</tbody></table></div>';
 }else{
 mount.innerHTML='<div class="pipeline">'+statuses.map(s=>{const lane=rows.filter(x=>x.status===s);return '<section class="lane"><h3>'+s+' <span class="badge">'+lane.length+'</span></h3>'+lane.map(x=>'<div class="ticket"><div>'+name(x)+'</div><div class="row"><span class="badge">'+esc(x.owner)+'</span><small>'+fmtDate(x.due)+'</small></div><div>'+linked(x)+'</div><div class="row between"><small>'+measure(x.tokens,' tokens')+'</small>'+button(measure(x.hours,' h'),'hours',x.id)+'</div></div>').join('')+(!lane.length?'<p class="empty">Sin iniciativas</p>':'')+'</section>'}).join('')+'</div>';
 }
 document.querySelector('#count').textContent=rows.length+' de '+data.length+' iniciativas';
}
function projects(){
 main.innerHTML='<div class="head"><div><h1>Iniciativas</h1><p class="sub">Seguimiento de proyectos por equipo.</p></div></div><div class="initiative-toolbar"><input id="q" type="search" placeholder="Buscar iniciativa o board…" aria-label="Buscar iniciativa o board" value="'+esc(query)+'"><select id="status" aria-label="Filtrar por estado">'+opt(statuses,status,'Todos los estados')+'</select><select id="owner" aria-label="Filtrar por owner">'+opt(owners,owner,'Todos los owners')+'</select><select id="team" aria-label="Filtrar por equipo">'+opt(teams,team,'Todos los equipos')+'</select><div class="seg" aria-label="Vista de iniciativas">'+['table','pipeline'].map((k,i)=>'<button data-action="view" data-value="'+k+'" class="'+(view===k?'active':'')+'" aria-pressed="'+(view===k)+'">'+['Tabla','Pipeline'][i]+'</button>').join('')+'</div>'+button('+ Nueva iniciativa','new','','primary')+'</div><div id="results"></div><small id="count"></small>';
 document.querySelector('#q').oninput=e=>{query=e.target.value;displayProjects()};
 document.querySelector('#status').onchange=e=>{status=e.target.value;displayProjects()};
 document.querySelector('#owner').onchange=e=>{owner=e.target.value;displayProjects()};
 document.querySelector('#team').onchange=e=>{team=e.target.value;displayProjects()};
 displayProjects();
}
function boardPage(b){
 const linkedData=data.filter(x=>linkedBoards(x).some(board=>board.id===b.id));
 main.innerHTML='<div class="head"><div><h1>'+esc(b.name)+'</h1><p class="sub">'+esc(b.desc)+'</p></div><div class="actions">'+(linkedData.length?'':button('Vincular iniciativa','new-board',b.id,'primary'))+button('Ver galería','route','boards')+button('Ver iniciativas','route','projects')+'</div></div><section class="boardbox"><h2>Vista previa del board</h2>'+gallery([b]).replace(/<button class="card"[^>]*>/,'<div class="card">').replace('</button>','</div>')+'</section><section class="boardbox"><h2>Iniciativas vinculadas</h2>'+ (linkedData.map(x=>'<div class="ticket row between">'+button(esc(x.name),'detail',x.id,'ghost')+statusBadge(x.status)+'</div>').join('')||'<p class="sub">Este board no tiene iniciativas vinculadas.</p>')+'</section>';
}
function render(){
 const [page,id]=location.hash.slice(1).split('/');
 if(window.AccountSettings.render(page,id))return;
 const current=['projects','boards','board'].includes(page)?page:'home';
 document.querySelector('#crumb').textContent=current==='home'?'Muse':current==='projects'?'Muse / Iniciativas':'Muse / Boards'+(current==='board'&&boardFor(id)?' / '+boardFor(id).name:'');
 document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-current',b.dataset.route===(['board','home'].includes(current)?'boards':current)?'page':'false'));
 if(current==='projects')projects();else if(current==='board'&&boardFor(id))boardPage(boardFor(id));else listBoards(current);
}
function modalBar(id,title,subtitle,closeAction){
 return '<div class="modal-topbar"><div><h2 id="'+id+'">'+esc(title)+'</h2><p class="sub">'+esc(subtitle)+'</p></div><button type="button" class="modal-close" data-action="'+closeAction+'" aria-label="Cerrar">×</button></div>';
}
const commentClock=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'});
const commentDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'});
function commentText(label){
 return label.split(/(@[\p{L}\p{N}_-]+)/u).map((part,i)=>i%2?'<span class="mention">'+esc(part)+'</span>':esc(part)).join('');
}
function commentList(comments){
 if(!comments.length)return '<p class="comments-empty">Todavía no hay comentarios.</p>';
 return comments.map(c=>{
  const initials=c.author.trim().split(/\s+/).slice(0,2).map(word=>word.charAt(0)).join('');
  return '<article class="comment-item"><div class="comment-avatar'+(c.self?' own':'')+'" aria-hidden="true">'+esc(initials)+'</div><div class="comment-main"><div class="comment-meta"><strong>'+esc(c.author)+(c.self?' <span>(Tú)</span>':'')+'</strong><time datetime="'+esc(c.date+(c.time?'T'+c.time:''))+'">'+fmtDate(c.date)+(c.time?' a las '+esc(c.time):'')+'</time></div><p class="comment-bubble">'+commentText(c.label)+'</p></div></article>';
 }).join('');
}
const stages=[
 ['request','Solicitud','Marca comparte el objetivo, los formatos y la fecha de entrega.'],
 ['delivery','Entrega 1','Creative Studio comparte la primera propuesta para revisar dirección y alcance.'],
 ['feedback','Feedback 1','Marca centraliza los ajustes antes de la siguiente entrega.'],
 ['delivery','Entrega 2','Creative Studio presenta una versión con los cambios incorporados.'],
 ['feedback','Feedback 2','Marca revisa la segunda propuesta y confirma los últimos ajustes.'],
 ['final','Finales','Se guardan los archivos finales en el board vinculado.'],
 ['guardian','Brand Guardian','Brand Guardian registra la aprobación de las piezas finales.'],
 ['done','Completado','Se cierra la iniciativa y queda disponible su historial.']
];
const a330Stages=[
 'Marca pide renders del A330 y una pieza de vídeo para FITUR y la web del Centenario.',
 'Creative Studio comparte un primer render para revisar encuadre y aplicación de la librea.',
 'Marca recoge las correcciones de Flota. Queda pendiente contrastarlas con los planos técnicos.',
 'Creative Studio incorporará las correcciones de la librea antes de compartir el segundo render.',
 'Marca y Flota comprobarán proporciones, detalles de la librea y adecuación a los soportes de FITUR.',
 'Se guardarán los renders y el vídeo final en Avión 100.',
 'Las piezas finales pasarán por la revisión de Brand Guardian.',
 'Se cerrará la iniciativa tras la aprobación y la entrega.'
];
const milestoneIcons={
 request:'<path d="M7 3h7l4 4v14H7zM14 3v5h4M10 12h5m-5 4h5"/>',
 delivery:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zm0 0 9 5 9-5m-9 5v8m-4-15 9 5"/>',
 feedback:'<path d="M20 16H8l-4 4V5h16zM8 9h8m-8 3h5"/>',
 final:'<path d="M4 20V4h16v16zM7 16l4-4 2 2 3-4 2 3"/>',
 guardian:'<path d="M12 21c4-2 7-5 7-10V5l-7-3-7 3v6c0 5 3 8 7 10zm-3-9 2 2 4-4"/>',
 done:'<path d="m6 12 4 4 8-8"/>'
};
function timeline(x){
 const current=x.status==='Terminados'?stages.length:x.id==='a330'&&x.status==='En curso'?2:x.status==='En curso'?1:0;
 const rows=stages.map(([icon,title,description],i)=>{
  const state=i<current?'done':i===current&&x.status==='En curso'?'current':'pending';
  const label={done:'Completado',current:'En curso',pending:'Pendiente'}[state];
  return '<li class="milestone '+state+'"><span class="milestone-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+milestoneIcons[icon]+'</svg></span><div class="milestone-copy"><div class="milestone-heading"><strong>'+title+'</strong><span class="badge milestone-state">'+label+'</span></div><p>'+esc(x.id==='a330'?a330Stages[i]:description)+'</p></div></li>';
 }).join('');
 const changes=x.log.map(e=>'<li><span>'+esc(e.label)+'</span><time datetime="'+esc(e.date)+'">'+fmtDate(e.date)+'</time></li>').join('');
 return '<section class="activity-card"><div class="activity-title"><div><h3>Actividad</h3><p>Del brief a la aprobación final.</p></div><span class="badge">Flujo de ejemplo</span></div><ol class="timeline">'+rows+'</ol><details class="change-log"><summary>Historial de cambios <span class="badge">'+x.log.length+'</span></summary><ul>'+changes+'</ul></details></section>';
}
function details(id){
 const x=data.find(item=>item.id===id);if(!x)return;
 const scroll=sheet.open?sheet.querySelector('.modal-scroll')?.scrollTop:0;
 active=id;
 sheet.innerHTML=modalBar('initiative-title',x.name,x.campaign||'Detalle de iniciativa','close-sheet')+'<div class="modal-scroll sheet-inner"><div class="row">'+statusBadge(x.status)+button('Editar iniciativa','edit',id)+'</div><section><h3>Detalles</h3><dl><div><dt>Owner</dt><dd>'+esc(x.owner)+'</dd></div><div><dt>Equipo</dt><dd>'+esc(x.team)+'</dd></div><div><dt>Fecha objetivo</dt><dd>'+fmtDate(x.due)+'</dd></div><div><dt>Board</dt><dd>'+linked(x)+'</dd></div><div><dt>Tokens aproximados</dt><dd>'+measure(x.tokens)+'</dd></div><div><dt>Horas trabajadas</dt><dd>'+measure(x.hours,' h')+'</dd></div></dl><div class="actions">'+button('Registrar horas','hours',id)+'</div></section><section><h3>Próximo paso / brief</h3><p>'+esc(x.brief||'Sin brief.')+'</p></section><section class="reference-section"><div class="row between"><h3>Assets de referencia</h3>'+button('Gestionar','edit',id)+'</div><div class="reference-files"><p class="reference-empty">Cargando referencias…</p></div></section>'+impactCard(x)+timeline(x)+'<section class="comments"><h3>Comentarios</h3><form id="comment"><textarea name="comment" aria-label="Escribe tu comentario" placeholder="Escribe tu comentario…" rows="3" required></textarea><div class="actions"><button class="btn primary">Publicar comentario</button></div></form><div class="comment-thread">'+commentList(x.comments)+'</div></section></div>';
 window.ReferenceAssets.detail(sheet.querySelector('.reference-files'),id);
 sheet.querySelector('#comment').onsubmit=e=>{
  e.preventDefault();
  const label=new FormData(e.target).get('comment').trim();if(!label)return;
  const now=new Date();
  x.comments.unshift({label,author:'Equipo Iberia',date:commentDay.format(now),time:commentClock.format(now),self:true});
  x.log.unshift({label:'Comentario añadido',date:commentDay.format(now)});
  persist();details(id);sheet.querySelector('#comment textarea').focus({preventScroll:true});notify('Comentario añadido');
 };
 if(!sheet.open)sheet.showModal();
 sheet.querySelector('.modal-scroll').scrollTop=scroll||0;
}
const impactMoney=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:2});
function impactCard(item){
 const impact=item.impact||{};
 const money=value=>value==null?'—':impactMoney.format(value);
 return '<section class="initiative-impact"><div class="row between"><h3>Impacto</h3>'+button(item.impact?'Editar impacto':'Reportar impacto','impact',item.id)+'</div><dl><div><dt>Ahorro operativo</dt><dd>'+measure(impact.hours,' h')+'</dd></div><div><dt>Ahorro operativo en euros</dt><dd>'+money(impact.saving)+'</dd></div><div><dt>Ingresos generados</dt><dd>'+money(impact.revenue)+'</dd></div></dl>'+(impact.note?'<p>'+esc(impact.note)+'</p>':'<p class="sub">Añade los resultados atribuibles a esta iniciativa.</p>')+'</section>';
}
function editImpact(id){
 const item=data.find(x=>x.id===id);if(!item)return;
 const existing=item.impact||{};
 dialog.classList.remove('sheet');
 const number=(field,label)=>'<label>'+label+'<input type="number" step="0.01" min="0" name="'+field+'" value="'+esc(existing[field])+'"></label>';
 dialog.innerHTML=modalBar('edit-title','Reportar impacto',item.name,'close-dialog')+'<div class="modal-scroll edit-body"><form>'+number('hours','Horas ahorradas')+number('saving','Ahorro operativo estimado (€)')+number('revenue','Ingresos generados (€)')+'<label>Evidencia o contexto <textarea name="note" rows="3">'+esc(existing.note)+'</textarea></label><p class="form-error" hidden>Indica al menos una métrica.</p><div class="actions">'+button('Cancelar','close-dialog','','pill')+'<button class="btn primary pill">Guardar impacto</button></div></form></div>';
 dialog.querySelector('form').onsubmit=e=>{
  e.preventDefault();const values=new FormData(e.target);
  const metrics=Object.fromEntries(['hours','saving','revenue'].map(key=>[key,values.get(key)===''?null:Number(values.get(key))]));
  if(Object.values(metrics).every(value=>value===null)){e.target.querySelector('.form-error').hidden=false;return}
  item.impact={...metrics,note:values.get('note').trim()};
  item.log.unshift({label:'Impacto reportado',date:today()});persist();dialog.close();details(id);notify('Impacto guardado');
 };
 dialog.showModal();
}
function createBoard(existingId){
 const existing=boardFor(existingId);
 dialog.classList.remove('sheet');
 dialog.innerHTML=modalBar('edit-title',existing?'Vincular iniciativa':'Nuevo board',existing?.name||'Elige cómo quieres empezar','close-dialog')+
  '<div class="modal-scroll edit-body"><form>'+ (existing?'':'<label>Nombre del board<input name="name" required maxlength="100"></label>')+
  '<label>Vinculación<select name="mode">'+opt([['existing','Iniciativa existente'],['new','Nueva iniciativa'],...(!existing?[['draft','Borrador sin iniciativa']]:[])],data.length?'existing':'new')+'</select></label>'+
  '<label id="board-link-choice">Iniciativa<select name="initiative">'+opt(data.map(x=>[x.id,x.name]),'','Selecciona una iniciativa')+'</select></label>'+
  '<p class="form-error" hidden></p><div class="actions">'+button('Cancelar','close-dialog','','pill')+'<button class="btn primary pill">Continuar</button></div></form></div>';
 const form=dialog.querySelector('form');
 const update=()=>{
  const choosing=form.elements.mode.value==='existing';
  form.querySelector('#board-link-choice').hidden=!choosing;
  form.elements.initiative.required=choosing;
  form.querySelector('button:not([type])').textContent=form.elements.mode.value==='new'?'Completar iniciativa':existing?'Vincular board':form.elements.mode.value==='draft'?'Crear borrador':'Crear board';
 };
 form.elements.mode.onchange=update;update();
 form.onsubmit=e=>{
  e.preventDefault();const values=new FormData(form);
  const name=existing?.name||values.get('name').trim();
  if(!name){form.elements.name.focus();return}
  const board=existing||{id:crypto.randomUUID(),name,image:'',desc:'',local:true,draft:values.get('mode')==='draft'};
  if(values.get('mode')==='new'){dialog.close();edit('new',null,board);return}
  const initiative=data.find(x=>x.id===values.get('initiative'));
  if(values.get('mode')==='existing'&&!initiative)return;
  try{
   saveBoard(board);
   if(initiative){
    initiative.boardIds=[...new Set([...(initiative.boardIds||[]),board.id])];
    initiative.log.unshift({label:'Board '+board.name+' vinculado',date:today()});
    commitBoardLink(board);
   }
  }catch{const error=form.querySelector('.form-error');error.textContent='No se pudo guardar el board en este navegador.';error.hidden=false;return}
  dialog.close();route('board/'+board.id);notify(board.draft?'Borrador guardado':'Board vinculado');
 };
 dialog.showModal();
}
function commitBoardLink(board){
 if(board.draft){
  const next={...board,draft:false};
  localStorage.setItem(boardsKey,JSON.stringify(boards.filter(b=>b.local).map(b=>b.id===board.id?next:b)));
  board.draft=false;
 }
 persist();
}
function edit(kind,id,pendingBoard=null){
 dialog.classList.toggle('sheet',kind==='new');
 const x=data.find(item=>item.id===id);
 const hours=kind==='hours';
 const title=hours?'Registrar horas':x?'Editar iniciativa':'Nueva iniciativa';
 const field=(label,name,type,value,extra='')=>'<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
 const select=(label,name,opts,value)=>'<label>'+label+'<select name="'+name+'">'+opt(opts,value)+'</select></label>';
 dialog.innerHTML=modalBar('edit-title',title,x?.name||'Añade un proyecto al seguimiento de Iberia','close-dialog')+'<div class="modal-scroll edit-body"><form id="editForm">'+(hours?field('Horas trabajadas (total acumulado)','hours','number',x.hours,'min="0" step="0.25" required'):field('Nombre','name','text',x?.name,'required maxlength="100"')+field('Campaña','campaign','text',x?.campaign)+'<div class="grid">'+select('Estado','status',statuses,x?.status||statuses[0])+select('Owner','owner',owners,x?.owner||owners[0])+select('Equipo','team',teams,x?.team||teams[0])+field('Fecha objetivo','due','date',x?.due)+field('Tokens aproximados','tokens','number',x?.tokens,'min="0" step="1"')+'</div>'+(pendingBoard?'<p class="sub">Board vinculado · '+esc(pendingBoard.name)+'</p>':select('Board vinculado','board',boards.map(b=>[b.id,b.name]),x?.board||boards[0].id))+'<label>Próximo paso / brief<textarea name="brief" rows="2">'+esc(x?.brief)+'</textarea></label>'+window.ReferenceAssets.editorMarkup)+'<div class="actions">'+button('Cancelar','close-dialog','','pill')+'<button class="btn primary pill">Guardar</button></div></form></div>';
 const form=dialog.querySelector('form');
 const references=hours?null:window.ReferenceAssets.editor(form,id);
 let saving=false;
 form.onsubmit=async e=>{
 e.preventDefault();
 if(saving)return;
 const values=Object.fromEntries(new FormData(form));
 const targetId=x?.id||crypto.randomUUID();
 if(hours){x.hours=Number(values.hours);x.log.unshift({label:'Horas trabajadas actualizadas a '+measure(x.hours,' h'),date:today()})}
 else{
  values.name=values.name.trim();if(!values.name){e.target.elements.name.focus();return}
  values.tokens=values.tokens===''?null:Number(values.tokens);
  saving=true;
  const submit=form.querySelector('button:not([type])');
  submit.disabled=true;
  const saved=await references.save(targetId);
  saving=false;
  submit.disabled=false;
  if(!saved||!form.isConnected||!dialog.open)return;
  if(!pendingBoard){
   const selectedBoard=boardFor(values.board);
   if(selectedBoard?.draft){
    try{commitBoardLink(selectedBoard)}
    catch{notify('No se pudo vincular el borrador en este navegador');return}
   }
  }
  if(x){const change=x.status!==values.status?'Estado cambiado a '+values.status:'Datos de la iniciativa actualizados';Object.assign(x,values);x.log.unshift({label:change,date:today()})}
  else{
   if(pendingBoard){
    try{saveBoard(pendingBoard);values.board=pendingBoard.id;commitBoardLink(pendingBoard)}
    catch{notify('No se pudo guardar el board en este navegador');return}
   }
   data.unshift({...values,id:targetId,hours:null,comments:[],log:[{label:'Iniciativa creada',date:today()}]});query=status=owner=team='';route(pendingBoard?'board/'+pendingBoard.id:'projects');
  }
 }
 persist();dialog.close();render();if(sheet.open&&active)details(active);notify(hours?'Horas guardadas':'Iniciativa guardada');
 };
 dialog.showModal();
}
document.addEventListener('click',e=>{
 const nav=e.target.closest('[data-route]');if(nav){route(nav.dataset.route);return}
 const btn=e.target.closest('[data-action]');if(!btn)return;
 const {action,value}=btn.dataset;
 switch(action){
 case 'route':route(value);break;
 case 'board':if(sheet.open)sheet.close();route('board/'+value);break;
 case 'view':view=value;projects();break;
 case 'detail':details(value);break;
 case 'new-board':createBoard(value);break;
 case 'impact':editImpact(value);break;
 case 'new':case 'edit':case 'hours':edit(action,value);break;
 case 'close-sheet':sheet.close();break;
 case 'close-dialog':dialog.close();break;
 }
});
window.addEventListener('hashchange',()=>{if(sheet.open)sheet.close();render()});
render();
