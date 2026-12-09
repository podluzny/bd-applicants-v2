import {go,to} from '@core/router.js';
import {save} from '@core/store.js';
import {title,card,button,notice,anchor,stateScreen,e} from '@core/ui.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Мероприятия','Сейчас нет доступных мероприятий.');
 if(forced)return forced;
 const d=ctx.data, item=ctx.content.event, external=ctx.route.params.get('step')==='external';
 const registered=d.registered&&!d.cancelled;
 return title('events', external?'Внешняя форма':'Мероприятия')
 +card('events.item.card','<h2 data-ui="events.item.name">'+e(item.title)+'</h2><p data-ui="events.item.date">'+e(item.date)+'</p><p data-ui="events.item.description">'+e(item.description)+'</p><p class="muted" data-ui="events.item.source">Источник: '+e(item.source)+'</p>'+
 (external?notice('events.form.stub','Заглушка внешней формы. Подтверждение вернёт событие в кабинет.')+
 button('events.form.confirm',registered?'Подтвердить отмену':'Подтвердить запись',{primary:true,action:registered?'cancel':'register'})+
 ' '+anchor('events.form.back','Вернуться без изменений',to(ctx.route,'events')):
 (registered?notice('events.item.status','Вы записаны.','success'):d.cancelled?notice('events.item.status','Запись отменена.'):'')+
 '<div class="actions">'+button('events.item.open',registered?'Открыть форму отмены':'Перейти к записи',{primary:true,action:'external'})+anchor('events.item.history','История активности',to(ctx.route,'history'))+'</div>'));
}
export function action(ctx,action){
 if(action==='external')return go(ctx.route,{step:'external'});
 if(action==='register'||action==='cancel'){save({registered:true,cancelled:action==='cancel',completed:false,attended:false});location.hash=to(ctx.route,'history');}
}
