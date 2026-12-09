import {read,write} from './store.js';
import {link,go} from './router.js';
import {e,button,field} from './ui.js';
const key='bd-feedback-v1', sequence='bd-feedback-sequence-v1', authorKey='bd-feedback-author-v1';
export const types=['правка UI','новое требование','вопрос к спеке','ошибка'];
export const all=()=>read(key,[]);
const now=()=>new Date().toISOString();
const nextId=()=>{const n=Math.max(read(sequence,0),...all().map(x=>Number(x.id.slice(3))))+1;write(sequence,n);return 'FB-'+String(n).padStart(3,'0')};
export function capture(el,ctx){
 const note=ctx.annotations.find(n=>n.ui===el.dataset.ui);
 const clone=el.cloneNode(true);clone.removeAttribute('style');clone.classList.remove('review-target','review-selected');
 return {ui:el.dataset.ui,role:ctx.route.role,screen:ctx.route.screen,state:ctx.state,record:el.closest('[data-record]')?.dataset.record||'',
  visible:(el.innerText||el.getAttribute('aria-label')||el.getAttribute('name')||'').trim().slice(0,300),
  html:clone.outerHTML.slice(0,300),width:innerWidth,height:innerHeight,date:now(),requirement:note?.requirement||'',status:note?.status||'',route:link(ctx.route,{state:ctx.state,review:null,preview:ctx.route.role==='user'&&ctx.route.screen!=='auth'?'on':ctx.route.params.get('preview')})};
}
export function feedbackLink(item){
 const [path,query]=item.route.split('?');const p=new URLSearchParams(query);
 p.set('state',item.state);p.set('review',item.id);
 return path+'?'+p;
}
export function openDialog(dialog,item,onSave){
 dialog.innerHTML='<form data-ui="feedback.editor.form" novalidate><h2>'+e(item.id||'Новый комментарий')+'</h2><p><code>'+e(item.ui)+'</code></p>'+
 '<label class="field" data-ui="feedback.editor.type.label">Тип<select data-ui="feedback.editor.type" name="type">'+types.map(t=>'<option'+(item.type===t?' selected':'')+'>'+e(t)+'</option>').join('')+'</select></label>'+
 '<label class="field" data-ui="feedback.editor.priority.label">Приоритет<select data-ui="feedback.editor.priority" name="priority"><option'+(item.priority==='обычный'?' selected':'')+'>обычный</option><option'+(item.priority==='высокий'?' selected':'')+'>высокий</option></select></label>'+
 field('feedback.editor.author','Автор','author',{value:item.author??read(authorKey,'')})+
 '<label class="field" data-ui="feedback.editor.comment.label">Комментарий<textarea name="comment" data-ui="feedback.editor.comment">'+e(item.comment)+'</textarea></label><p role="alert" data-ui="feedback.editor.error" hidden></p>'+
 '<div class="actions">'+button('feedback.editor.save','Сохранить',{primary:true,type:'submit'})+button('feedback.editor.cancel','Закрыть',{action:'close-dialog'})+'</div></form>';
 const form=dialog.querySelector('form');
 dialog.querySelector('[data-action=close-dialog]').onclick=()=>dialog.close();
 form.onsubmit=event=>{
  event.preventDefault();const fd=new FormData(form);
  const author=fd.get('author').trim(),comment=fd.get('comment').trim();
  if(!author||!comment){const error=form.querySelector('[role=alert]');error.hidden=false;error.textContent='Укажите автора и текст комментария.';return;}
  const entry={...item,id:item.id||nextId(),type:fd.get('type'),priority:fd.get('priority'),author,comment,date:item.date||now(),updated:now()};
  entry.link=feedbackLink(entry);
  write(authorKey,author);write(key,[...all().filter(x=>x.id!==entry.id),entry].sort((a,b)=>Number(a.id.slice(3))-Number(b.id.slice(3))));
  dialog.close();onSave(entry);
 };
 if(!dialog.open)dialog.showModal();
}
const opts=(values,selected)=>'<option value="">Все</option>'+values.map(v=>'<option value="'+e(v)+'"'+(selected===v?' selected':'')+'>'+e(v)+'</option>').join('');
export function listPanel(filters,message=''){
 const records=all();
 const filterField=(k,label,values)=>'<label class="field" data-ui="feedback.list.'+k+'.label">'+label+'<select data-feedback-filter="'+k+'" data-ui="feedback.list.'+k+'">'+opts(values,filters[k])+'</select></label>';
 const filtered=records.filter(x=>Object.entries(filters).every(([k,v])=>!v||x[k]===v));
 return filterField('screen','Экран',[...new Set(records.map(x=>x.screen))])+filterField('type','Тип',types)+filterField('role','Роль',['user','staff','admin'])+
 '<div class="actions">'+button('feedback.list.markdown','Экспорт feedback.md',{action:'export-md'})+button('feedback.list.json','Экспорт feedback.json',{action:'export-json'})+button('feedback.list.import','Импорт feedback.json',{action:'import-json'})+button('feedback.list.clear','Очистить',{action:'clear-feedback'})+'</div>'+
 '<input data-ui="feedback.list.file" type="file" id="feedback-file" accept=".json,application/json" hidden>'+
 (message?'<p role="status" data-ui="feedback.list.status">'+e(message)+'</p>':'')+
 (filtered.length?'<ul class="list">'+filtered.map(x=>'<li data-ui="feedback.list.item" data-record="'+e(x.id)+'"><a data-ui="feedback.list.jump" href="'+e(feedbackLink(x))+'">'+e(x.id+' · '+x.type+' · '+x.ui)+'</a><p>'+e(x.comment)+'</p><p class="muted">'+e(x.author+' · '+x.priority)+'</p></li>').join('')+'</ul>':'<p data-ui="feedback.list.empty">Комментариев нет.</p>');
}
export function markdown(){
 return '# Обратная связь\n\n'+all().map(x=>'### '+x.id+' · '+x.type+' · '+x.priority+' · '+x.ui+'\nРоль: '+x.role+' · Экран: '+x.screen+' · Состояние: '+x.state+' · Окно: '+x.width+'×'+x.height+'\nСсылка: '+feedbackLink(x)+'\nТребование: '+(x.requirement||'—')+(x.status?' ('+x.status+')':'')+'\nЭлемент: '+x.html+'\nВидимый текст: '+x.visible+'\nАвтор: '+x.author+' · Дата: '+x.date+'\nКомментарий: '+x.comment).join('\n\n')+'\n';
}
export function download(name,body,type){
 const url=URL.createObjectURL(new Blob([body],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export function clear(){write(key,[])}
export async function merge(file){
 const payload=JSON.parse(await file.text());
 const rows=Array.isArray(payload)?payload:payload?.comments;
 if(!Array.isArray(rows))throw Error('Ожидался JSON со списком комментариев.');
 const merged=new Map(all().map(x=>[x.id,x]));
 for(const x of rows){
  if(!x||!/^FB-\d{3,}$/.test(x.id)||!['user','staff','admin'].includes(x.role)||!/^[a-z-]+$/.test(x.screen)||
    !/^[a-z]+(?:[.-][a-z]+)+$/.test(x.ui)||!types.includes(x.type)||typeof x.comment!=='string'||
    typeof x.author!=='string'||!['default','empty','loading','error','forbidden'].includes(x.state)||
    typeof x.route!=='string'||!x.route.startsWith('#/'))throw Error('В файле есть комментарий с неверным форматом.');
  merged.set(x.id,{...x,link:feedbackLink(x)});
 }
 write(key,[...merged.values()].sort((a,b)=>Number(a.id.slice(3))-Number(b.id.slice(3))));
 write(sequence,Math.max(read(sequence,0),...Array.from(merged.keys(),id=>Number(id.slice(3)))));
 return rows.length;
}
export function highlight(el,tooltip,previous){
 if(previous!==el)previous?.classList.remove('review-target');
 if(!el){tooltip.hidden=true;return null;}
 el.classList.add('review-target');const r=el.getBoundingClientRect();
 tooltip.textContent=el.dataset.ui;tooltip.hidden=false;
 tooltip.style.left=Math.max(0,Math.min(innerWidth-210,r.left))+'px';
 tooltip.style.top=Math.max(0,r.top-25)+'px';return el;
}
export function toggle(ctx){go(ctx.route,{review:ctx.route.params.has('review')?null:'on'});}
