const key = 'bd-prototype-v1';
export function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
export function write(key, value) { localStorage.setItem(key,JSON.stringify(value)); }
export const initial = () => ({account:false,session:false,email:'',name:'',birth:'',phone:'',verifiedPhone:false,profileSkipped:false,registered:false,cancelled:false,completed:false,attended:false,notes:[],color:'',staffNotes:{},staffColors:{},messages:[],readAlerts:[]});
export function data(){return {...initial(),...read(key,{})}}
export function save(patch){write(key,{...data(),...patch})}
export function reset(){localStorage.removeItem(key)}
