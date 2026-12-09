import {go,to} from '@core/router.js';
import {save} from '@core/store.js';
import {title,card,field,button,notice,anchor,stateScreen,fail,clean} from '@core/ui.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Вход и регистрация','Введите email, чтобы начать регистрацию.');
 if(forced)return forced;
 const step=ctx.route.params.get('step');
 return title('auth','Вход и регистрация')+card('auth.entry.card',step==='code'?
 '<h2>Подтвердите email</h2>'+notice('auth.code.example','Код прототипа: 246810. Письмо не отправляется.')+
 '<form data-ui="auth.code.form" data-form="code" novalidate>'+field('auth.code.value','Код из письма','code',{inputmode:'numeric',autocomplete:'one-time-code'})+
 button('auth.code.submit','Подтвердить',{primary:true,type:'submit'})+anchor('auth.code.back','Изменить email',to(ctx.route,'auth'))+'</form>':
 '<form data-ui="auth.entry.form" data-form="email" novalidate>'+field('auth.entry.email','Email','email',{type:'email',autocomplete:'email',value:ctx.data.pendingEmail||ctx.data.email})+
 '<label class="check" data-ui="auth.entry.consent.label"><input type="checkbox" name="consent" data-ui="auth.entry.consent" aria-describedby="consent-error">Согласие на обработку персональных данных при регистрации</label><small id="consent-error" class="field-error" data-ui="auth.entry.consent.error" hidden></small>'+
 button('auth.entry.submit','Получить код',{primary:true,type:'submit'})+'</form>');
}
export function submit(ctx,form){
 clean(form);
 const fd=new FormData(form);
 if(form.dataset.form==='email'){
  const email=String(fd.get('email')).trim().toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail(form,'email','Введите корректный email.');
  if(!(ctx.data.account&&ctx.data.email===email)&&!fd.has('consent'))return fail(form,'consent','Для регистрации подтвердите согласие.');
  save({pendingEmail:email});
  return go(ctx.route,{step:'code'});
 }
 if(!ctx.data.pendingEmail)return go(ctx.route,{step:null});
 if(fd.get('code')!=='246810')return fail(form,'code','Код неверный или истёк.');
 const returning=ctx.data.account&&ctx.data.pendingEmail===ctx.data.email;
 if(returning)save({session:true,pendingEmail:''});
 else save({account:true,session:true,email:ctx.data.pendingEmail,pendingEmail:'',consentVersion:'prototype',consentAt:new Date().toISOString(),name:'',birth:'',phone:'',verifiedPhone:false,profileSkipped:false,registered:false,cancelled:false,completed:false,attended:false,notes:[],color:'',messages:[],readAlerts:[]});
 location.hash=to(ctx.route,returning?'events':'profile');
}
