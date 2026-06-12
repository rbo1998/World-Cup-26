export interface Env { SUPABASE_URL:string; SUPABASE_SERVICE_ROLE_KEY:string; SPORTS_API_KEY:string; VAPID_PUBLIC_KEY:string; VAPID_PRIVATE_KEY:string; VAPID_SUBJECT:string; }
async function supabase(env:Env, path:string, init:RequestInit={}){ return fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, { ...init, headers:{ apikey:env.SUPABASE_SERVICE_ROLE_KEY, Authorization:`Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type':'application/json', Prefer:'resolution=merge-duplicates', ...(init.headers||{}) } }); }
async function syncMatches(env:Env){
  // TODO: Remplacer ce mock par ton fournisseur API Football/Sportmonks.
  const rows=[{id:'demo-1',stage:'Groupe A',home_team:'Équipe A',away_team:'Équipe B',status:'scheduled'}];
  await supabase(env,'matches', {method:'POST', body:JSON.stringify(rows)});
  return new Response(JSON.stringify({ok:true, synced:rows.length}), {headers:{'Content-Type':'application/json'}});
}
async function sendPushToAll(env:Env, title:string, body:string){
  const r=await supabase(env,'push_subscriptions?enabled=eq.true&select=*');
  const subs:any[]=await r.json();
  // Placeholder: ajoute ici la signature Web Push VAPID complète ou utilise une lib compatible Worker.
  return {sent:subs.length,title,body};
}
export default {
  async fetch(request:Request, env:Env){
    const url=new URL(request.url);
    if(url.pathname==='/sync-matches' && request.method==='POST') return syncMatches(env);
    if(url.pathname==='/sync-live-events' && request.method==='POST') return new Response(JSON.stringify({ok:true, note:'Brancher API live ici'}));
    if(url.pathname==='/send-test-notification' && request.method==='POST'){ const res=await sendPushToAll(env,'WorldCup 26','Notification test'); return new Response(JSON.stringify(res)); }
    return new Response('WorldCup26 Worker');
  },
  async scheduled(_event:any, env:Env){ await syncMatches(env); }
};
