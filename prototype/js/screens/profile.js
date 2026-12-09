import {to} from '@core/router.js';
import {save} from '@core/store.js';
import {title,card,field,button,notice,stateScreen,clean,fail,e} from '@core/ui.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Профиль','Профиль пока не заполнен.');
 if(forced)return forced;
 const d=ctx.data;
 return title('profile','Профиль')+card('profile.details.card',
 '<p data-ui="profile.details.email"><strong>Email</strong><br>'+e(d.email||'—')+'</p>'+
 '<p data-ui="profile.details.prompt">ФИО и дата рождения помогают связать профиль со сведениями о поступлении. Их можно указать позже.</p>'+
 '<form data-form="profile" data-ui="profile.details.form" novalidate>'+field('profile.details.name','ФИО','name',{value:d.name})+field('profile.details.birth','Дата рождения','birth',{type:'date',value:d.birth})+
 '<div class="actions">'+button('profile.details.save','Сохранить',{primary:true,type:'submit'})+button('profile.details.skip','Заполнить позже',{action:'skip'})+'</div></form>')+
 card('profile.phone.card','<h2>Телефон</h2>'+(d.verifiedPhone?notice('profile.phone.verified',d.phone+' · подтверждён','success'):'')+
 '<form data-form="'+(d.pendingPhone?'phone-code':'phone')+'" data-ui="profile.phone.form" novalidate>'+
 (d.pendingPhone?notice('profile.phone.example','Код прототипа: 135790. SMS не отправляется.')+field('profile.phone.code','Код подтверждения','code',{inputmode:'numeric'}):field('profile.phone.number','Номер телефона','phone',{type:'tel',value:d.phone}))+button('profile.phone.confirm',d.pendingPhone?'Подтвердить телефон':'Получить код',{type:'submit'})+'</form>');
}
export function action(ctx,action){if(action==='skip'){save({profileSkipped:true});location.hash=to(ctx.route,'events');}}
export function submit(ctx,form){
 clean(form); const fd=new FormData(form);
 switch(form.dataset.form){
 case 'profile':{
  const birth=fd.get('birth');
  if(birth&&birth>new Date().toISOString().slice(0,10))return fail(form,'birth','Укажите дату рождения в прошлом.');
  save({name:fd.get('name').trim(),birth,profileSkipped:false});location.hash=to(ctx.route,'events');break;
 }
 case 'phone':{
  const phone=fd.get('phone').trim();
  if(!/^\+?[\d\s()-]+$/.test(phone)||phone.replace(/\D/g,'').length<8||phone.replace(/\D/g,'').length>15)return fail(form,'phone','Проверьте номер телефона.');
  save({pendingPhone:phone});ctx.refresh();break;
 }
 case 'phone-code':
  if(fd.get('code')!=='135790')return fail(form,'code','Код неверный или истёк.');
  save({phone:ctx.data.pendingPhone,pendingPhone:'',verifiedPhone:true});ctx.refresh();break;
 }
}
