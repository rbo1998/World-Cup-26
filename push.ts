import { supabase } from './supabase';
import { isStandalonePwa } from './rules';
function urlBase64ToUint8Array(base64String:string){ const padding='='.repeat((4-base64String.length%4)%4); const base64=(base64String+padding).replace(/-/g,'+').replace(/_/g,'/'); const raw=atob(base64); return Uint8Array.from([...raw].map(c=>c.charCodeAt(0))); }
export async function registerPush(userId:string){
  if(!isStandalonePwa()) throw new Error('Notifications disponibles seulement après ajout à l’écran d’accueil.');
  if(!('serviceWorker' in navigator) || !('PushManager' in window)) throw new Error('Notifications Web Push non supportées.');
  const permission = await Notification.requestPermission();
  if(permission !== 'granted') throw new Error('Permission notifications refusée.');
  const reg = await navigator.serviceWorker.register('/sw.js');
  const sub = await reg.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey:urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '') });
  await supabase.from('push_subscriptions').upsert({ user_id:userId, subscription:sub.toJSON(), enabled:true }, { onConflict:'user_id' });
}
