import{createClient}from'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const client=createClient('https://ndqedcljxkxzizwrzfbs.supabase.co','sb_publishable_9iNQShBrLbgTBSU4E4VidQ_DWUBkI5u');
try{
 let visitor=localStorage.getItem('mawja-visitor-id');
 if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('mawja-visitor-id',visitor)}
 await client.from('visitor_events').insert({visitor_key:visitor,page_path:location.pathname.slice(0,240)});
}catch(e){/* Analytics must never interrupt browsing. */}
