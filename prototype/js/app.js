import {parse,link,go,to} from '@core/router.js';
import {model,effective} from '@core/rbac.js';
import {data,reset} from '@core/store.js';
import {routes,starts,privateScreens} from '@core/roles.js';
import {e,title,notice,button,stateScreen} from '@core/ui.js';
import {targetFor,marker,annotationPanel} from '@core/annotations.js';
import * as review from '@core/review.js';
import * as styleguide from '@screens/styleguide.js';
import * as auth from '@screens/auth.js';
import * as profile from '@screens/profile.js';
import * as events from '@screens/events.js';
import * as historyScreen from '@screens/history.js';
import * as news from '@screens/news.js';
import * as notifications from '@screens/notifications.js';
import * as chat from '@screens/chat.js';
import * as profiles from '@screens/profiles.js';
import * as person from '@screens/person.js';
import * as access from '@screens/access.js';

const screens={styleguide,auth,profile,events,history:historyScreen,news,notifications,chat,profiles,person,access};
const $=id=>document.getElementById(id);
const main=$('main'), panel=$('panel'), dialog=$('comment-form'), marks=$('marks'), hover=$('hover');
async function json(path){
 const response=await fetch(new URL(path,import.meta.url));
 if(!response.ok)throw Error('HTTP '+response.status);
 return response.json();
}
let content,annotations,rbac;
try{[content,annotations,rbac]=await Promise.all([json('../data/content.json'),json('../data/annotations.json'),json('../data/rbac.json')]);}
catch{main.innerHTML=title('shell','Абитуриенты')+notice('shell.data.error','Данные прототипа недоступны. Откройте сайт через статический сервер.','error');throw Error('Prototype data unavailable');}

