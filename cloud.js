// Inkwell cloud transport. Only the public browser key is used.
const base='https://gqazhvqrlttoweesgnqk.supabase.co';
const key='sb_publishable_F6LhVTpeFq1PtayenbR_Rg_RZBkRsJp';
const redirect='https://kennyisthatu.github.io/Inkwell/';
let session=null;
export function getSession(){return session}
function store(s){session=s; if(s)localStorage.setItem('inkwell-auth',JSON.stringify(s));else localStorage.removeItem('inkwell-auth');return s}
async function api(path,method='GET',body,token,prefer){const headers={apikey:key,'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;if(prefer)headers.Prefer=prefer;const r=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});const t=await r.text();let v;try{v=JSON.parse(t)}catch{v=t}if(!r.ok)throw Object.assign(new Error(v?.msg||v?.message||v?.error_description||'请求失败 '+r.status),{status:r.status});return v}
function accept(s){return store({...s,expires_at:Math.floor(Date.now()/1000)+(s.expires_in||3600)})}
export async function login(email,password){return accept(await api('/auth/v1/token?grant_type=password','POST',{email,password}))}
export async function signup(email,password){const s=await api('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect),'POST',{email,password});return s.access_token?accept(s):null}
let refreshing;
async function token(){if(!session)throw Error('请先登录');if(session.expires_at>Date.now()/1000+60)return session.access_token;if(!refreshing)refreshing=api('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token}).then(accept).finally(()=>refreshing=null);return (await refreshing).access_token}
export async function restore(){try{const h=new URLSearchParams(location.hash.slice(1));if(h.get('access_token')&&h.get('refresh_token')){const user=await api('/auth/v1/user','GET',undefined,h.get('access_token'));accept({access_token:h.get('access_token'),refresh_token:h.get('refresh_token'),expires_in:Number(h.get('expires_in'))||3600,user});history.replaceState(null,'',location.pathname+location.search)}else session=JSON.parse(localStorage.getItem('inkwell-auth')||'null');if(session)await token();return session}catch(e){if(e.status===400||e.status===401)store(null);throw e}}
export async function logout(){if(session)await api('/auth/v1/logout?scope=local','POST',undefined,await token());store(null)}
export async function read(){const t=await token();const rows=await api('/rest/v1/inkwell_workspaces?select=data,revision&user_id=eq.'+encodeURIComponent(session.user.id),'GET',undefined,t);return rows[0]||null}
export async function write(data,revision){const t=await token(),id=session.user.id;const rows=revision===null?await api('/rest/v1/inkwell_workspaces','POST',{user_id:id,data},t,'return=representation'):await api('/rest/v1/inkwell_workspaces?user_id=eq.'+encodeURIComponent(id)+'&revision=eq.'+revision,'PATCH',{data},t,'return=representation');if(!rows?.length)throw Object.assign(Error('云端版本已变化'),{status:409});return rows[0]}
