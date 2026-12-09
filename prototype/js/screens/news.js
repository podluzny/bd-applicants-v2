import {to} from '@core/router.js';
import {title,card,anchor,stateScreen,e,notice} from '@core/ui.js';
export function render(ctx){
 const forced=stateScreen(ctx,'Новости','Новостей пока нет.');
 if(forced)return forced;
 const item=ctx.content.news.find(x=>x.id===ctx.route.id);
 if(ctx.route.id&&!item)return title('news','Новости')+notice('news.article.missing','Публикация недоступна.','error');
 return title('news','Новости')+(item?card('news.article.card','<h2 data-ui="news.article.title">'+e(item.title)+'</h2><p class="muted" data-ui="news.article.date">'+e(item.date)+'</p><p data-ui="news.article.text">'+e(item.text)+'</p><div class="actions">'+anchor('news.article.events','К мероприятиям',to(ctx.route,'events'))+anchor('news.article.back','К новостям',to(ctx.route,'news'))+'</div>'):
 card('news.list.card','<ul class="list" data-ui="news.list.items">'+ctx.content.news.map(x=>'<li data-ui="news.list.row">'+anchor('news.list.open',x.title,to(ctx.route,'news',x.id))+'<p class="muted">'+e(x.date)+'</p></li>').join('')+'</ul>'));
}
