(() => {
 const teams=['Iberia Brand','Iberia Digital','Innovation','Iberia Loyalty','Employee Experience','CS Agency','Iberia Onboarding'];
 const organizationRoles=['Admin','Billing Admin','Brand Guardian','Publisher'];
 const teamRoles=['Viewer','Creator','Team Lead'];
 const extras=['Generate audio','Generate videos','Clone voices','Create and manage own voices'];
 const rolePermissions={
  Viewer:['campaign:read','workflow:read'],
  Creator:['campaign:read','campaign:comment','campaign:submit','image:generate','workflow:read','workflow:execute'],
  'Team Lead':['analytics:read','campaign:read','campaign:comment','campaign:submit','image:generate','member:manage','workflow:read','workflow:execute','workflow:manage']
 };
 const demoId='demo-santi';
 const toList=value=>Array.isArray(value)?value:typeof value==='string'?value.split(',').map(x=>x.trim()).filter(Boolean):[];
 const known=(value,allowed)=>[...new Set(toList(value).filter(role=>allowed.includes(role)))];
 function normalize(member){
  const memberships=Array.isArray(member.memberships)?member.memberships:toList(member.team).map(team=>({team,roles:toList(member.teamRole).map(role=>role==='Lead'?'Team Lead':role==='Member'?'Viewer':role),extras:[]}));
  return {id:member.id,name:member.name,email:member.email,orgRoles:known(member.orgRoles??member.role,organizationRoles),memberships:memberships.filter((m,i)=>teams.includes(m.team)&&memberships.findIndex(entry=>entry.team===m.team)===i).map(m=>({team:m.team,roles:known(m.roles,teamRoles),extras:known(m.extras,extras)}))};
 }
 function example(){
  return {id:demoId,name:'Santi Becerra',email:'cont.sbecerra@iberia.es',orgRoles:['Admin','Billing Admin','Brand Guardian','Publisher'],
   memberships:teams.map(team=>({team,roles:['Iberia Brand','Innovation'].includes(team)?['Team Lead']:['Viewer'],extras:team==='Iberia Loyalty'?extras.slice():team==='Innovation'?[extras[0],extras[1],extras[3]]:[]}))};
 }
 function canManage(member,team){
  return Boolean(member?.orgRoles.includes('Billing Admin')&&member.memberships.some(m=>m.team===team&&m.roles.includes('Team Lead')));
 }
 function effective(member,membership){
  const granted=membership.roles.flatMap(role=>rolePermissions[role]||[]);
  return [...new Set([...granted,...membership.extras,...(canManage(member,membership.team)?['credits:manage']:[])])];
 }
 window.CreditGovernance={teams,organizationRoles,teamRoles,extras,demoId,normalize,example,canManage,effective};
})();
