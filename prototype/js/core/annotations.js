import {e,button} from './ui.js';
export function targetFor(root,ui,record=''){
 const candidates=[...root.querySelectorAll('[data-ui]')].filter(el=>el.dataset.ui===ui);
 return record?candidates.find(el=>el.closest('[data-record]')?.dataset.record===record):candidates[0];
}
export function questionItems(annotations,screen){
 return annotations.filter(x=>x.screen===screen&&x.status!=='Покрыто');
}
export function notePanel(item){
 return '<h3>'+e(item.summary)+'</h3><p><strong>'+e(item.requirement||'Вопрос')+'</strong> · '+e(item.status)+'</p><p>'+e(item.rule)+'</p><p class="muted">Источник: '+e(item.source)+'</p><code>'+e(item.ui)+'</code>';
}
export function annotationPanel(items,screen,selected,tab='notes'){
 const list=tab==='questions'?questionItems(items,screen):items.filter(x=>x.screen===screen&&x.requirement);
 return '<div class="actions">'+button('panel.notes.requirements','Требования',{action:'tab-notes'})+button('panel.notes.questions','Вопросы',{action:'tab-questions'})+'</div>'+
 (selected&&tab!=='questions'?notePanel(selected):list.length?'<ul class="list">'+list.map(x=>'<li>'+notePanel(x)+'</li>').join('')+'</ul>':'<p>Записей для этого экрана пока нет.</p>');
}
export function marker(layer,target,label,kind,offset,fn){
 const b=document.createElement('button');const rect=target.getBoundingClientRect();
 b.className='mark '+kind;b.textContent=label;b.type='button';
 b.dataset.ui=kind==='fb'?'panel.markers.feedback':'panel.markers.requirement';
 b.style.left=Math.max(0,Math.min(innerWidth-80,rect.right-18-offset))+'px';
 b.style.top=Math.max(0,rect.top+scrollY-10)+'px';
 b.setAttribute('aria-label',(kind==='fb'?'Комментарий ':'Требование ')+label);
 b.addEventListener('click',fn);layer.append(b);
}
