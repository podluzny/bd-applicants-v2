import {to} from './router.js';
export const e = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const title = (id,name,desc='') => '<h1 data-ui="'+id+'.page.title">'+e(name)+'</h1>'+(desc?'<p class="muted" data-ui="'+id+'.page.description">'+e(desc)+'</p>':'');
export function button(id,text,opt={}) {
  return '<button data-ui="'+id+'" class="'+(opt.primary?'primary':'')+'" type="'+(opt.type||'button')+'"'+(opt.action?' data-action="'+opt.action+'"':'')+(opt.disabled?' disabled aria-disabled="true"':'')+'>'+e(text)+'</button>';
}
export function anchor(id,text,url,primary=false) {
  return '<a data-ui="'+id+'" class="'+(primary?'button primary':'')+'" href="'+e(url)+'">'+e(text)+'</a>';
}
export function field(id,label,name,opt={}) {
  const type=opt.type||'text';
  return '<label class="field" data-ui="'+id+'.label"><span>'+e(label)+'</span><input data-ui="'+id+'" name="'+name+'" type="'+type+'" value="'+e(opt.value)+'"'+(opt.autocomplete?' autocomplete="'+opt.autocomplete+'"':'')+(opt.inputmode?' inputmode="'+opt.inputmode+'"':'')+' aria-describedby="'+id+'-error"><small class="field-error" id="'+id+'-error" data-ui="'+id+'.error" hidden></small></label>';
}
export function notice(id,text,kind='') {
  return '<p class="notice '+kind+'" data-ui="'+id+'" role="'+(kind==='error'?'alert':'status')+'">'+e(text)+'</p>';
}
export const card = (id,html,css='') => '<section class="card '+css+'" data-ui="'+id+'">'+html+'</section>';
export function fail(form,name,message) {
  const input=form.elements.namedItem(name);
  if(!input) return;
  input.setAttribute('aria-invalid','true');
  const err=document.getElementById(input.getAttribute('aria-describedby'));
  if(err){err.textContent=message;err.hidden=false;}
  input.focus();
}
export function clean(form) {
  form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
  form.querySelectorAll('.field-error').forEach(x=>{x.hidden=true;x.textContent=''});
}
export function stateScreen(ctx, name, empty) {
  const s=ctx.route.screen;
  switch(ctx.state){
    case 'empty': return title(s,name)+card(s+'.state.empty',e(empty),'empty');
    case 'loading': return title(s,name)+card(s+'.state.loading','<progress aria-label="Загрузка"></progress><p>Загрузка</p>');
    case 'error': return title(s,name)+notice(s+'.state.error','Не удалось загрузить данные. Попробуйте ещё раз.','error')+button(s+'.state.retry','Повторить',{action:'retry',primary:true});
    case 'forbidden': return title(s,name)+notice(s+'.state.forbidden','У вас нет доступа к этому разделу.','error')+(ctx.route.role==='user'?anchor(s+'.state.login','Войти',to(ctx.route,'auth'),true):'');
    default:return null;
  }
}
