export function profiles(ctx){
 const fixture=ctx.route.params.get('fixture');
 if(fixture==='zero')return [];
 const base=ctx.content.profiles.map(p=>p.id==='p-001'?{...p,name:ctx.data.name,email:ctx.data.email,phone:ctx.data.phone,birth:ctx.data.birth}:p);
 if(fixture==='one')return base.slice(0,1);
 if(fixture!=='many')return base;
 return [...base,...Array.from({length:1004},(_,i)=>({id:'m-'+(i+1),name:['Анна Сергеевна Волкова','Анна Семёновна Волкова','Александр Игоревич Новиков'][i%3],email:'profile'+(i+1)+'@example.org',phone:''}))];
}
export const colors={none:'Без выделения',red:'Красный',yellow:'Жёлтый',green:'Зелёный'};
export const profileColor=(ctx,id)=>id==='p-001'?ctx.data.color:ctx.data.staffColors[id]||'';
export function colorPatch(ctx,id,value){
 if(!Object.hasOwn(colors,value))return null;
 const color=value==='none'?'':value;
 return id==='p-001'?{color}:{staffColors:{...ctx.data.staffColors,[id]:color}};
}
export const personName=p=>p.name||p.email||'Профиль без ФИО';
