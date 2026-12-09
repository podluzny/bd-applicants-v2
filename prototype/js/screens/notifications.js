import {to} from '@core/router.js';
import {save} from '@core/store.js';
import {title,card,anchor,stateScreen,e} from '@core/ui.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Уведомления','Уведомлений пока нет.');
 if(forced)return forced;
 const alerts=ctx.data.messages.filter(x=>x.kind==='support');
 return title('notifications','Уведомления')+(alerts.length?card('notifications.inbox.card','<ul class="list" data-ui="notifications.inbox.list">'+alerts.map(x=>'<li data-ui="notifications.inbox.row" data-record="'+e(x.id)+'">'+anchor('notifications.inbox.open','Ответ поддержки',to(ctx.route,'chat',null,{message:x.id}))+' <span class="tag" data-ui="notifications.inbox.status">'+(ctx.data.readAlerts.includes(x.id)?'Прочитано':'Новое')+'</span><p>'+e(x.text)+'</p></li>').join('')+'</ul>'):card('notifications.state.empty','Уведомлений пока нет.','empty'));
}
export function opened(id,ctx){if(id&&ctx.data.messages.some(x=>x.id===id&&x.kind==='support')&&!ctx.data.readAlerts.includes(id))save({readAlerts:[...ctx.data.readAlerts,id]});}
