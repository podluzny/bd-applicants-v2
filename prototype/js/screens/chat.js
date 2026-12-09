import {save} from '@core/store.js';
import {title,card,button,notice,stateScreen,e,clean,fail} from '@core/ui.js';
import {opened} from './notifications.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Чат','В переписке пока нет сообщений.');
 if(forced)return forced;
 if(!ctx.route.params.has('review')&&!ctx.preview)opened(ctx.route.params.get('message'),ctx);
 const selected=ctx.route.params.get('message');
 const messages=ctx.data.messages;
 return title('chat','Чат','Индивидуальный канал поддержки')+
 card('chat.thread.card',messages.length?'<ul class="list" data-ui="chat.thread.list">'+messages.map(x=>'<li data-ui="chat.thread.message" data-record="'+e(x.id)+'" class="'+(x.id===selected?'notice':'')+'"><strong>'+e(x.author)+'</strong><p>'+e(x.text)+'</p></li>').join('')+'</ul>':'<p data-ui="chat.thread.empty">В переписке пока нет сообщений.</p>')+
 (ctx.data.chatDraft?notice('chat.compose.failure','Не удалось отправить сообщение. Текст сохранён для повтора.','error'):'')+
 '<form data-ui="chat.compose.form" data-form="chat" novalidate><label class="field" data-ui="chat.compose.label">Сообщение<textarea data-ui="chat.compose.text" name="text" aria-describedby="chat-error">'+e(ctx.data.chatDraft||'')+'</textarea><small id="chat-error" class="field-error" data-ui="chat.compose.error" hidden></small></label><div class="actions">'+button('chat.compose.send',ctx.data.chatDraft?'Повторить отправку':'Отправить',{primary:true,type:'submit'})+button('chat.compose.simulate','Сымитировать сбой',{action:'simulate'})+'</div></form>';
}
export function action(ctx,action){if(action==='simulate'){const box=ctx.main.querySelector('[name=text]');if(!box.value.trim())return fail(box.form,'text','Введите сообщение.');save({chatDraft:box.value});ctx.refresh();}}
export function submit(ctx,form){
 clean(form);const value=new FormData(form).get('text').trim();
 if(!value)return fail(form,'text','Введите сообщение.');
 const n=ctx.data.messages.length;
 save({chatDraft:'',messages:[...ctx.data.messages,{id:'m-'+(n+1),author:'Вы',kind:'user',text:value},
 {id:'m-'+(n+2),author:ctx.content.followers[0],kind:'support',text:'Получили ваш вопрос.'},
 {id:'m-'+(n+3),author:ctx.content.followers[1],kind:'support',text:'Информация о мероприятиях и записи доступна в кабинете.'}]});
 ctx.refresh();
}
