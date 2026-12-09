import {link,to} from '@core/router.js';
import {save} from '@core/store.js';
import {profiles,personName,colors,profileColor,colorPatch} from '@core/profiles.js';
import {eventStatus} from './history.js';
import {title,card,anchor,button,stateScreen,notice,e,fail,clean} from '@core/ui.js';
const tabs=[['info','Информация'],['events','События'],['highlight','Выделение'],['comments','Заметки']];
function getPerson(ctx){return profiles(ctx).find(p=>p.id===(ctx.route.id||'p-001'));}
const historyDate = new Intl.DateTimeFormat('ru-RU',{dateStyle:'long',timeZone:'UTC'});
function activity(ctx,p){
 const {data:d,content:{event}}=ctx;
 const rows=p.id==='p-001'&&d.registered?[
  {id:'registration',date:event.isoDate,status:'Запись подтверждена'},
  ...(d.cancelled?[{id:'cancellation',date:event.isoDate,status:'Отмена'}]:[]),
  ...(d.completed?[{id:'completion',date:event.isoDate,status:'Мероприятие завершено'}]:[]),
  ...(d.attended?[{id:'attendance',date:event.isoDate,status:'Посещение подтверждено'}]:[])
 ]:p.eventHistory||[];
 return rows.map(row=>({...row,title:event.title,displayDate:historyDate.format(new Date(row.date)),source:'Внешняя форма',...(
  row.id==='attendance'||row.status==='Посещение подтверждено'?{source:'Сотрудник'}:
  row.id==='completion'?{source:'Мероприятие'}:{}
 )})).sort((a,b)=>a.date.localeCompare(b.date));
}
function historyItems(ctx,p,query){
 const rows=activity(ctx,p);
 const terms=query.toLocaleLowerCase('ru').trim().split(/\s+/).filter(Boolean);
 const result=rows.filter(x=>terms.every(term=>[x.title,x.displayDate,x.date,x.status,x.source].join(' ').toLocaleLowerCase('ru').includes(term)));
 if(!result.length)return '<p data-ui="person.timeline.empty">'+(rows.length?'По запросу ничего не найдено.':'У профиля пока нет связанных событий.')+'</p>';
 return '<ol class="timeline" data-ui="person.timeline.list">'+result.map(x=>
  '<li data-ui="person.timeline.row" data-record="'+e(x.id)+'"><time datetime="'+e(x.date)+'" data-ui="person.timeline.date">'+e(x.displayDate)+'</time><strong data-ui="person.timeline.name">'+e(x.title)+'</strong><span class="tag" data-ui="person.timeline.status">'+e(x.status)+'</span><span class="muted" data-ui="person.timeline.source">'+e(x.source)+'</span></li>'
 ).join('')+'</ol>';
}
function overviewHistory(ctx,p){
 const query=ctx.route.params.get('history-q')||'';
 return card('person.timeline.card','<h2>История событий</h2><label class="field" data-ui="person.timeline.label">Поиск по истории<input type="search" data-ui="person.timeline.query" value="'+e(query)+'"></label><div data-ui="person.timeline.results" aria-live="polite">'+historyItems(ctx,p,query)+'</div>');
}
export function input(ctx,input){
 if(input.dataset.ui!=='person.timeline.query'||ctx.route.params.has('review'))return;
 const p=getPerson(ctx);
 if(!p)return;
 const query=input.value;
 const results=ctx.main.querySelector('[data-ui="person.timeline.results"]');
 results.innerHTML=historyItems(ctx,p,query);
 ctx.route.params.delete('history-q');
 if(query.trim())ctx.route.params.set('history-q',query);
 window.history.replaceState(null,'',link(ctx.route));
}
function staffNotes(ctx,p){return p.id==='p-001'?ctx.data.notes:ctx.data.staffNotes[p.id]||[];}
export function render(ctx){
 const forced=stateScreen(ctx,'Карточка профиля','Данные профиля отсутствуют.');
 if(forced)return forced;
 const p=getPerson(ctx);
 if(!p)return title('person','Карточка профиля')+notice('person.details.missing','Профиль не найден.','error');
 const d=ctx.data, main=p.id==='p-001', long=ctx.route.params.get('fixture')==='many';
 const name=long&&main&&!p.name?'Александра-Елизавета Константиновна Волкова-Лебедева':personName(p);
 const color=profileColor(ctx,p.id);
 let tab=ctx.route.params.get('tab')||'info';
 if(!tabs.some(x=>x[0]===tab))tab='info';
 const navigation='<nav class="tabs" aria-label="Карточка профиля" data-ui="person.nav.tabs">'+tabs.map(([k,label])=>'<a data-ui="person.nav.'+k+'"'+(tab===k?' aria-current="page"':'')+' href="'+e(to(ctx.route,'person',p.id,{tab:k,fixture:ctx.route.params.get('fixture')}))+'">'+e(label)+'</a>').join('')+'</nav>';
 let content='';
 if(tab==='info')content='<div class="person-overview" data-ui="person.overview.layout">'+card('person.details.card','<h2>Информация</h2>'+[['ID',p.id,'id'],['ФИО',long&&main&&!p.name?name:p.name,'name'],['Email',p.email,'email'],['Телефон',p.phone,'phone'],['Дата рождения',p.birth,'birth']].map(([label,value,id])=>'<p data-ui="person.details.'+id+'"><strong>'+label+'</strong><br>'+e(value||'—')+'</p>').join(''))+overviewHistory(ctx,p)+'</div>';
 if(tab==='events'){
  const item=ctx.content.event;
  content=card('person.events.card','<h2>События</h2>'+(main&&d.registered?'<p data-ui="person.events.name"><strong>'+e(item.title)+'</strong> · '+e(item.date)+'</p><p data-ui="person.events.source" class="muted">Источник записи: внешняя форма</p><p class="tag" data-ui="person.events.status">'+e(eventStatus(d))+'</p>'+
   '<div class="actions">'+(!d.completed&&!d.cancelled&&ctx.can('attendance')?button('person.events.simulate','Сымитировать завершение',{action:'finish-event'}):'')+
   button('person.events.attend','Отметить посещение',{action:'attend',primary:true,disabled:!ctx.can('attendance')||!d.completed||d.cancelled||d.attended})+'</div>'+
   (!ctx.can('attendance')?'<p class="muted" data-ui="person.events.readonly">Доступен только просмотр.</p>':''):
   '<p data-ui="person.events.empty">У профиля пока нет связанных событий.</p>'));
 }
 if(tab==='highlight')content=card('person.highlight.card','<h2>Цветовая пометка</h2><p data-ui="person.highlight.current" data-color="'+e(color)+'">'+e(colors[color||'none']||colors.none)+'</p>'+
 (ctx.can('highlight')?'<form data-form="highlight" data-ui="person.highlight.form"><label class="field" data-ui="person.highlight.label">Выделение<select data-ui="person.highlight.color" name="color">'+Object.entries(colors).map(([v,label])=>'<option value="'+v+'"'+(v===(color||'none')?' selected':'')+'>'+label+'</option>').join('')+'</select></label>'+button('person.highlight.save','Сохранить',{primary:true,type:'submit'})+'</form>':'<p data-ui="person.highlight.readonly">Доступен только просмотр.</p>'));
 if(tab==='comments'){
  const all=staffNotes(ctx,p);
  const items=long?[{id:'sample-long',author:'Другой сотрудник',text:'Пользователь интересуется программами обучения и попросил уточнить дату следующего Дня открытых дверей. '.repeat(6)},...all]:all;
  const edit=all.find(n=>n.id===ctx.route.params.get('note')&&n.author==='Вы');
  content=card('person.comments.card','<h2>Заметки</h2>'+
   (items.length?'<ul class="list" data-ui="person.comments.list">'+items.map(n=>'<li data-ui="person.comments.row" data-record="'+e(n.id)+'"><strong data-ui="person.comments.author">'+e(n.author)+'</strong><p data-ui="person.comments.text">'+e(n.text)+'</p>'+
   (ctx.can('notes')&&n.author==='Вы'?anchor('person.comments.edit','Изменить',to(ctx.route,'person',p.id,{tab:'comments',note:n.id,fixture:ctx.route.params.get('fixture')})):'')+'</li>').join('')+'</ul>':'<p data-ui="person.comments.empty">Заметок пока нет.</p>')+
   (ctx.can('notes')?'<form data-form="staff-note" data-ui="person.comments.form" novalidate><label class="field" data-ui="person.comments.label">'+(edit?'Изменить заметку':'Добавить заметку')+'<textarea name="note" data-ui="person.comments.input" aria-describedby="note-error">'+e(edit?.text||'')+'</textarea><small id="note-error" class="field-error" data-ui="person.comments.error" hidden></small></label>'+
   button('person.comments.save','Сохранить заметку',{type:'submit',primary:true})+'</form>':'<p data-ui="person.comments.readonly">Доступен только просмотр.</p>'));
 }
 return anchor('person.nav.back','К поиску профилей',to(ctx.route,'profiles',null,{fixture:ctx.route.params.get('fixture'),note:null}))+title('person',name,'Профиль '+p.id)+navigation+content;
}
export function action(ctx,act){
 const p=getPerson(ctx);
 if(!ctx.can('attendance')||p?.id!=='p-001'||!ctx.data.registered||ctx.data.cancelled)return;
 if(act==='finish-event'&&!ctx.data.completed){save({completed:true});ctx.refresh();}
 if(act==='attend'&&ctx.data.completed&&!ctx.data.attended){save({attended:true});ctx.refresh();}
}
export function submit(ctx,form){
 if(!ctx.can(form.dataset.form==='highlight'?'highlight':'notes'))return;
 const p=getPerson(ctx);if(!p)return;
 clean(form); const fd=new FormData(form);
 if(form.dataset.form==='highlight'){
  const value=fd.get('color');
  const patch=colorPatch(ctx,p.id,value);
  if(!patch)return;
  save(patch);
 } else {
  const value=fd.get('note').trim();if(!value)return fail(form,'note','Введите текст заметки.');
  const notes=staffNotes(ctx,p);
  const target=ctx.route.params.get('note');
  if(target&&!notes.some(n=>n.id===target&&n.author==='Вы'))return;
  const next=target?notes.map(n=>n.id===target?{...n,text:value}:n):[...notes,{id:'n-'+(notes.length+1),author:'Вы',text:value}];
  save(p.id==='p-001'?{notes:next}:{staffNotes:{...ctx.data.staffNotes,[p.id]:next}});
  if(target){location.hash=to(ctx.route,'person',p.id,{tab:'comments',note:null,fixture:ctx.route.params.get('fixture')});return;}
 }
 ctx.refresh();
}