let context,panelMode='',selectedNote=null,activeTarget=null,selectedTarget=null,lastLink='',renderKey='',report='';
const filters={screen:'',role:'',type:''};
function getContext(route){
 const d=data();const params=route.params;
 const view=route.screen==='styleguide'||routes[route.role].some(([name])=>name===route.screen);
 const subjectId=route.role==='staff'?params.get('as'):null;
 const directory=model({rbac,data:d});
 const subject=directory.accounts.find(account=>account.id===subjectId);
 const rights=effective(directory.roles,subject?.roles??[]);
 const limited=subjectId&&!rights.has('profile_read');
 const allowed=view&&!limited&&!(route.role==='staff'&&params.get('access')==='none')&&
 !(route.role==='user'&&privateScreens.has(route.screen)&&!d.session&&route.screen!=='news'&&params.get('preview')!=='on');
 const forced=params.get('state');
 const state=!view||limited||route.role==='staff'&&params.get('access')==='none'?'forbidden':['empty','loading','error','forbidden'].includes(forced)?forced:allowed?'default':'forbidden';
 return {route,state,allowed,main,content,annotations,rbac,data:d,preview:params.get('preview')==='on'&&!d.session,can(scope){const access=params.get('access');const needed={highlight:'color_access',attendance:'attendance_write',notes:'notes_access'}[scope];return route.role==='staff'&&allowed&&(!subjectId||rights.has(needed))&&(!access||access===scope);},refresh:()=>render(true)};
}
function panelContent(){
 panel.hidden=!panelMode;if(!panelMode)return;
 panel.classList.toggle('review-panel',panelMode==='feedback');
 panel.innerHTML='<div class="actions">'+button('panel.shell.close','Закрыть',{action:'close-panel'})+'</div><h2 data-ui="panel.shell.title">'+(panelMode==='feedback'?'Комментарии':'Требования')+'</h2>'+
 (panelMode==='feedback'?review.listPanel(filters,report):annotationPanel(annotations,context.route.screen,selectedNote,panelMode));
}
function drawMarks(){
 marks.replaceChildren();
 if(!context)return;
 if(context.route.params.get('notes')==='on'){
  annotations.forEach((item,i)=>{
   if(!item.requirement||item.screen!==context.route.screen)return;
   const target=targetFor(document,item.ui);
   if(target)marker(marks,target,String(i+1),'note',0,()=>{panelMode='notes';selectedNote=item;panelContent();});
  });
 }
 if(context.route.params.has('review')){
  const offsets=new Map();
  review.all().filter(x=>x.role===context.route.role&&x.screen===context.route.screen&&x.state===context.state).forEach(item=>{
   const target=targetFor(document,item.ui,item.record);
   if(!target)return;
   const i=offsets.get(target)||0;
   offsets.set(target,i+1);
   marker(marks,target,item.id,'fb',40+i*66,()=>review.openDialog(dialog,item,onSave));
  });
 }
}
function onSave(item){
 report='Сохранён '+item.id;
 const hash=review.feedbackLink(item);
 if(location.hash===hash)render();
 else location.hash=hash;
}
function render(force=false){
 profiles.dismissMenu();
 const route=parse();
 const prev=context?.route.screen;
 context=getContext(route);
 const {state,allowed}=context;
 const keyParams=new URLSearchParams(route.params);keyParams.delete('notes');keyParams.delete('review');
 const currentKey=JSON.stringify([route.role,route.screen,route.id,keyParams.toString(),state]);
 $('roles').value=route.role;$('state').value=state;
 $('fixture').value=route.params.get('fixture')||'';$('access').value=route.params.get('access')||'';
 $('questions').hidden=route.params.get('notes')!=='on';
 $('notes').setAttribute('aria-pressed',String(route.params.get('notes')==='on'));
 $('review').setAttribute('aria-pressed',String(route.params.has('review')));
 $('nav').innerHTML=routes[route.role].map(([slug,name])=>'<a data-ui="shell.nav.'+slug+'"'+(slug===route.screen?' aria-current="page"':'')+' href="'+e(to(route,slug,slug==='person'?'p-001':null))+'">'+e(name)+'</a>').join('');
 if(force||renderKey!==currentKey){
  const module=screens[route.screen];
  const body=module&&(allowed||state!=='forbidden')?module.render(context):stateScreen(context,routes[route.role].find(x=>x[0]===route.screen)?.[1]||'Раздел недоступен','');
  main.innerHTML=(context.preview?notice('shell.preview.notice','Просмотр по ссылке на состояние прототипа. Используются только демонстрационные данные.'):'' )+(body||'');
  renderKey=currentKey;
 }
 if(prev!==route.screen){selectedNote=null;if(panelMode==='notes'||panelMode==='questions')panelMode='';}
 activeTarget=review.highlight(null,hover,activeTarget);selectedTarget?.classList.remove('review-selected');selectedTarget=null;
 const ref=route.params.get('review');
 if(/^FB-\d{3,}$/.test(ref||'')){
  const item=review.all().find(x=>x.id===ref);
  if(item){
   selectedTarget=targetFor(document,item.ui,item.record);
   if(selectedTarget){selectedTarget.classList.add('review-selected');if(lastLink!==location.hash)selectedTarget.scrollIntoView({block:'center'});}
   else report='Элемент '+ref+' недоступен в текущих данных.';
   panelMode='feedback';
  } else {panelMode='feedback';report='Комментарий '+ref+' отсутствует. Импортируйте feedback.json.';}
 }
 lastLink=location.hash;panelContent();requestAnimationFrame(drawMarks);
}
function pick(event){
 const path=event.composedPath();
 const candidates=path.filter(el=>el instanceof HTMLElement&&el.dataset.ui&&!el.closest('#panel, #comment-form, #marks, .tools, .dev'));
 return candidates[event.altKey?1:0]||candidates[0]||null;
}
document.addEventListener('pointermove',ev=>{
 if(context?.route.params.has('review')&&!dialog.open)activeTarget=review.highlight(pick(ev),hover,activeTarget);
});
document.addEventListener('contextmenu',ev=>{
 if(context?.route.params.has('review')&&pick(ev)){ev.preventDefault();return;}
 const row=ev.target.closest('[data-ui="profiles.results.row"]');
 if(context?.route.screen==='profiles'&&row&&profiles.openMenu(context,row,ev.clientX,ev.clientY))ev.preventDefault();
});
document.addEventListener('click',ev=>{
 if(!ev.target.closest('[data-ui="profiles.colors.menu"]'))profiles.dismissMenu();
});
document.addEventListener('click',ev=>{
 if(!context.route.params.has('review')||dialog.open)return;
 const target=pick(ev);if(!target)return;
 ev.preventDefault();ev.stopImmediatePropagation();
 review.openDialog(dialog,review.capture(target,context),onSave);
},true);
document.addEventListener('keydown',ev=>{
 const typing=ev.target instanceof HTMLElement&&ev.target.matches('input,textarea,select,[contenteditable]');
 if(context?.route.screen==='profiles'&&(ev.key==='ContextMenu'||ev.key==='F10'&&ev.shiftKey)){
  const row=ev.target.closest('[data-ui="profiles.results.row"]');
  if(row){const r=row.getBoundingClientRect();if(profiles.openMenu(context,row,r.left,r.bottom,ev.target))ev.preventDefault();}
 }
 if(ev.key==='Escape'){
  if(profiles.dismissMenu(true)){ev.preventDefault();return;}
  if(dialog.open){ev.preventDefault();dialog.close();}
  else if(context.route.params.has('review')){panelMode='';review.toggle(context);}
  else if(panelMode){panelMode='';panelContent();}
 }
 if(!typing&&!dialog.open&&!ev.ctrlKey&&!ev.metaKey&&ev.key.toLowerCase()==='r'){ev.preventDefault();review.toggle(context);}
});
$('roles').onchange=ev=>{
 const role=ev.target.value;const {params}=context.route;
 go({role,screen:starts[role],params}, {state:null,step:null,tab:null,fixture:null,access:null,q:null,page:null,note:null,as:null,preview:null,message:null,review:params.has('review')?'on':null});
};
$('notes').onclick=()=>{
 const on=context.route.params.get('notes')==='on';if(on&&panelMode!=='feedback')panelMode='';
 go(context.route,{notes:on?null:'on'});
};
$('review').onclick=()=>{if(context.route.params.has('review')&&panelMode==='feedback')panelMode='';review.toggle(context);};
$('questions').onclick=()=>{panelMode='questions';selectedNote=null;panelContent();};
document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();};
$('comments').onclick=()=>{panelMode=panelMode==='feedback'?'':'feedback';report='';panelContent();};
$('state').onchange=event=>go(context.route,{state:event.target.value==='default'?null:event.target.value,review:context.route.params.has('review')?'on':null});
$('fixture').onchange=event=>go(context.route,{fixture:event.target.value||null,page:null,review:context.route.params.has('review')?'on':null});
$('access').onchange=event=>go(context.route,{access:event.target.value||null,review:context.route.params.has('review')?'on':null});
$('reset-data').onclick=()=>{if(context.route.params.has('review'))return;reset();render(true);};
$('reset-view').onclick=()=>{panelMode='';selectedNote=null;report='';go(context.route,{notes:null,review:null,state:null,fixture:null,access:null,preview:null},true);};
main.addEventListener('click',ev=>{
 const target=ev.target.closest('[data-action]');
 if(!target||context.state!=='default'&&target.dataset.action!=='retry')return;
 if(target.dataset.action==='retry')return go(context.route,{state:null});
 screens[context.route.screen]?.action?.(context,target.dataset.action);
});
main.addEventListener('input',ev=>{
 if(context.state==='default')screens[context.route.screen]?.input?.(context,ev.target);
});
main.addEventListener('submit',ev=>{
 ev.preventDefault();
 if(context.state!=='default'||context.route.params.has('review'))return;
 screens[context.route.screen]?.submit?.(context,ev.target);
});
panel.addEventListener('click',ev=>{
 const action=ev.target.closest('[data-action]')?.dataset.action;
 if(!action)return;
 if(action==='close-panel')panelMode='';
 if(action==='tab-notes'){panelMode='notes';selectedNote=null;}
 if(action==='tab-questions')panelMode='questions';
 if(action==='export-md')review.download('feedback.md',review.markdown(),'text/markdown;charset=utf-8');
 if(action==='export-json')review.download('feedback.json',JSON.stringify(review.all(),null,2),'application/json');
 if(action==='import-json'){ $('feedback-file').click();return;}
 if(action==='clear-feedback'&&confirm('Очистить все комментарии этого прототипа?')){review.clear();report='Комментарии очищены.';if(/^FB-/.test(context.route.params.get('review')||''))go(context.route,{review:'on'});drawMarks();}
 panelContent();
});
panel.addEventListener('change',async ev=>{
 if(ev.target.dataset.feedbackFilter){filters[ev.target.dataset.feedbackFilter]=ev.target.value;panelContent();return;}
 if(ev.target.id==='feedback-file'&&ev.target.files[0]){
  try{const count=await review.merge(ev.target.files[0]);report='Импортировано: '+count;}
  catch(err){report='Импорт не выполнен. '+err.message;}
  panelContent();drawMarks();
 }
});
addEventListener('hashchange',()=>render());
addEventListener('resize',drawMarks);
addEventListener('scroll',()=>{if(activeTarget)review.highlight(activeTarget,hover,activeTarget);},{passive:true});
if(!location.hash)history.replaceState(null,'','#/user/auth');
render();
