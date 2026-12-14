const SU='https://wxfychehczvlsepgghnv.supabase.co';
const SK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4ZnljaGVoY3p2bHNlcGdnaG52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA4ODQxNDQsImV4cCI6MjEwNjQ2MDE0NH0.3qKTURaURP9CZLDt6yyiheIRn5tGKL16w3E59lwk_c8';
module.exports=async(req,res)=>{
  const t=String((req.query&&req.query.t)||'').slice(0,40);
  const ua=String(req.headers['user-agent']||'');
  const log=req.method==='GET'&&!/bot|crawl|spider|preview|scan|proofpoint|mimecast|barracuda|safelinks|curl|python|headless|monitor/i.test(ua);
  let url='/';
  try{
    const r=await fetch(SU+'/rest/v1/rpc/gk_click',{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify({t,log})});
    const u=await r.json();
    if(typeof u==='string'&&/^https?:\/\//i.test(u))url=u;
  }catch(e){}
  res.statusCode=302;res.setHeader('Location',url);res.setHeader('Cache-Control','no-store');res.end();
};
