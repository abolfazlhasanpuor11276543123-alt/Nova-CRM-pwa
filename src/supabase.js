import { createClient } from '@supabase/supabase-js';
export const SUPABASE_URL='https://jxzgkitbnlehjggujpsx.supabase.co';
export const SUPABASE_ANON_KEY='sb_publishable_vklZ48LZOd32LsLTVK4hLQ_wakZTSum';
export const supabase=createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
export async function usernameLogin(username,password){
 const r=await fetch(`${SUPABASE_URL}/functions/v1/username-login`,{method:'POST',headers:{'Content-Type':'application/json','apikey':SUPABASE_ANON_KEY},body:JSON.stringify({username:username.trim(),password})});
 const j=await r.json();if(!r.ok)throw new Error(j.message||j.error_description||j.error||'ورود ناموفق بود');
 const {error}=await supabase.auth.setSession({access_token:j.access_token,refresh_token:j.refresh_token});if(error)throw error;return j;
}
export async function loadProfile(){const {data:{user},error}=await supabase.auth.getUser();if(error)throw error;if(!user) return null;const {data,error:e}=await supabase.from('profiles').select('*').eq('id',user.id).maybeSingle();if(e)throw e;if(!data)throw new Error('پروفایل این حساب در Nova CRM پیدا نشد');return {...data,email:user.email};}
export const hasPermission=(profile,key)=>profile?.nova_crm_role==='manager'||profile?.nova_crm_permissions?.[key]===true||(key==='view_paid_amount'&&profile?.nova_crm_permissions?.finance===true);
export const callFunction=async(name,body)=>{const {data,error}=await supabase.functions.invoke(name,{body});if(error)throw error;if(data?.ok===false)throw new Error(data.error||'درخواست ناموفق بود');return data};
export const callRpc=async(name,args)=>{const {data,error}=await supabase.rpc(name,args);if(error)throw error;return data};
