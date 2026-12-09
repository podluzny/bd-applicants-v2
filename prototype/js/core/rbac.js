import {save} from './store.js';
export function model(ctx){
 const {rbac,data}=ctx;
 return {permissions:rbac.permissions,roles:data.rbacRoles??rbac.roles, accounts:data.rbacAccounts??rbac.accounts,audit:data.rbacAudit??[]};
}
export function effective(roles,ids){
 return new Set(roles.filter(r=>ids.includes(r.id)).flatMap(r=>r.rights));
}
export function commit(ctx,patch,operation,target,before,after){
 save({...patch,rbacAudit:[...model(ctx).audit,{operation,target,before,after,author:'Администратор',date:new Date().toISOString()}]});
}
