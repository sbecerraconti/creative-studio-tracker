(() => {
 const $=selector=>document.querySelector(selector);
 const number=new Intl.NumberFormat('en-GB');
 const euro=new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'});
 const compact=new Intl.NumberFormat('en-GB',{notation:'compact',maximumFractionDigits:1});
 const dateFormat=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
 const dateLabel=id=>dateFormat.format(new Date(id+'T12:00:00Z'));
 const format=n=>number.format(n);
 const clean=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const orgTeams=['Iberia Brand','Iberia Digital','Innovation'];
 const navigation={members:'Members',teams:'Teams',general:'General',usage:'Credit Usage',billing:'Plan & Billing'};
 const paths={
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="8"/>',
  members:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4"/><circle cx="9" cy="7" r="4"/><path d="M16 3a4 4 0 0 1 0 8"/>',
  analytics:'<path d="M3 3v18h18M8 16v-5m5 5V6m5 10v-8"/>',
  credit:'<circle cx="10" cy="13" r="7"/><path d="M8 6a7 7 0 1 1 9 10"/>',
  billing:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  terms:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  verify:'<path d="M12 22c5-2 8-5.5 8-10V5l-8-3-8 3v7c0 4.5 3 8 8 10Z"/><path d="m8 12 3 3 5-6"/>',
  logout:'<path d="M10 3H4v18h6m-2-9h13m-4-4 4 4-4 4"/>',
  back:'<path d="m12 6-6 6 6 6m-6-6h14"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  export:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  edit:'<path d="m4 20 4-1L20 7l-3-3L5 16z"/>',
  remove:'<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>'
 };
 const icon=name=>'<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
 const daily=[6250,4140,9100,7380,2800,0,12450,9840,11530,6720,1625,8840,15100,18660];
 const teamFor=[0,1,0,2,1,2,0,1,2,0,2,1,0,1];
 const boardNames=['Avión 100','Always On Q1','Exploraciones IA'];
 const tools=['AI Video','AI Image','AI Audio'];
 const models=['Seedance Pro','Seedream 5 Pro','ElevenLabs'];
 const days=daily.map((credits,i)=>({date:new Date(Date.UTC(2026,10,20+i)).toISOString().slice(0,10),credits,team:orgTeams[teamFor[i]]}));
 const memberByTeam={
  'Iberia Brand':[['Santi Becerra','cont.sbecerra@iberia.es'],['Ángela Garlito','angela.garlito'],['Jaime Álvarez','jaime.alvarez'],['Rubén Soria','ruben.soria'],['Cristina Sebastián','cristina.sebastian']],
  'Iberia Digital':[['Carla González','carla.gonzalez']],
  Innovation:[['Raquel Estrada','raquel.estrada'],['José Ávila','jose.avila']]
 };
 const archiveCredits=[2400,4800,0,3500,5100,3200,6200,0,4700,2900,5300,3800,0,7600,4100,5600];
 const usageDays=[...archiveCredits.map((credits,i)=>({date:new Date(Date.UTC(2026,10,4+i)).toISOString().slice(0,10),credits,team:orgTeams[i%3]})),...days];
 const transactions=usageDays.flatMap((day,i)=>{
  if(!day.credits)return [];
  const teamIndex=orgTeams.indexOf(day.team);
  const members=memberByTeam[day.team];
  const first=Math.floor(day.credits*.72);
  return [first,day.credits-first].map((credits,part)=>{
   const [member,email]=members[(i+part)%members.length];
   return {...day,project:boardNames[teamIndex],tool:tools[(i+part)%tools.length],model:models[(i+part)%models.length],credits,member,email:email.includes('@')?email:email+'@example.com'};
  });
 });
 const spent=daily.reduce((sum,c)=>sum+c,0);
 const spendByTeam=Object.fromEntries(orgTeams.map(team=>[team,days.filter(d=>d.team===team).reduce((sum,d)=>sum+d.credits,0)]));
 const sampleMembers=[
  ['Albert Casamayor','albert.casamayor','Admin','CS Agency'],['Ángela Garlito','angela.garlito','Brand Guardian','Iberia Brand'],
  ['Jaime Álvarez','jaime.alvarez','Brand Guardian','Iberia Brand'],['Cristina Sebastián','cristina.sebastian','Member','Iberia Brand'],
  ['Elisa López','elisa.lopez','Member','Iberia Brand'],['Rubén Soria','ruben.soria','Admin,Brand Guardian,Publisher','Iberia Brand,CS Agency'],
  ['Raquel Estrada','raquel.estrada','Member','Innovation'],['José Ávila','jose.avila','Member','Innovation'],['Carla González','carla.gonzalez','Member','Iberia Digital']
 ].map(([name,email,role,team],i)=>({id:String(i),name,email:email+'@example.com',role,team,teamRole:'Member',permission:role.includes('Admin')?'Manage organization':'View workspace'}));
 const initial={cap:150000,block:true,allocations:{'Iberia Brand':65000,'Iberia Digital':50000,Innovation:25000},method:'Visa •••• 4242',email:'billing@example.com',members:sampleMembers};
 let plan=structuredClone(initial);
 try{const saved=JSON.parse(localStorage.getItem('cs-iberia-account-v1'));if(saved)plan={...plan,...saved}}catch{}
 const governance=window.CreditGovernance;
 const {teams:governanceTeams,organizationRoles,teamRoles,extras,demoId}=governance;
 plan.members=plan.members.map(governance.normalize);
 const needsMigration=!plan.governanceInitialized;
 if(needsMigration){
  if(!plan.members.some(m=>m.id===demoId))plan.members.unshift(governance.example());
  plan.governanceInitialized=true;
 }
 plan.allocations={...Object.fromEntries(governanceTeams.map(t=>[t,0])),...plan.allocations};
 plan.requests=Array.isArray(plan.requests)?plan.requests:[];
 const actor=()=>plan.members.find(m=>m.id===(plan.actorId||demoId));
 const hasRole=role=>Boolean(actor()?.orgRoles.includes(role));
 const billingAccess=()=>hasRole('Billing Admin');
 const adminAccess=()=>hasRole('Admin');
 const ownTeams=()=>actor()?.memberships.map(m=>m.team)||[];
 const teamScope=()=>billingAccess()?governanceTeams:adminAccess()?ownTeams():[];
 const ownsUsage=t=>Boolean(actor()?.email&&t.email.toLowerCase()===actor().email.toLowerCase());
 const maySeeUsage=t=>billingAccess()||ownsUsage(t)||(adminAccess()&&ownTeams().includes(t.team));
 const organizationEditor=()=>adminAccess()&&billingAccess();
 const personalUsed=()=>transactions.filter(t=>t.date>=days[0].date&&ownsUsage(t)).reduce((sum,t)=>sum+t.credits,0);
 const personalLimit=()=>8000+plan.requests.filter(r=>r.member===actor()?.id&&r.status==='Approved').reduce((sum,r)=>sum+r.amount,0);
 const canEditCredits=team=>governance.canManage(actor(),team);
 const managedTeams=()=>governanceTeams.filter(canEditCredits);
 let returnTo='home',active='',period='14',grouping='daily',usageTeam='',project='',tool='',model='',usageMember='',cumulative=false,selectedBucket='',membersQuery='',teamFilter='',roleFilter='',teamRoleFilter='',permissionFilter='';
 const persist=()=>{try{localStorage.setItem('cs-iberia-account-v1',JSON.stringify(plan))}catch{}};
 if(needsMigration)persist();
 const badge=(label,kind='')=>'<span class="badge '+kind+'">'+clean(label)+'</span>';
 const go=(id)=>route('settings/'+id);
 const pendingCount=()=>plan.requests.filter(request=>request.status==='Pending').length;
 function requestPanel(inbox){
  if(inbox&&!billingAccess())return '';
  const mine=actor();
  if(!mine)return '';
  const list=inbox?plan.requests:plan.requests.filter(request=>request.member===mine.id);
  const remaining=Math.max(0,personalLimit()-personalUsed());
  const blocked=remaining===0;
  const title=inbox?'Credit requests':'My credit requests';
  const subtitle=inbox?(pendingCount()?pendingCount()+' requests awaiting review':'No pending requests'):format(remaining)+' personal credits available'+(blocked?' · Usage blocked':'');
  const rows=list.slice().reverse().map(request=>{
   const summary=format(request.amount)+' credits'+(inbox?' · '+request.name:'');
   const actions=inbox&&request.status==='Pending'?'<div class="actions"><button type="button" class="btn" data-account="deny-request" data-id="'+clean(request.id)+'">Deny</button><button type="button" class="btn primary" data-account="approve-request" data-id="'+clean(request.id)+'">Approve</button></div>':'';
   return '<div class="credit-request-row"><div><strong>'+clean(summary)+'</strong><p class="sub">'+clean(request.reason)+'</p><small>'+dateLabel(request.date)+'</small></div><div class="credit-request-status">'+badge(request.status,request.status==='Approved'?'done':request.status==='Pending'?'work':'')+actions+'</div></div>';
  }).join('');
  return '<section class="account-card credit-requests" id="'+(inbox?'credit-inbox':'my-credit-requests')+'"><div class="row between"><div><h2>'+title+'</h2><p class="sub">'+subtitle+'</p></div>'+(inbox?'':'<button type="button" class="btn '+(blocked?'primary':'')+'" data-account="request-credits">Request more credits</button>')+'</div>'+
   (rows?'<div class="credit-request-list">'+rows+'</div>':'')+'</section>';
 }
 function requestCredits(){
  if(!actor())return;
  modal('Request more credits','Sent to Billing Admin for review','<label>Additional credits<input name="amount" type="number" min="1" step="1" required></label><label>Reason<textarea name="reason" rows="3" maxlength="400" required></textarea></label>',values=>{
   const member=actor();
   const amount=Number(values.get('amount'));
   const reason=values.get('reason').trim();
   if(!member||!Number.isSafeInteger(amount)||amount<1||!reason)return 'Enter a credit amount and briefly explain why it is needed.';
   plan.requests.push({id:crypto.randomUUID(),member:member.id,name:member.name,amount,reason,date:new Date().toISOString().slice(0,10),status:'Pending'});
   persist();
  });
 }
 function reviewRequest(id,approve){
  if(!billingAccess())return;
  const request=plan.requests.find(item=>item.id===id);
  if(!request||request.status!=='Pending')return;
  modal(approve?'Approve credit request':'Deny credit request',request.name+' · '+format(request.amount)+' credits',
   '<p>'+clean(request.reason)+'</p><p class="sub">'+(approve?'The approved credits will be added to the employee’s personal balance.':'The employee will see this request as denied.')+'</p>',()=>{
    if(!billingAccess()||request.status!=='Pending')return 'This request can no longer be reviewed.';
    if(approve&&!plan.members.some(m=>m.id===request.member))return 'This employee is no longer in the organization.';
    request.status=approve?'Approved':'Denied';persist();
   });
 }
 function profileBalance(){
  const used=billingAccess()?spent:personalUsed();
  const cap=billingAccess()?plan.cap:personalLimit();
  const available=Math.max(0,cap-used);
  return '<div class="balance-labels"><span>Spent <b>'+compact.format(used)+'</b></span><span>Available <b>'+compact.format(available)+'</b></span></div><div class="balance-track" role="progressbar" aria-label="Credit usage" aria-valuemin="0" aria-valuemax="'+cap+'" aria-valuenow="'+Math.min(cap,used)+'"><span style="width:'+Math.min(100,used/cap*100)+'%"></span></div>';
 }
 function closeProfile(focus=false){
  $('#profile-menu').hidden=true;$('#profile-trigger').setAttribute('aria-expanded','false');
  if(focus)$('#profile-trigger').focus();
 }
 function toggleProfile(){
  const menu=$('#profile-menu');if(!menu.hidden){closeProfile();return}
  const entry=(id,label,picture)=>'<button type="button" data-account="'+id+'">'+icon(picture)+clean(label)+'</button>';
  const member=actor();
  menu.innerHTML='<div class="profile-identity"><span class="avatar">IB</span><div><strong>'+clean(member?.name||'Iberia')+'</strong><small>'+clean(member?.email||'')+'</small><small>Iberia</small></div></div><button class="profile-credit" type="button" data-account="usage"><span class="credit-link">'+icon('credit')+'<strong>Credit usage</strong>'+icon('right')+'</span>'+profileBalance()+'</button><div class="profile-group">'+entry(adminAccess()?'members':'usage','Settings','settings')+entry('analytics','Analytics','analytics')+(billingAccess()?entry('requests','Credit requests'+(pendingCount()?' · '+pendingCount():''),'credit'):'')+'</div><div class="profile-group">'+entry('terms','Terms & Conditions','terms')+entry('verify','Verify','verify')+'</div><div class="profile-group">'+entry('logout','Log out','logout')+'</div><label class="demo-role-switch">Demo · View as<select aria-label="View as member">'+opt(plan.members.map(m=>[m.id,m.name]),member?.id,'Select a member')+'</select></label><small class="profile-version">Version v2.4.1</small>';
  menu.querySelector('.demo-role-switch select').onchange=e=>{
   if(!plan.members.some(m=>m.id===e.target.value))return;
   plan.actorId=e.target.value;usageTeam=usageMember=teamFilter=roleFilter=teamRoleFilter=permissionFilter=selectedBucket='';persist();closeProfile(true);route('settings/usage');
  };
  menu.hidden=false;$('#profile-trigger').setAttribute('aria-expanded','true');menu.querySelector('button').focus();
 }
 function modal(title,subtitle,body,save){
  const node=$('#dialog');node.classList.remove('sheet');
  node.innerHTML=modalBar('edit-title',title,subtitle,'close-dialog')+'<div class="modal-scroll edit-body"><form>'+body+'<p class="form-error" role="alert" hidden></p><div class="actions"><button type="button" class="btn pill" data-action="close-dialog">Cancel</button><button class="btn primary pill">'+(save?'Save':'Close')+'</button></div></form></div>';
  node.querySelector('form').onsubmit=e=>{
   e.preventDefault();const error=save?.(new FormData(e.target));
   if(error){const message=node.querySelector('.form-error');message.textContent=error;message.hidden=false;return}
   node.close();if(save&&active)render('settings',active);if(save)notify('Changes saved');
  };
  node.showModal();
 }
 const option=(label,list,value,empty='')=>'<select aria-label="'+label+'" name="'+label+'">'+opt(list,value,empty)+'</select>';
 const metric=(label,value,description='')=>'<section class="account-card account-metric"><small>'+label+'</small><strong>'+value+'</strong>'+(description?'<small>'+description+'</small>':'')+'</section>';
 function simulator(){
  const permissions=governance.example();
  permissions.orgRoles=['Billing Admin'];
  const content='<details class="account-card governance-simulator"><summary>Credit permissions simulator</summary><p class="sub">Test the rule without changing anyone’s roles.</p><div class="simulator-controls"><label class="inline-check"><input type="checkbox" id="simulate-billing" checked> Billing Admin</label><strong>Teams with credit management <span id="simulate-count"></span></strong></div><div class="simulator-grid">'+governanceTeams.map((t,i)=>'<div><label class="inline-check"><input type="checkbox" data-sim-team="'+i+'" '+(permissions.memberships[i].roles.includes('Team Lead')?'checked':'')+'> '+clean(t)+' · Team Lead</label><span data-sim-result="'+i+'"></span></div>').join('')+'</div><details class="simulator-matrix"><summary>View rule</summary><table><thead><tr><th>Billing Admin</th><th>Team Lead</th><th>Credit management</th></tr></thead><tbody><tr><td>Yes</td><td>Yes</td><td>Allowed</td></tr><tr><td>Yes</td><td>No</td><td>Restricted</td></tr><tr><td>No</td><td>Yes</td><td>Restricted</td></tr><tr><td>No</td><td>No</td><td>Restricted</td></tr></tbody></table></details></details>';
  function bind(){
   const root=$('.governance-simulator');
   const refresh=()=>{
    permissions.orgRoles=root.querySelector('#simulate-billing').checked?['Billing Admin']:[];
    root.querySelectorAll('[data-sim-team]').forEach((input,i)=>{permissions.memberships[i].roles=input.checked?['Team Lead']:[]});
    root.querySelectorAll('[data-sim-result]').forEach((cell,i)=>{
     const allowed=governance.canManage(permissions,governanceTeams[i]);
     cell.innerHTML=badge(allowed?'Allowed':'Restricted',allowed?'done':'');
    });
    root.querySelector('#simulate-count').textContent=governanceTeams.filter(t=>governance.canManage(permissions,t)).length+' / '+governanceTeams.length;
   };
   root.addEventListener('change',refresh);refresh();
  }
  return {content,bind};
 }
 function members(){
  const canEditOrg=organizationEditor();
  const memberTeams=canEditOrg?governanceTeams:ownTeams();
  const preview=simulator();
  const filters='<input id="member-query" type="search" aria-label="Search members" placeholder="Search by name or email" value="'+clean(membersQuery)+'">'+
   '<div class="member-filters">'+option('Team',memberTeams,teamFilter,'⊕ Team')+option('Org role',[...organizationRoles,'Member'],roleFilter,'⊕ Org role')+option('Team role',teamRoles,teamRoleFilter,'⊕ Team role')+option('Permissions',[...extras,'credits:manage'],permissionFilter,'⊕ Permissions')+'</div>';
  main.innerHTML='<h1>Members</h1><div class="settings-tools"><div class="stack">'+filters+'</div>'+(canEditOrg?'<button class="btn primary" data-account="add-member">＋ Add member</button>':'')+'</div><div id="members-table"></div>'+preview.content;
  function rows(){
   const found=plan.members.filter(m=>{
    const scopes=m.memberships.filter(a=>memberTeams.includes(a.team)&&(!teamFilter||a.team===teamFilter));
    if(!canEditOrg&&!scopes.length)return false;
    const roles=m.orgRoles.length?m.orgRoles:['Member'];
    return plain(m.name+' '+m.email).includes(plain(membersQuery))&&(!roleFilter||roles.includes(roleFilter))&&
     ((!teamFilter&&!teamRoleFilter&&!permissionFilter)||scopes.some(a=>(!teamRoleFilter||a.roles.includes(teamRoleFilter))&&(!permissionFilter||governance.effective(m,a).includes(permissionFilter))));
   });
   $('#members-table').innerHTML='<div class="tablewrap"><table class="members-table"><thead><tr><th>Name</th><th>Email</th><th>Org roles</th><th>Teams</th><th aria-label="Actions"></th></tr></thead><tbody>'+found.map(m=>'<tr data-account="edit-member" data-id="'+clean(m.id)+'"><td><button class="textbtn" data-account="edit-member" data-id="'+clean(m.id)+'">'+clean(m.name)+'</button></td><td>'+clean(m.email)+'</td><td>'+(m.orgRoles.length?m.orgRoles:['Member']).map(r=>badge(r,r==='Admin'||r==='Billing Admin'?'admin-badge':'')).join(' ')+'</td><td>'+m.memberships.filter(a=>memberTeams.includes(a.team)).map(a=>badge(a.team)).join(' ')+'</td><td class="member-actions"><button title="Edit member" aria-label="Edit '+clean(m.name)+'" data-account="edit-member" data-id="'+clean(m.id)+'">'+icon('edit')+'</button></td></tr>').join('')+(!found.length?'<tr><td class="empty" colspan="5">No members match these filters.</td></tr>':'')+'</tbody></table></div>';
  }
  $('#member-query').oninput=e=>{membersQuery=e.target.value;rows()};
  $('[name="Team"]').onchange=e=>{teamFilter=e.target.value;rows()};
  $('[name="Org role"]').onchange=e=>{roleFilter=e.target.value;rows()};
  $('[name="Team role"]').onchange=e=>{teamRoleFilter=e.target.value;rows()};
  $('[name="Permissions"]').onchange=e=>{permissionFilter=e.target.value;rows()};
  rows();preview.bind();
 }
 function multiselect(label,choices,selected,kind){
  return '<details class="member-picker" data-picker="'+kind+'"><summary><span>'+clean(selected.join(', ')||'Select '+label.toLowerCase())+'</span><span aria-hidden="true">⌄</span></summary><fieldset aria-label="'+label+'">'+choices.map(choice=>'<label class="inline-check"><input type="checkbox" value="'+clean(choice)+'" '+(selected.includes(choice)?'checked':'')+'> '+clean(choice)+'</label>').join('')+'</fieldset></details>';
 }
 function addTeamMember(team){
  const authorized=()=>adminAccess()&&(organizationEditor()||ownTeams().includes(team));
  if(!authorized())return;
  const eligible=plan.members.filter(m=>!m.memberships.some(a=>a.team===team));
  if(!eligible.length){notify('All members already belong to this team.');return}
  modal('Add to team',team,'<label>Member'+option('member',eligible.map(m=>[m.id,m.name]),eligible[0].id)+'</label>',values=>{
   if(!authorized())return 'You can only manage your teams.';
   const member=plan.members.find(m=>m.id===values.get('member'));
   if(!member||member.memberships.some(a=>a.team===team))return 'Select a member who is not already on this team.';
   member.memberships.push({team,roles:['Viewer'],extras:[]});persist();
  });
 }
 function memberEditor(id){
  const existing=plan.members.find(m=>m.id===id);
  const canEditOrg=organizationEditor();
  if(!adminAccess()||(!canEditOrg&&(!existing||!existing.memberships.some(m=>ownTeams().includes(m.team))))||id&&!existing)return;
  const draft=existing?structuredClone(existing):{id:crypto.randomUUID(),name:'',email:'',orgRoles:[],memberships:[]};
  const allMemberships=draft.memberships;
  if(!canEditOrg)draft.memberships=allMemberships.filter(m=>ownTeams().includes(m.team));
  const node=$('#dialog');
  node.classList.add('sheet','member-editor');
  node.addEventListener('close',()=>node.classList.remove('member-editor'),{once:true});
  node.innerHTML=modalBar('edit-title',existing?.name||'Add member',existing?.email||'Iberia organization','close-dialog')+
   '<form id="member-editor-form"><div class="modal-scroll member-editor-body"><label>Name <input name="name" required value="'+clean(draft.name)+'"></label><label>Email <input name="email" type="email" required value="'+clean(draft.email)+'"></label><section class="member-role-section"><h3>Organization roles</h3><p class="sub">Without a role, they are a member and can work in their teams.</p>'+multiselect('Organization roles',organizationRoles,draft.orgRoles,'org')+'</section><div class="row between member-team-heading"><h3>Teams <span id="member-team-count" class="badge"></span></h3><select id="member-add-team" aria-label="Add to team"></select></div><div id="member-teams"></div></div><footer class="member-editor-footer">'+(existing?'<button type="button" class="btn pill member-remove" data-remove-organization>Remove from organization</button>':'<span></span>')+'<div class="actions"><button type="button" class="btn pill" data-action="close-dialog">Cancel</button><button class="btn primary pill">Save Changes</button></div></footer></form>';
  const form=node.querySelector('form');
  if(!canEditOrg){
   form.elements.name.readOnly=true;form.elements.email.readOnly=true;
   form.querySelector('.member-role-section').hidden=true;
   form.querySelector('[data-remove-organization]').hidden=true;
  }
  const list=form.querySelector('#member-teams');
  const add=form.querySelector('#member-add-team');
  const summary=(d)=>d.roles.map(r=>badge(r,r==='Team Lead'?'team-lead-badge':r==='Creator'?'creator-badge':'')).concat(d.extras.map(e=>badge(e))).join(' ');
  function effective(memberTeam){
   const granted=governance.effective(draft,memberTeam);
   const credit=governance.canManage(draft,memberTeam.team);
   return (granted.length?granted.map(permission=>badge(permission,permission==='credits:manage'?'done':'')).join(' '):'<span class="sub">No extra access assigned.</span>')+
    '<p class="sub credit-verdict">Credit management · '+(credit?'Allowed':'Restricted')+'</p>';
  }
  function drawTeams(openTeam=''){
   form.querySelector('#member-team-count').textContent=draft.memberships.length;
   const available=(canEditOrg?governanceTeams:ownTeams()).filter(t=>!draft.memberships.some(m=>m.team===t));
   add.innerHTML=opt(available,'','＋ Add to team');add.disabled=!available.length;
   list.innerHTML=draft.memberships.map((t,i)=>'<details class="member-team" data-team-index="'+i+'" '+(t.team===openTeam?'open':'')+'><summary><span class="member-team-chevron" aria-hidden="true">›</span><strong>'+clean(t.team)+'</strong><span class="member-team-badges">'+summary(t)+'</span></summary><div class="member-team-content"><div><h4>Team roles</h4>'+multiselect('Team roles',teamRoles,t.roles,'roles')+'</div><div><h4>Extra permissions</h4>'+multiselect('Extra permissions',extras,t.extras,'extras')+'</div><div><h4>Effective permissions</h4><div class="member-effective" aria-live="polite">'+effective(t)+'</div></div><button type="button" class="btn member-remove-team" data-remove-team="'+i+'">Remove from team</button></div></details>').join('')||'<p class="sub">This member does not belong to any team.</p>';
  }
  function refreshEffective(){
   list.querySelectorAll('[data-team-index]').forEach((element,i)=>{
    const membership=draft.memberships[i];
    element.querySelector('.member-team-badges').innerHTML=summary(membership);
    element.querySelector('.member-effective').innerHTML=effective(membership);
   });
  }
  form.addEventListener('change',event=>{
   if(event.target===add){
    if(add.value){const team=add.value;draft.memberships.push({team,roles:[],extras:[]});drawTeams(team)}
    return;
   }
   const picker=event.target.closest('[data-picker]');
   if(!picker)return;
   const selected=[...picker.querySelectorAll('input:checked')].map(input=>input.value);
   const kind=picker.dataset.picker;
   if(kind==='org')draft.orgRoles=selected;
   else draft.memberships[Number(picker.closest('[data-team-index]').dataset.teamIndex)][kind]=selected;
   picker.querySelector('summary span').textContent=selected.join(', ')||({org:'Select organization roles',roles:'Select team roles',extras:'Select extra permissions'}[kind]);
   refreshEffective();
  });
  form.addEventListener('click',event=>{
   const remove=event.target.closest('[data-remove-team]');
   if(remove){draft.memberships.splice(Number(remove.dataset.removeTeam),1);drawTeams();add.focus()}
   if(organizationEditor()&&event.target.closest('[data-remove-organization]'))removeMember(existing,node);
  });
  form.onsubmit=event=>{
   event.preventDefault();
   const values=new FormData(form);
   draft.name=values.get('name').trim();draft.email=values.get('email').trim();
   if(!draft.name){form.elements.name.focus();return}
   if(!organizationEditor()){
    if(!adminAccess()||!existing)return;
    const allowed=ownTeams();
    existing.memberships=[...allMemberships.filter(m=>!allowed.includes(m.team)),...draft.memberships.filter(m=>allowed.includes(m.team))];
   }else if(existing)Object.assign(existing,draft);else plan.members.push(draft);
   persist();node.close();members();notify('Changes saved');
  };
  drawTeams();node.showModal();
 }
 function removeMember(member,editor){
  if(!member)return;
  const confirm=document.createElement('dialog');
  confirm.setAttribute('aria-labelledby','remove-member-title');
  confirm.innerHTML='<div class="modal-topbar"><h2 id="remove-member-title">Remove from organization</h2></div><div class="modal-scroll edit-body"><p>Remove '+clean(member.name)+' and their team assignments?</p><form method="dialog" class="actions"><button class="btn pill" value="cancel" autofocus>Cancel</button><button class="btn member-remove pill" value="remove">Remove member</button></form></div>';
  document.body.append(confirm);
  confirm.addEventListener('close',()=>{
   const removed=confirm.returnValue==='remove';
   confirm.remove();
   if(!removed)return;
   plan.members=plan.members.filter(m=>m.id!==member.id);persist();
   editor.close();members();notify('Member removed');
  },{once:true});
  confirm.showModal();
 }
 const shortDate=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
 const shortMonth=new Intl.DateTimeFormat('en-GB',{month:'short',year:'numeric',timeZone:'UTC'});
 const plain=value=>value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
 function groupKey(date){
  if(grouping==='monthly')return date.slice(0,7)+'-01';
  if(grouping==='daily')return date;
  const monday=new Date(date+'T00:00:00Z');
  monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7);
  return monday.toISOString().slice(0,10);
 }
 function filteredUsage(){
  const window=usageDays.slice(-Number(period));
  const memberTerm=plain(usageMember.trim());
  const records=transactions.filter(t=>maySeeUsage(t)&&t.date>=window[0].date&&(!usageTeam||t.team===usageTeam)&&(!project||t.project===project)&&(!tool||t.tool===tool)&&(!model||t.model===model)&&plain(t.member+' '+t.email).includes(memberTerm));
  return {window,records,total:records.reduce((sum,t)=>sum+t.credits,0)};
 }
 function visibleTransactions(records){
  return selectedBucket?records.filter(t=>groupKey(t.date)===selectedBucket):records;
 }
 function usage(){
  main.innerHTML='<h1>'+(teamScope().length?'Credit usage':'My credit usage')+'</h1><section class="account-card balance-card">'+profileBalance()+'</section>'+requestPanel(false)+
   '<div class="usage-toolbar'+(teamScope().length?'':' usage-toolbar-personal')+'" aria-label="Credit usage filters">'+
   option('Period',[['14','Last 14 days'],['7','Last 7 days'],['30','Last 30 days']],period)+
   option('Grouping',[['daily','Daily'],['weekly','Weekly'],['monthly','Monthly']],grouping)+
   (teamScope().length?option('Team',teamScope(),usageTeam,'All Teams'):'')+
   option('Project',boardNames,project,'All Projects')+
   option('Tool',tools,tool,'All Tools')+
   option('Model',models,model,'All Models')+
   (teamScope().length?'<input id="usage-member" type="search" aria-label="Search members" placeholder="Search Members" value="'+clean(usageMember)+'">':'')+
   '<button class="btn" data-account="csv">'+icon('export')+' Export as CSV</button></div><div id="usage-results"></div>';
  for(const [name,set] of [['Period',v=>period=v],['Grouping',v=>grouping=v],['Team',v=>usageTeam=v],['Project',v=>project=v],['Tool',v=>tool=v],['Model',v=>model=v]]){
   const field=$('.usage-toolbar [name="'+name+'"]');if(field)field.onchange=e=>{set(e.target.value);selectedBucket='';usageResults()};
  }
  if($('#usage-member'))$('#usage-member').oninput=e=>{usageMember=e.target.value;selectedBucket='';usageResults()};
  usageResults();
 }
 function usageResults(){
  const {window,records,total}=filteredUsage();
  const shown=visibleTransactions(records);
  const buckets=new Map();
  for(const day of window){
   const key=groupKey(day.date);
   if(!buckets.has(key))buckets.set(key,{key,first:day.date,last:day.date,value:0});
   else buckets.get(key).last=day.date;
  }
  for(const record of records)buckets.get(groupKey(record.date)).value+=record.credits;
  let running=0;
  const bars=[...buckets.values()].map(bucket=>{
   running+=bucket.value;
   const start=new Date(bucket.first+'T12:00:00Z');
   const label=grouping==='monthly'?shortMonth.format(start):shortDate.format(start);
   const detail=bucket.first===bucket.last?dateLabel(bucket.first):dateLabel(bucket.first)+' – '+dateLabel(bucket.last);
   return {...bucket,value:cumulative?running:bucket.value,label,detail};
  });
  const peak=Math.max(1,...bars.map(b=>b.value));
  const step=Math.max(1000,Math.ceil(peak/4000)*1000);
  const ceiling=step*4;
  const selected=bars.find(b=>b.key===selectedBucket);
  const scroll=$('#usage-results .chart-overflow')?.scrollLeft||0;
  $('#usage-results').innerHTML=metric('CREDITS USED',format(total),'Total in selected period')+
   '<section class="account-card chart-card"><div class="row between"><div><h2>Consumption over time</h2><p class="sub">'+dateLabel(window[0].date)+' – '+dateLabel(window.at(-1).date)+'</p></div><label class="inline-check"><input type="checkbox" id="cumulative" '+(cumulative?'checked':'')+'> Show cumulative</label></div>'+
   '<div class="chart-overflow"><div class="daily-chart" style="min-width:'+Math.max(530,bars.length*24)+'px"><div class="chart-axis" aria-hidden="true">'+[4,3,2,1,0].map(n=>'<span>'+compact.format(step*n)+'</span>').join('')+'</div><div class="chart-plot"><div class="chart-grid" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="chart-columns" style="--days:'+bars.length+'">'+bars.map((b,i)=>'<button class="chart-day '+(selectedBucket===b.key?'picked':'')+'" aria-pressed="'+(selectedBucket===b.key)+'" aria-label="'+b.detail+': '+format(b.value)+' credits" data-account="bucket" data-id="'+b.key+'"><span class="chart-bar" style="height:'+Math.max(1,b.value/ceiling*100)+'%"></span><span class="chart-tooltip">'+format(b.value)+' credits</span>'+((bars.length<=14||i%3===0)?'<span class="chart-day-label">'+b.label+'</span>':'')+'</button>').join('')+'</div></div></div></div>'+
   '<div class="row between transaction-head"><div><h2>Transaction detail</h2><p class="sub">'+(selected?.detail||'All days')+'</p></div>'+(selected?'<button class="btn" data-account="clear-bucket">Show all days</button>':'')+'</div>'+
   '<div class="tablewrap"><table class="transactions"><thead><tr><th>Date</th><th>Project</th>'+(teamScope().length?'<th>Team</th><th>Member</th>':'')+'<th>Tool</th><th>Model</th><th>Credits used</th></tr></thead><tbody>'+shown.slice().reverse().map(t=>'<tr><td>'+dateLabel(t.date)+'</td><td>'+clean(t.project)+'</td>'+(teamScope().length?'<td>'+clean(t.team)+'</td><td>'+clean(t.member)+'</td>':'')+'<td>'+clean(t.tool)+'</td><td>'+clean(t.model)+'</td><td>'+format(t.credits)+'</td></tr>').join('')+(!shown.length?'<tr><td class="empty" colspan="7">No transactions for this selection.</td></tr>':'')+'</tbody></table></div></section>';
  $('#usage-results .chart-overflow').scrollLeft=scroll;
  $('#cumulative').onchange=e=>{cumulative=e.target.checked;usageResults();$('#cumulative').focus({preventScroll:true})};
 }
 function exportCsv(){
  const records=visibleTransactions(filteredUsage().records);
  const teamColumns=teamScope().length>0;
  const csv=[teamColumns?'Date,Project,Team,Member,Tool,Model,Credits':'Date,Project,Tool,Model,Credits',...records.map(t=>[t.date,t.project,...(teamColumns?[t.team,t.member]:[]),t.tool,t.model,t.credits].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(','))].join('\r\n');
  const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='202612 [Innovacion] GenAI for Marketing - Credit Usage.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 const sumAlloc=()=>Object.values(plan.allocations).reduce((sum,n)=>sum+n,0);
 const billingCycleDays=30;
 const priorBilledCredits=82000;
 function billingTrend(){
  const previousDays=usageDays.slice(0,-days.length);
  const recentPrior=previousDays.slice(-days.length).reduce((sum,d)=>sum+d.credits,0);
  const pace=spent/days.length;
  const faster=recentPrior>0&&spent>recentPrior;
  const difference=faster?Math.round((spent/recentPrior-1)*100):0;
  const projected=Math.round(pace*billingCycleDays);
  const goesOver=projected>plan.cap;
  const remaining=billingCycleDays-days.length;
  const currentStart=days[0].date;
  const lastObserved=days.at(-1).date;
  const dateAt=(offset)=>{
   const date=new Date(usageDays[0].date+'T12:00:00Z');
   date.setUTCDate(date.getUTCDate()+offset);
   return date.toISOString().slice(0,10);
  };
  const lastIndex=usageDays.length-1;
  const cycleEnd=dateAt(lastIndex+remaining);
  const left=64,right=850,top=18,bottom=192;
  const step=Math.max(1000,Math.ceil(Math.max(plan.cap,priorBilledCredits,projected)/4/10000)*10000);
  const x=i=>left+(right-left)*i/(lastIndex+remaining);
  const y=credits=>bottom-(bottom-top)*credits/(step*4);
  const line=points=>points.map(([i,credits])=>x(i).toFixed(2)+','+y(credits).toFixed(2)).join(' ');
  let previous=priorBilledCredits-previousDays.reduce((sum,d)=>sum+d.credits,0);
  const priorPoints=previousDays.map((day,i)=>[i,previous+=day.credits]);
  let current=0;
  const currentPoints=days.map((day,i)=>[previousDays.length+i,current+=day.credits]);
  const forecastPoints=[[lastIndex,spent],[lastIndex+remaining,projected]];
  const lastDayIndex=lastIndex+remaining;
  const halfDay=(right-left)/lastDayIndex/2;
  const hoverPoints=[...priorPoints,...currentPoints,...Array.from({length:remaining},(_,i)=>[lastIndex+i+1,Math.round(spent+pace*(i+1))])];
  const hoverTargets=hoverPoints.map(([i,credits])=>{
   const start=Math.max(left,x(i)-halfDay);
   const end=Math.min(right,x(i)+halfDay);
   const dailyCredits=usageDays[i]?.credits;
   const detail=i>lastIndex?'Forecast total: '+format(credits)+' credits':format(credits)+' credits cumulative';
   const dayDetail=i>lastIndex?'Forecast · '+format(Math.round(pace))+' credits/day':format(dailyCredits)+' credits used that day';
   return '<rect class="trend-hit" x="'+start+'" y="'+top+'" width="'+(end-start)+'" height="'+(bottom-top)+'" data-x="'+x(i)+'" data-y="'+y(credits)+'" data-date="'+dateLabel(dateAt(i))+'" data-total="'+detail+'" data-daily="'+dayDetail+'"/>';
  }).join('');
  const ticks=[0,7,previousDays.length,lastIndex,lastIndex+7,lastIndex+remaining];
  const svg='<svg class="billing-trend-plot" viewBox="0 0 876 234" tabindex="0" role="group" aria-labelledby="billing-trend-title billing-trend-desc"><title id="billing-trend-title">Cumulative credit usage and organization cap</title><desc id="billing-trend-desc">Actual usage from '+dateLabel(usageDays[0].date)+' through '+dateLabel(lastObserved)+'. Usage resets at the start of the billing cycle on '+dateLabel(currentStart)+'. '+format(spent)+' credits used in the current cycle, '+format(projected)+' projected by '+dateLabel(cycleEnd)+', and a cap of '+format(plan.cap)+' credits. Use the left and right arrow keys to explore daily values.</desc>'+
   [0,1,2,3,4].map(n=>'<line class="trend-gridline" x1="'+left+'" x2="'+right+'" y1="'+y(step*n)+'" y2="'+y(step*n)+'"/><text class="trend-axis" x="'+(left-10)+'" y="'+(y(step*n)+4)+'" text-anchor="end">'+compact.format(step*n)+'</text>').join('')+
   ticks.map((index,i)=>'<text class="trend-axis" x="'+x(index)+'" y="215" text-anchor="'+(i===0?'start':i===ticks.length-1?'end':'middle')+'">'+shortDate.format(new Date(dateAt(index)+'T12:00:00Z'))+'</text>').join('')+
   '<line class="trend-divider" x1="'+x(previousDays.length-.5)+'" x2="'+x(previousDays.length-.5)+'" y1="'+top+'" y2="'+bottom+'"/>'+
   '<line class="trend-cap" x1="'+left+'" x2="'+right+'" y1="'+y(plan.cap)+'" y2="'+y(plan.cap)+'"/>'+
   '<polyline class="trend-history" points="'+line(priorPoints)+'"/><polyline class="trend-actual" points="'+line(currentPoints)+'"/><polyline class="trend-forecast" points="'+line(forecastPoints)+'"/>'+
   '<text class="trend-cap-label" x="'+(right-3)+'" y="'+(y(plan.cap)-7)+'" text-anchor="end">Gap '+compact.format(plan.cap)+'</text>'+
   '<circle class="trend-point" cx="'+x(lastIndex)+'" cy="'+y(spent)+'" r="4"/>'+hoverTargets+
   '<g class="trend-hover" hidden aria-hidden="true"><line class="trend-guide" y1="'+top+'" y2="'+bottom+'"/><circle class="trend-hover-dot" r="5"/><g class="trend-tooltip"><rect width="210" height="66" rx="8"/><text class="trend-tooltip-date" x="11" y="17"></text><text class="trend-tooltip-total" x="11" y="37"></text><text class="trend-tooltip-daily" x="11" y="54"></text></g></g></svg><span class="trend-announcement" role="status"></span>';
  const warning=faster||goesOver?'<aside class="billing-warning"><span class="billing-warning-icon" aria-hidden="true">!</span><div><strong>'+(goesOver?'Credit usage is on track to exceed your limit':'Credit usage is rising')+'</strong><p>'+
   (faster?'You’ve used '+difference+'% more credits than in the preceding '+days.length+' days. ':'')+
   'At this pace, usage could reach '+format(projected)+' credits by '+shortDate.format(new Date(cycleEnd+'T12:00:00Z'))+'. '+
   (goesOver?'Review expected usage with your teams and consider raising the spending limit before you reach it.':'Review expected usage with your teams as you approach the end of the billing cycle.')+
   '</p></div></aside>':'';
  return '<section class="account-card billing-trend"><div class="row between"><div><h2>Credit usage forecast</h2><p class="sub">Last 30 days of usage · Forecast to '+dateLabel(cycleEnd)+'</p></div><div class="trend-estimate"><small>Projected at close</small><strong>'+format(projected)+' credits</strong></div></div>'+
   '<div class="trend-legend"><span><i class="legend-used"></i> Credits used</span><span><i class="legend-prior"></i> Previous cycle</span><span><i class="legend-forecast"></i> Forecast</span><span><i class="legend-cap"></i> Organization cap · '+format(plan.cap)+'</span></div><div class="trend-scroll">'+svg+'</div><p class="trend-note">Current cycle started '+dateLabel(currentStart)+'. Forecast uses the average daily usage in this cycle.</p>'+warning+'</section>';
 }
 function bindBillingTrend(){
  const chart=$('.billing-trend-plot');
  const targets=[...chart.querySelectorAll('.trend-hit')];
  const hover=chart.querySelector('.trend-hover');
  const guide=chart.querySelector('.trend-guide');
  const dot=chart.querySelector('.trend-hover-dot');
  const tip=chart.querySelector('.trend-tooltip');
  const announcement=$('.trend-announcement');
  let selected=targets.findLastIndex(target=>!target.dataset.total.startsWith('Forecast'));
  function show(index,announce=false){
   const {x,y,date,total,daily}=targets[index].dataset;
   if(selected===index&&!hover.hasAttribute('hidden')&&!announce)return;
   selected=index;
   guide.setAttribute('x1',x);guide.setAttribute('x2',x);
   dot.setAttribute('cx',x);dot.setAttribute('cy',y);
   tip.setAttribute('transform','translate('+(Number(x)>623?Number(x)-222:Number(x)+12)+' '+Math.min(126,Math.max(18,Number(y)-72))+')');
   tip.querySelector('.trend-tooltip-date').textContent=date;
   tip.querySelector('.trend-tooltip-total').textContent=total;
   tip.querySelector('.trend-tooltip-daily').textContent=daily;
   hover.removeAttribute('hidden');
   if(announce)announcement.textContent=date+'. '+total+'. '+daily+'.';
  }
  function hide(){hover.setAttribute('hidden','');announcement.textContent=''}
  function track(event){
   const index=targets.indexOf(event.target);
   if(index>=0)show(index);
   else if(event.type==='pointermove')hide();
  }
  chart.addEventListener('pointermove',track);
  chart.addEventListener('pointerleave',hide);
  chart.addEventListener('click',track);
  chart.addEventListener('focus',()=>show(selected,true));
  chart.addEventListener('blur',hide);
  chart.addEventListener('keydown',event=>{
   if(event.key==='Escape'){hide();return}
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
   event.preventDefault();
   const next=event.key==='Home'?0:event.key==='End'?targets.length-1:selected+(event.key==='ArrowLeft'?-1:1);
   show(Math.max(0,Math.min(targets.length-1,next)),true);
  });
 }
 const teamColors=['#ed701d','#4d61d5','#248574','#a34b93','#626a89','#b37013','#4777a3'];
 const historicalMonthly=[
  [28000,22000,13000],[35000,26000,16000],[33000,31000,18500],[40000,33500,20500],
  [46000,37000,21500],[45000,42500,24000],[52000,42500,18000],[38000,33500,15000],
  [51000,45600,22500],[50500,56000,28000]
 ];
 function annualOverview(){
  const latestDate=usageDays.at(-1).date;
  const latestMonth=Number(latestDate.slice(5,7))-1;
  const year=latestDate.slice(0,4);
  const months=Array.from({length:12},(_,i)=>{
   const key=year+'-'+String(i+1).padStart(2,'0');
   const values=historicalMonthly[i]||orgTeams.map(t=>usageDays.filter(d=>d.date.startsWith(key)&&d.team===t).reduce((sum,d)=>sum+d.credits,0));
   return {name:shortMonth.format(new Date(key+'-01T12:00:00Z')).split(' ')[0],values,cap:i===latestMonth?plan.cap:initial.cap};
  });
  const top=25,bottom=203,left=58,right=990;
  const column=(right-left)/months.length;
  const max=Math.max(...months.map(m=>Math.max(m.cap,m.values.reduce((a,b)=>a+b,0))));
  const step=Math.ceil(max/4/10000)*10000;
  const y=value=>bottom-(bottom-top)*value/(4*step);
  const bars=months.map((m,i)=>{
   const x=left+i*column+column/2;
   let total=0;
   const segments=m.values.map((n,j)=>{
    const start=total;total+=n;
    return '<rect x="'+(x-18)+'" y="'+y(total)+'" width="36" height="'+(y(start)-y(total))+'" fill="'+teamColors[j]+'"/>';
   }).join('');
   const label=m.name+' '+year+' · '+orgTeams.map((t,j)=>t+': '+format(m.values[j])).join(' · ')+' · Total: '+format(total)+' · Cap: '+format(m.cap);
   return '<g class="annual-month" tabindex="0" role="group" aria-label="'+clean(label)+'"><title>'+clean(label)+'</title><rect class="annual-hit" x="'+(x-column/2+2)+'" y="'+top+'" width="'+(column-4)+'" height="'+(bottom-top+24)+'" rx="6"/>'+segments+'<text class="trend-axis" x="'+x+'" y="224" text-anchor="middle">'+m.name+'</text></g>';
  }).join('');
  const cap=months.map((m,i)=>{
   const x=left+i*column;
   return (i===0?'M':'H')+x+(i===0?' '+y(m.cap):'V'+y(m.cap))+'H'+(x+column);
  }).join('');
  return '<section class="account-card annual-overview"><div class="row between"><div><h2>Annual Overview</h2><p class="sub">Calendar year '+year+' · Credits used by team versus the monthly cap</p></div><span class="badge">Demo data</span></div><div class="trend-legend annual-legend">'+orgTeams.map((t,i)=>'<span><i style="background:'+teamColors[i]+'"></i>'+clean(t)+'</span>').join('')+'<span><i class="annual-cap-key"></i> Monthly cap</span></div><div class="trend-scroll"><svg class="annual-plot" viewBox="0 0 1010 240" role="group" aria-label="Monthly credit usage, stacked by team">'+[0,1,2,3,4].map(n=>'<line class="trend-gridline" x1="'+left+'" x2="'+right+'" y1="'+y(step*n)+'" y2="'+y(step*n)+'"/><text class="trend-axis" x="'+(left-8)+'" y="'+(y(step*n)+4)+'" text-anchor="end">'+compact.format(step*n)+'</text>').join('')+bars+'<path class="annual-cap" d="'+cap+'"/></svg></div><p class="trend-note">'+months[latestMonth].name+' is in progress. This chart groups usage by calendar month.</p></section>';
 }
 function gauge(used,cap,color){
  const pct=cap?Math.round(Math.max(0,cap-used)/cap*100):0;
  const fill=cap?Math.min(100,used/cap*100):0;
  return '<div class="allocation-gauge" role="img" aria-label="'+pct+' percent available"><svg viewBox="0 0 160 85" aria-hidden="true"><path class="gauge-track" d="M12 80a68 68 0 0 1 136 0" pathLength="100"/><path class="gauge-fill" d="M12 80a68 68 0 0 1 136 0" pathLength="100" style="stroke:'+color+';stroke-dasharray:'+fill+' 100"/></svg><div class="gauge-caption"><strong>'+pct+'%</strong><small>available</small></div></div>';
 }
 function allocationCard(name,color,used,cap,index){
  const total=index===undefined;
  const editable=!total&&canEditCredits(name);
  const marker=total?'total':index;
  const limit=editable?'<label>Team credit limit<input aria-label="'+clean(name)+' allocated credits" name="allocation-'+index+'" type="number" step="1" min="0" value="'+cap+'" required></label>':
   '<div class="allocation-cap"><small>'+(total?'Organization cap':'Team credit limit')+'</small><strong>'+format(cap)+'</strong></div>'+(total?'':'<p class="sub allocation-readonly">Credit management restricted</p>');
  return '<article class="account-card allocation-card'+(total?' allocation-total':'')+'" style="--team-color:'+color+'"><h3><span></span>'+clean(name)+'</h3><div id="allocation-gauge-'+marker+'">'+gauge(used,cap,color)+'</div><dl><div><dt>Credits used</dt><dd>'+format(used)+'</dd></div><div><dt>Remaining</dt><dd data-left="'+marker+'">'+format(cap-used)+'</dd></div></dl>'+limit+'</article>';
 }
 function creditPlan(available){
  const allowed=managedTeams();
  return '<div class="billing-metrics">'+metric('AVAILABLE TO USE',format(available)+' credits','Organization cap less credits used')+metric('ALLOCATED TO TEAMS',format(sumAlloc())+' credits','Across '+governanceTeams.length+' Iberia teams')+metric(plan.cap>=sumAlloc()?'UNALLOCATED':'ALLOCATED OVER CAP',format(Math.abs(plan.cap-sumAlloc()))+' credits','Compared with the organization cap')+'</div>'+
   annualOverview()+'<section class="team-allocation"><div class="row between"><div><h2>Team Monthly Allocation</h2><p class="sub">Current billing cycle · '+dateLabel(days[0].date)+' – '+dateLabel(new Date(Date.parse(days[0].date)+(billingCycleDays-1)*86400000).toISOString().slice(0,10))+'</p></div><span class="badge">'+allowed.length+' / '+governanceTeams.length+' teams you can manage</span></div><form id="allocation-form"><div class="allocation-cards">'+governanceTeams.map((t,i)=>allocationCard(t,teamColors[i],spendByTeam[t]||0,plan.allocations[t],i)).join('')+allocationCard('Organization total','#20212a',spent,plan.cap)+'</div><div class="row between"><p id="allocation-room" class="sub" aria-live="polite"></p>'+(allowed.length?'<button class="btn primary">Save allocations</button>':'')+'</div><p id="allocation-error" class="form-error" role="alert" hidden></p></form></section>';
 }
 function billing(tab){
  if(!billingAccess()){go('usage');return}
  const credit=tab==='credit-plan';
  const available=Math.max(0,plan.cap-spent);
  main.innerHTML='<h1>Plan &amp; Billing</h1><div class="billing-tabs" aria-label="Billing section"><button data-account="billing-tab" data-id="billing" aria-current="'+(!credit?'page':'false')+'">Billing</button><button data-account="billing-tab" data-id="credit-plan" aria-current="'+(credit?'page':'false')+'">Credit Plan</button></div>'+
   (credit?creditPlan(available):
   requestPanel(true)+billingTrend()+'<div class="billing-metrics">'+metric('CREDITS USED',format(spent),'Current demo billing period')+metric('AVAILABLE UNDER CAP',format(available),'Organization cap less credits used')+metric('ORGANIZATION CAP',format(plan.cap),plan.block?'Usage stops at the limit':'Notify when the limit is reached')+'</div>'+
   '<div class="billing-grid"><section class="account-card"><div class="row between"><h2>Pay as you go</h2>'+badge('Active','done')+'</div><p class="sub">Credits are billed as teams use them.</p><div class="billing-datum"><span>Credits billed last period</span><strong>'+format(priorBilledCredits)+'</strong></div><div class="billing-datum"><span>Credits used this period</span><strong>'+format(spent)+'</strong></div><div class="billing-datum"><span>Estimated usage charge</span><strong>'+euro.format(spent*.002)+'</strong></div></section>'+
   '<section class="account-card"><h2>Spending limit</h2><p class="sub">Set when to stop usage or notify the administrator.</p><div class="billing-datum"><span>Credit cap</span><strong>'+format(plan.cap)+'</strong></div><div class="billing-datum"><span>At the limit</span><strong>'+(plan.block?'Block new usage':'Notify only')+'</strong></div><small>Organization limit permissions are pending definition.</small></section>'+
   '<section class="account-card"><h2>Payment method</h2><div class="billing-datum"><span>'+icon('billing')+' Default method</span><strong>'+clean(plan.method)+'</strong></div><div class="billing-datum"><span>Billing email</span><strong>'+clean(plan.email)+'</strong></div><button class="btn" data-account="payment">Edit payment details</button></section>'+
   '<section class="account-card"><h2>Invoice history</h2><div class="billing-datum"><span>November 2026</span><strong>€164.00 · '+badge('Paid','done')+'</strong></div><div class="billing-datum"><span>October 2026</span><strong>€136.00 · '+badge('Paid','done')+'</strong></div><small>Demo billing. No payments are processed.</small></section></div>');
  if(!credit){bindBillingTrend();return}
  const form=$('#allocation-form');
  function proposed(){
   const request=new FormData(form);
   return Object.fromEntries([...request].map(([name,value])=>[governanceTeams[Number(name.slice('allocation-'.length))],Number(value)]));
  }
  function update(){
   const values={...plan.allocations,...proposed()};
   governanceTeams.forEach((t,i)=>{
    const used=spendByTeam[t]||0;
    $('[data-left="'+i+'"]').textContent=format(values[t]-used);
    $('#allocation-gauge-'+i).innerHTML=gauge(used,values[t],teamColors[i]);
   });
   const room=plan.cap-Object.values(values).reduce((sum,n)=>sum+n,0);
   $('#allocation-room').textContent=room>=0?format(room)+' credits unallocated':format(-room)+' credits over the organization cap';
   $('#allocation-error').hidden=true;
  }
  function fail(text){
   $('#allocation-error').textContent=text;
   $('#allocation-error').hidden=false;
  }
  form.oninput=update;update();
  form.onsubmit=e=>{
   e.preventDefault();
   const request=proposed();
   const entries=Object.entries(request);
   if(!entries.length||entries.some(([t])=>!canEditCredits(t)))return fail('You can only manage credits for teams where you are a Team Lead and have Billing Admin.');
   if(entries.some(([t,value])=>!Number.isSafeInteger(value)||value<0))return fail('Enter a non-negative whole number of credits.');
   const next={...plan.allocations,...request};
   plan.allocations=next;persist();billing('credit-plan');notify('Allocations saved');
  };
 }
 function render(page,id){
  closeProfile();
  const inSettings=page==='settings';
  $('#workspace-nav').hidden=inSettings;
  $('#workspace-resources').hidden=inSettings;
  $('#settings-nav').hidden=!inSettings;
  document.querySelector('.layout').classList.toggle('settings-mode',inSettings);
  if(!inSettings){returnTo=['boards','board','projects'].includes(page)?[page,id].filter(Boolean).join('/'):'home';active='';return false}
  active=Object.hasOwn(navigation,id)?id:'members';
  if((active==='billing'&&!billingAccess())||(['members','teams'].includes(active)&&!adminAccess())){
   go('usage');return true;
  }
  const profile=$('#profile-trigger b');if(profile)profile.textContent=actor()?.name||'Iberia';
  const orgLinks=adminAccess()?['members','teams','general']:['general'];
  const navIcons={members:'members',teams:'members',general:'settings',usage:'credit',billing:'billing'};
  const item=k=>'<button class="nav-entry" data-route="settings/'+k+'" aria-current="'+(active===k?'page':'false')+'">'+icon(navIcons[k])+'<span>'+navigation[k]+'</span></button>';
  $('#settings-nav').innerHTML='<button class="nav-entry back-app" data-account="back">'+icon('back')+'Back to app</button><nav aria-label="Settings"><span class="settings-label">Organization</span>'+orgLinks.map(item).join('')+'<span class="settings-label billing-label">Credits</span>'+(billingAccess()?['usage','billing']:['usage']).map(item).join('')+'</nav>';
  $('#crumb').innerHTML='<span class="muted">Settings</span> <span aria-hidden="true">›</span> '+navigation[active];
  if(active==='members')members();
  if(active==='usage')usage();
  if(active==='billing')billing(location.hash.split('/')[2]);
  if(active==='teams')main.innerHTML='<h1>Teams</h1><div class="account-card team-list">'+(organizationEditor()?governanceTeams:ownTeams()).map(t=>'<div class="billing-datum"><strong>'+clean(t)+'</strong><button class="btn" data-account="team-members" data-id="'+clean(t)+'">Manage members · '+plan.members.filter(m=>m.memberships.some(a=>a.team===t)).length+'</button><button class="btn" data-account="add-team-member" data-id="'+clean(t)+'">Add to team</button></div>').join('')+'</div>';
  if(active==='general')main.innerHTML='<h1>General</h1><section class="account-card team-list"><h2>Organization</h2><div class="billing-datum"><span>Name</span><strong>Iberia</strong></div><div class="billing-datum"><span>Workspace</span><strong>Creative Studio</strong></div><div class="billing-datum"><span>Role</span>'+(actor()?.orgRoles||[]).map(r=>badge(r,'admin-badge')).join(' ')+'</div></section>';
  return true;
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('#profile-trigger')){toggleProfile();return}
  const source=e.target.closest('[data-account]');
  if(!source){if(!e.target.closest('#profile-menu'))closeProfile();return}
  const {account,id}=source.dataset;
  if(source.closest('#profile-menu'))closeProfile(true);
  if(account==='members'||account==='usage')go(account);
  if(account==='analytics')go('usage');
  if(account==='back')route(returnTo);
  if(account==='billing-tab'&&billingAccess())route('settings/billing/'+id);
  if(account==='bucket'){selectedBucket=selectedBucket===id?'':id;usageResults();$('.chart-day[data-id="'+id+'"]')?.focus({preventScroll:true})}
  if(account==='clear-bucket'){selectedBucket='';usageResults();$('.chart-day')?.focus({preventScroll:true})}
  if(account==='csv')exportCsv();
  if(account==='add-member'||account==='edit-member')memberEditor(id);
  if(account==='add-team-member')addTeamMember(id);
  if(account==='team-members'&&adminAccess()&&(organizationEditor()||ownTeams().includes(id))){teamFilter=id;go('members')}
  if(account==='request-credits')requestCredits();
  if(account==='requests'&&billingAccess()){route('settings/billing/billing');requestAnimationFrame(()=>$('#credit-inbox')?.scrollIntoView({block:'start'}))}
  if(account==='approve-request'||account==='deny-request')reviewRequest(id,account==='approve-request');
  if(account==='payment'&&billingAccess())modal('Edit payment details','Demo billing','<label>Payment method'+option('method',['Visa •••• 4242','Mastercard •••• 8821','Invoice / bank transfer'],plan.method)+'</label><label>Billing email<input name="email" type="email" value="'+clean(plan.email)+'" required></label>',f=>{plan.method=f.get('method');plan.email=f.get('email');persist()});
  if(account==='terms')modal('Terms & Conditions','Creative Studio demo','<p>This workspace is a prototype with example data.</p>');
  if(account==='verify')modal('Verify','Iberia workspace','<p>Organization verification is simulated in this demo.</p>');
  if(account==='logout')notify('This demo does not use a separate sign-in.');
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#profile-menu').hidden){e.preventDefault();closeProfile(true)}});
 window.AccountSettings={render};
})();
