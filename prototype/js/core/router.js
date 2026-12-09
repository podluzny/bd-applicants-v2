export const roles = ['user','staff','admin'];
export function parse(hash = location.hash) {
  const [path, query] = hash.replace(/^#\/?/, '').split('?');
  const [role, screen, id] = path.split('/');
  const params = new URLSearchParams(query);
  if (role === 'styleguide') return {role:'user',screen:'styleguide',params};
  return {role:roles.includes(role)?role:'user',screen:screen || 'auth',id,params};
}
export function link({role,screen,id,params = new URLSearchParams()}, changes = {}) {
  const next = new URLSearchParams(params);
  for (const [k,v] of Object.entries(changes)) v ? next.set(k,v) : next.delete(k);
  const path = screen === 'styleguide' ? 'styleguide' : [role,screen,id].filter(Boolean).map(encodeURIComponent).join('/');
  return '#/' + path + (next.size ? '?' + next : '');
}
export function go(route, changes, replace = false) {
  const hash = link(route, changes);
  if (replace) { history.replaceState(null,'',hash); dispatchEvent(new Event('hashchange')); }
  else location.hash = hash;
}
export function to(route,screen,id,extra = {}) {
  return link({...route,screen,id}, {state:null,tab:null,step:null,fixture:null,record:null,message:null,note:null,review:route.params.has('review')?'on':null,...extra});
}
