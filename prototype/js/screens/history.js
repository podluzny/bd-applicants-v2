import {to} from '@core/router.js';
import {title,card,anchor,stateScreen,e} from '@core/ui.js';
export function eventStatus(d){return d.cancelled?'Отмена':d.attended?'Посещение подтверждено':d.completed?'Мероприятие завершено':'Запись подтверждена'}
export function render(ctx){
 const forced=stateScreen(ctx,'История активности','Подтверждённых событий пока нет.');
 if(forced)return forced;
 const d=ctx.data, item=ctx.content.event, fixture=ctx.route.params.get('fixture');
 const rows=fixture==='zero'?[]:fixture==='one'?[[item.title,item.date,'Запись подтверждена']]:fixture==='many'?
 [[item.title,'24 января 2027','Посещение подтверждено'],[item.title,'28 марта 2027','Отмена'],[item.title,'16 мая 2027','Запись подтверждена'],[item.title,'16 мая 2027','Мероприятие завершено']]:
 d.registered?[[item.title,item.date,eventStatus(d)]]:[];
 return title('history','История активности')+(rows.length?card('history.events.card','<ul class="list" data-ui="history.events.list">'+rows.map(([name,date,status])=>'<li data-ui="history.events.row"><strong>'+e(name)+'</strong><br><span class="muted">'+e(date)+'</span><br><span class="tag" data-ui="history.events.status">'+e(status)+'</span></li>').join('')+'</ul>'):card('history.state.empty','Подтверждённых событий пока нет.','empty'))+
 anchor('history.events.browse','Перейти к мероприятиям',to(ctx.route,'events'));
}
