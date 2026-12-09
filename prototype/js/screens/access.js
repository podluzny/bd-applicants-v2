import {link} from '@core/router.js';
import {model,effective,commit} from '@core/rbac.js';
import {title,card,stateScreen,anchor,field,button,e,fail,clean,notice} from '@core/ui.js';
const tabs=[['accounts','Учётные записи'],['roles','Ролевая модель']];
const permissionGroups=(permissions)=>[...new Set(permissions.map(([,group])=>group))];
const path=(ctx,params)=>link(ctx.route,{tab:null,account:null,edit:null,view:null,q:null,status:null,...params});
function route(ctx,params){
 const next=path(ctx,params);
 if(location.hash===next)ctx.refresh();
 else location.hash=next;
}
const names=(roles,ids)=>roles.filter(r=>ids.includes(r.id)).map(r=>r.name).join(', ')||'Роли не назначены';
const options=(roles,selected)=>roles.map(role=>'<label class="check" data-ui="access.assignment.option" data-record="'+e(role.id)+'"><input type="checkbox" name="role" data-ui="access.assignment.role" value="'+e(role.id)+'"'+(selected.includes(role.id)?' checked':'')+'>'+e(role.name)+'</label>').join('');
function accounts(ctx,m){
 const q=ctx.route.params.get('q')||'';
 const view=ctx.route.params.get('view')==='cards'?'cards':'table';
 const query=q.trim().toLocaleLowerCase('ru');
 const found=m.accounts.filter(a=>[a.id,a.name,a.email,names(m.roles,a.roles)].some(v=>v.toLocaleLowerCase('ru').includes(query)));
 const viewLinks='<div class="actions" data-ui="access.accounts.views">'+['table','cards'].map(v=>'<a class="button" aria-current="'+(v===view?'page':'false')+'" data-ui="access.accounts.'+v+'" href="'+e(path(ctx,{view:v,q}))+'">'+(v==='table'?'Таблица':'Карточки')+'</a>').join('')+'</div>';
 const open=a=>anchor('access.accounts.open','Назначить роли',path(ctx,{view,q,account:a.id}));
 const rows=view==='table'?'<div class="table-wrap"><table data-ui="access.accounts.tabledata"><thead><tr><th data-ui="access.accounts.employee">Сотрудник</th><th data-ui="access.accounts.email">Email</th><th data-ui="access.accounts.roles">Роли</th><th data-ui="access.accounts.operation">Действие</th></tr></thead><tbody>'+found.map(a=>'<tr data-ui="access.accounts.row" data-record="'+e(a.id)+'"><td>'+e(a.name)+'<br><small>'+e(a.id)+'</small></td><td>'+e(a.email)+'</td><td>'+e(names(m.roles,a.roles))+'</td><td>'+open(a)+'</td></tr>').join('')+'</tbody></table></div>':
 '<div class="account-grid" data-ui="access.accounts.grid">'+found.map(a=>'<article class="card" data-ui="access.accounts.card" data-record="'+e(a.id)+'"><h3>'+e(a.name)+'</h3><p>'+e(a.email)+'</p><p>'+e(names(m.roles,a.roles))+'</p>'+open(a)+'</article>').join('')+'</div>';
 return card('access.accounts.list','<h2>Учётные записи сотрудников</h2>'+viewLinks+
 '<form data-form="account-search" novalidate data-ui="access.accounts.searchform">'+field('access.accounts.query','Имя, email, ID или роль','q',{type:'search',value:q})+button('access.accounts.search','Найти',{type:'submit'})+'</form>'+
 '<p class="muted" data-ui="access.accounts.count">Найдено: '+found.length+'</p>'+
 (found.length?rows:notice('access.accounts.noresults','Учётные записи не найдены.')));
}
function assignment(ctx,m,a){
 const active=effective(m.roles,a.roles);
 return card('access.assignment.card','<h2>'+e(a.name)+'</h2><p data-ui="access.assignment.email">'+e(a.email)+'</p>'+
 '<form data-form="assign" data-ui="access.assignment.form"><fieldset data-ui="access.assignment.list"><legend>Роли сотрудника</legend>'+options(m.roles,a.roles)+'</fieldset>'+
 '<div class="actions">'+button('access.assignment.save','Сохранить роли',{primary:true,type:'submit'})+anchor('access.assignment.cancel','К списку',path(ctx,{view:ctx.route.params.get('view'),q:ctx.route.params.get('q')}))+'</div></form>'+
 '<h3>Действующие права</h3><ul class="list" data-ui="access.assignment.effective">'+(active.size?m.permissions.filter(([id])=>active.has(id)).map(([id,,name])=>'<li data-ui="access.assignment.permission" data-record="'+e(id)+'">'+e(name)+'</li>').join(''):'<li>Права не назначены</li>')+'</ul>'+anchor('access.assignment.preview','Проверить доступ к профилям',link({role:'staff',screen:'profiles'},{as:a.id})));
}
function roleList(ctx,m){
 return card('access.roles.list','<h2>Роли</h2>'+anchor('access.roles.create','Создать роль',path(ctx,{tab:'roles',edit:'new'}),true)+
 '<ul class="list" data-ui="access.roles.items">'+m.roles.map(r=>'<li data-ui="access.roles.row" data-record="'+e(r.id)+'"><strong>'+e(r.name)+'</strong><p class="muted">Прав: '+r.rights.length+' · Учётных записей: '+m.accounts.filter(a=>a.roles.includes(r.id)).length+'</p>'+anchor('access.roles.open','Изменить права',path(ctx,{tab:'roles',edit:r.id}))+'</li>').join('')+'</ul>');
}
function editor(ctx,m,r){
 return card('access.editor.card','<h2>'+(r?'Изменить роль':'Создать роль')+'</h2>'+
 '<form data-form="role" novalidate data-ui="access.editor.form">'+field('access.editor.name','Название роли','name',{value:r?.name})+
 permissionGroups(m.permissions).map(group=>'<fieldset data-ui="access.editor.group"><legend>'+e(group)+'</legend>'+
 m.permissions.filter(([,g])=>g===group).map(([id,,name])=>'<label class="check" data-ui="access.editor.option" data-record="'+e(id)+'"><input type="checkbox" data-ui="access.editor.permission" name="right" value="'+e(id)+'"'+(r?.rights.includes(id)?' checked':'')+'>'+e(name)+'</label>').join('')+'</fieldset>').join('')+
 '<div class="actions">'+button('access.editor.save','Сохранить роль',{primary:true,type:'submit'})+anchor('access.editor.cancel','К ролям',path(ctx,{tab:'roles'}))+'</div></form>');
}
export function render(ctx){
 const forced=stateScreen(ctx,'Управление доступом','Нет учётных записей.');
 if(forced)return forced;
 const m=model(ctx),{params}=ctx.route,tab=params.get('tab')==='roles'?'roles':'accounts';
 const account=params.get('account'), edit=params.get('edit');
 const a=m.accounts.find(a=>a.id===account),r=m.roles.find(r=>r.id===edit);
 const message=params.get('status')==='saved'?notice('access.feedback.saved','Изменения сохранены.','success'):'';
 const nav='<nav class="tabs" aria-label="Управление доступом" data-ui="access.nav.tabs">'+tabs.map(([id,label])=>'<a data-ui="access.nav.'+id+'" aria-current="'+(id===tab?'page':'false')+'" href="'+e(path(ctx,{tab:id}))+'">'+e(label)+'</a>').join('')+'</nav>';
 const body=tab==='roles'?(edit?(edit==='new'||r?editor(ctx,m,r):notice('access.feedback.missing','Роль не найдена.','error')):roleList(ctx,m)):(account?(a?assignment(ctx,m,a):notice('access.feedback.missing','Учётная запись не найдена.','error')):accounts(ctx,m));
 return title('access','Управление доступом')+nav+message+'<div data-ui="access.stub.card"><div data-ui="access.stub.scope">'+body+'</div></div>';
}
export function submit(ctx,form){
 if(ctx.route.role!=='admin'||!ctx.allowed||ctx.state!=='default'||ctx.route.params.has('review'))return;
 const m=model(ctx),params=ctx.route.params, fields=new FormData(form);
 if(form.dataset.form==='account-search')return route(ctx,{view:params.get('view'),q:fields.get('q').trim()});
 if(form.dataset.form==='assign'){
  const a=m.accounts.find(a=>a.id===params.get('account'));
  const roles=fields.getAll('role');
  if(!a||roles.some(id=>!m.roles.some(r=>r.id===id)))return;
  if(JSON.stringify(a.roles)!==JSON.stringify(roles))commit(ctx,{rbacAccounts:m.accounts.map(row=>row===a?{...row,roles}:row)},'Назначение ролей',a.id,a.roles,roles);
  return route(ctx,{account:a.id,view:params.get('view'),q:params.get('q'),status:'saved'});
 }
 if(form.dataset.form!=='role')return;
 clean(form);
 const edit=params.get('edit'), old=m.roles.find(r=>r.id===edit);
 if(edit!=='new'&&!old)return;
 const name=fields.get('name').trim();
 if(!name)return fail(form,'name','Укажите название роли.');
 if(m.roles.some(r=>r!==old&&r.name.toLocaleLowerCase('ru')===name.toLocaleLowerCase('ru')))return fail(form,'name','Роль с таким названием уже существует.');
 const rights=fields.getAll('right');
 if(rights.some(id=>!m.permissions.some(([key])=>key===id)))return;
 const role={id:old?.id??crypto.randomUUID(),name,rights};
 if(JSON.stringify(old)!==JSON.stringify(role))commit(ctx,{rbacRoles:old?m.roles.map(r=>r===old?role:r):[...m.roles,role]},old?'Изменение прав роли':'Создание роли',role.id,old??null,role);
 route(ctx,{tab:'roles',status:'saved'});
}
