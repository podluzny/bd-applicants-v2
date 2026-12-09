import {save} from '@core/store.js';
import {go,to} from '@core/router.js';
import {profiles,personName,colors,profileColor,colorPatch} from '@core/profiles.js';
import {title,card,anchor,field,button,stateScreen,e} from '@core/ui.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Поиск профилей','Профили не найдены.');
 if(forced)return forced;
 const q=ctx.route.params.get('q')||'';
 const results=profiles(ctx).filter(p=>[p.id,p.name,p.email,p.phone].some(v=>v?.toLowerCase().includes(q.trim().toLowerCase())));
 const pageCount=Math.max(1,Math.ceil(results.length/20));
 const page=Math.min(pageCount,Math.max(1,parseInt(ctx.route.params.get('page'),10)||1));
 const action=(n)=>to(ctx.route,'profiles',null,{page:String(n),fixture:ctx.route.params.get('fixture')});
 const table=results.length?'<div class="table-wrap" data-ui="profiles.results.wrap"><table data-ui="profiles.results.table"><thead><tr><th scope="col" data-ui="profiles.columns.id">ID</th><th scope="col" data-ui="profiles.columns.admission">ID системы приёма</th><th scope="col" data-ui="profiles.columns.name">ФИО</th><th scope="col" data-ui="profiles.columns.birth">Дата рождения</th><th scope="col" data-ui="profiles.columns.email">Email</th><th scope="col" data-ui="profiles.columns.phone">Телефон</th></tr></thead><tbody>'+
 results.slice((page-1)*20,page*20).map(p=>'<tr data-ui="profiles.results.row" data-record="'+e(p.id)+'" data-color="'+e(profileColor(ctx,p.id))+'"><td data-ui="profiles.results.id">'+e(p.id)+'</td><td data-ui="profiles.results.admission">'+e(p.admissionIds?.join(', ')||'—')+'</td><td data-ui="profiles.results.name">'+anchor('profiles.results.open',personName(p),to(ctx.route,'person',p.id,{fixture:ctx.route.params.get('fixture')}))+'</td><td data-ui="profiles.results.birth">'+e(p.birth?new Intl.DateTimeFormat('ru-RU',{timeZone:'UTC'}).format(new Date(p.birth)):'—')+'</td><td data-ui="profiles.results.email">'+e(p.email||'—')+'</td><td data-ui="profiles.results.phone">'+e(p.phone||'—')+'</td></tr>').join('')+'</tbody></table></div>'+
 (pageCount>1?'<div class="actions" data-ui="profiles.results.pagination">'+(page>1?anchor('profiles.results.previous','Назад',action(page-1)):'')+'<span data-ui="profiles.results.page">Страница '+page+' из '+pageCount+'</span>'+(page<pageCount?anchor('profiles.results.next','Далее',action(page+1)):'')+'</div>':''):card('profiles.state.empty','Профили не найдены.','empty');
 return title('profiles','Поиск профилей')+'<form data-ui="profiles.search.form" data-form="search">'+field('profiles.search.query','ФИО, email, телефон или ID','q',{value:q})+button('profiles.search.submit','Найти',{primary:true,type:'submit'})+'</form>'+
 card('profiles.results.card','<p data-ui="profiles.results.count">Найдено: '+results.length+'</p>'+table);
}
export function submit(ctx,form){go(ctx.route,{q:new FormData(form).get('q').trim()||null,page:null});}

export function dismissMenu(restore=false){
 const menu=document.querySelector('[data-ui="profiles.colors.menu"]');
 if(!menu)return false;
 const opener=menu.opener;
 menu.remove();
 if(restore)opener?.focus();
 return true;
}

export function openMenu(ctx,row,x,y,opener=document.activeElement){
 if(!ctx.can('highlight')||ctx.state!=='default'||ctx.route.params.has('review'))return false;
 dismissMenu();
 const id=row.dataset.record;
 const selected=profileColor(ctx,id)||'none';
 const menu=document.createElement('div');
 menu.className='row-menu';
 menu.dataset.ui='profiles.colors.menu';
 menu.setAttribute('role','group');
 menu.setAttribute('aria-label','Выделение строки');
 menu.opener=opener;
 menu.innerHTML='<strong>Выделение строки</strong>'+Object.entries(colors).map(([value,label])=>
  '<button type="button" data-ui="profiles.colors.'+value+'" data-color="'+(value==='none'?'':value)+'" aria-pressed="'+(value===selected)+'"><span class="row-color-swatch" aria-hidden="true"></span>'+e(label)+'</button>').join('');
 ctx.main.append(menu);
 const bounds=menu.getBoundingClientRect();
 menu.style.left=Math.max(0,Math.min(x,innerWidth-bounds.width))+'px';
 menu.style.top=Math.max(0,Math.min(y,innerHeight-bounds.height))+'px';
 menu.querySelectorAll('button').forEach(button=>button.onclick=()=>{
  const patch=colorPatch(ctx,id,button.dataset.color||'none');
  if(!patch)return;
  save(patch);
  dismissMenu();
  ctx.refresh();
  [...ctx.main.querySelectorAll('[data-ui="profiles.results.row"]')].find(item=>item.dataset.record===id)?.querySelector('a')?.focus();
 });
 menu.querySelector('[aria-pressed="true"]').focus();
 return true;
}
