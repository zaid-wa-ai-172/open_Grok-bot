"use strict";
/* Maus Bot v7: more providers, model picker, effort, skills, video studio. Loaded after the main script. */
(function(){
const V7="7.0";
/* ---------- provider registry ---------- */
const CHAT=[
 // id,name,base,keyUrl,ph,eff,group
 ["gemini","Gemini",null,"https://aistudio.google.com/apikey","AIza...",1,"Free tier"],
 ["groq","Groq","https://api.groq.com/openai/v1","https://console.groq.com/keys","gsk_...",1,"Free tier"],
 ["openrouter","OpenRouter","https://openrouter.ai/api/v1","https://openrouter.ai/keys","sk-or-...",1,"Free tier"],
 ["nvidia","NVIDIA NIM","https://integrate.api.nvidia.com/v1","https://build.nvidia.com/settings/api-keys","nvapi-...",0,"Free tier"],
 ["cloudflare","Cloudflare Workers AI","https://api.cloudflare.com/client/v4/accounts/{acct}/ai/v1","https://dash.cloudflare.com/profile/api-tokens","API token",0,"Free tier"],
 ["cerebras","Cerebras","https://api.cerebras.ai/v1","https://cloud.cerebras.ai/","csk-...",1,"Free tier"],
 ["cohere","Cohere","https://api.cohere.ai/compatibility/v1","https://dashboard.cohere.com/api-keys","API key",0,"Free tier"],
 ["sambanova","SambaNova","https://api.sambanova.ai/v1","https://cloud.sambanova.ai/apis","API key",0,"Free tier"],
 ["huggingface","Hugging Face","https://router.huggingface.co/v1","https://huggingface.co/settings/tokens","hf_...",0,"Free tier"],
 ["ollama","Ollama (your own server)","{url}/v1","https://ollama.com/","(optional)",0,"Free tier"],
 ["mistral","Mistral","https://api.mistral.ai/v1","https://console.mistral.ai/api-keys","API key",0,"Free tier"],
 ["vercel","Vercel AI Gateway","https://ai-gateway.vercel.sh/v1","https://vercel.com/dashboard","vck_...",0,"Free tier"],
 ["openai","OpenAI","https://api.openai.com/v1","https://platform.openai.com/api-keys","sk-...",1,"Paid"],
 ["anthropic","Anthropic Claude","https://api.anthropic.com/v1","https://console.anthropic.com/settings/keys","sk-ant-...",0,"Paid"],
 ["xai","xAI Grok","https://api.x.ai/v1","https://console.x.ai/","xai-...",1,"Paid"],
 ["deepseek","DeepSeek","https://api.deepseek.com/v1","https://platform.deepseek.com/api_keys","sk-...",0,"Paid"],
 ["together","Together AI","https://api.together.xyz/v1","https://api.together.ai/settings/api-keys","API key",1,"Paid"],
 ["fireworks","Fireworks AI","https://api.fireworks.ai/inference/v1","https://fireworks.ai/account/api-keys","fw_...",1,"Paid"],
 ["deepinfra","DeepInfra","https://api.deepinfra.com/v1/openai","https://deepinfra.com/dash/api_keys","API key",1,"Paid"],
 ["ai21","AI21 Labs","https://api.ai21.com/studio/v1","https://studio.ai21.com/account/api-key","API key",0,"Paid"],
 ["moonshot","Moonshot Kimi","https://api.moonshot.ai/v1","https://platform.moonshot.ai/console/api-keys","sk-...",0,"Paid"],
 ["zai","Z.ai GLM","https://api.z.ai/api/paas/v4","https://z.ai/manage-apikey/apikey-list","API key",0,"Paid"],
 ["minimax","MiniMax","https://api.minimax.io/v1","https://platform.minimax.io/","API key",0,"Paid"],
 ["qwen","Alibaba Qwen","https://dashscope-intl.aliyuncs.com/compatible-mode/v1","https://modelstudio.console.alibabacloud.com/","sk-...",0,"Paid"],
 ["baseten","Baseten","https://inference.baseten.co/v1","https://app.baseten.co/settings/api_keys","API key",0,"Paid"],
 ["novita","Novita AI","https://api.novita.ai/openai","https://novita.ai/settings/key-management","API key",0,"Paid"],
 ["siliconflow","SiliconFlow","https://api.siliconflow.com/v1","https://cloud.siliconflow.com/account/ak","sk-...",0,"Paid"]
];
const LATER=["Amazon Bedrock","Azure AI Foundry","Google Vertex AI","Databricks Model Serving","IBM watsonx"];
/* key-only services by category: id,name,url,ph */
const OTHER=[
 ["Image generation",[["openai_img","OpenAI Images (uses your OpenAI key)"],["imagen","Google Imagen (uses your Gemini key)"],["flux","FLUX (Black Forest Labs)","https://dashboard.bfl.ai/","API key"],["stability","Stability AI","https://platform.stability.ai/account/keys","sk-..."],["ideogram","Ideogram","https://ideogram.ai/manage-api","API key"],["recraft","Recraft","https://www.recraft.ai/profile/api","API key"],["leonardo","Leonardo AI","https://app.leonardo.ai/api-access","API key"],["fal","fal.ai (images and video)","https://fal.ai/dashboard/keys","key id:secret"],["runware","Runware","https://my.runware.ai/keys","API key"],["segmind","Segmind","https://cloud.segmind.com/console/api-keys","SG_..."]]],
 ["Video generation",[["veo","Google Veo (uses your Gemini key)"],["runway","Runway","https://dev.runwayml.com/","key_..."],["kling","Kling","https://app.klingai.com/global/dev","access key"],["luma","Luma","https://lumalabs.ai/api/keys","luma-..."],["minimaxvideo","MiniMax Video (uses your MiniMax key)"],["pika","Pika","https://pika.art/","API key"],["pixverse","PixVerse","https://platform.pixverse.ai/","API key"],["vidu","Vidu","https://platform.vidu.com/","API key"],["replicate","Replicate (video and more)","https://replicate.com/account/api-tokens","r8_..."],["ltx","LTX Video","https://console.ltx.video/","API key"],["heygen","HeyGen","https://app.heygen.com/settings?nav=API","API key"]]],
 ["Text to speech",[["elevenlabs","ElevenLabs","https://elevenlabs.io/app/settings/api-keys","sk_..."],["openai_tts","OpenAI TTS (uses your OpenAI key)"],["gcloud_tts","Google Cloud TTS","https://console.cloud.google.com/apis/credentials","AIza..."],["azure_speech","Azure Speech","https://portal.azure.com/","key"],["cartesia","Cartesia","https://play.cartesia.ai/keys","sk_car_..."],["playht","PlayHT","https://play.ht/studio/api-access","key"],["murf","Murf AI","https://murf.ai/api/dashboard","key"],["resemble","Resemble AI","https://app.resemble.ai/account/api","key"],["polly","Amazon Polly","https://console.aws.amazon.com/iam/","access key"],["fish","Fish Audio","https://fish.audio/go-api/api-keys","key"],["deepgram_tts","Deepgram TTS (uses your Deepgram key)"]]],
 ["Speech to text",[["whisper","OpenAI Whisper (uses your OpenAI key)"],["deepgram","Deepgram","https://console.deepgram.com/","key"],["assemblyai","AssemblyAI","https://www.assemblyai.com/dashboard/api-keys","key"],["gspeech","Google Speech","https://console.cloud.google.com/apis/credentials","AIza..."],["scribe","ElevenLabs Scribe (uses your ElevenLabs key)"],["speechmatics","Speechmatics","https://portal.speechmatics.com/","key"],["azure_stt","Azure Speech-to-Text","https://portal.azure.com/","key"]]],
 ["Music generation",[["elmusic","ElevenLabs Music (uses your ElevenLabs key)"],["mubert","Mubert","https://landing.mubert.com/","key"],["beatoven","Beatoven AI","https://www.beatoven.ai/api","key"],["stabaudio","Stability AI Audio (uses your Stability key)"],["loudly","Loudly","https://www.loudly.com/","key"]]],
 ["Search and web",[["tavily","Tavily","https://app.tavily.com/home","tvly-..."],["exa","Exa","https://dashboard.exa.ai/api-keys","key"],["brave","Brave Search","https://api-dashboard.search.brave.com/","BSA..."],["serpapi","SerpAPI","https://serpapi.com/manage-api-key","key"],["firecrawl","Firecrawl","https://www.firecrawl.dev/app/api-keys","fc-..."],["jina","Jina AI","https://jina.ai/api-dashboard/","jina_..."],["perplexity","Perplexity","https://www.perplexity.ai/settings/api","pplx-..."]]],
 ["OCR and documents",[["gdocai","Google Document AI","https://console.cloud.google.com/","key"],["mistralocr","Mistral OCR (uses your Mistral key)"],["azuredoc","Azure Document Intelligence","https://portal.azure.com/","key"],["textract","Amazon Textract","https://console.aws.amazon.com/iam/","access key"],["mindee","Mindee","https://platform.mindee.com/","key"],["veryfi","Veryfi","https://hub.veryfi.com/","key"],["nanonets","Nanonets","https://app.nanonets.com/","key"]]],
 ["Translation",[["gtranslate","Google Translate","https://console.cloud.google.com/apis/credentials","AIza..."],["deepl","DeepL","https://www.deepl.com/your-account/keys","key:fx"],["mstranslate","Microsoft Translator","https://portal.azure.com/","key"],["awstranslate","Amazon Translate","https://console.aws.amazon.com/iam/","access key"]]],
 ["Vector databases and storage",[["pinecone","Pinecone","https://app.pinecone.io/","pcsk_..."],["supabase","Supabase","https://supabase.com/dashboard/account/tokens","key"],["qdrant","Qdrant","https://cloud.qdrant.io/","key"],["weaviate","Weaviate","https://console.weaviate.cloud/","key"],["chroma","Chroma","https://www.trychroma.com/","key"],["milvus","Milvus / Zilliz","https://cloud.zilliz.com/","key"],["mongodb","MongoDB Atlas","https://cloud.mongodb.com/","key"]]],
 ["Automation endpoints",[["n8n","n8n webhook URL","https://n8n.io/","https://..."],["dify","Dify","https://cloud.dify.ai/","app-..."],["flowise","Flowise","https://flowiseai.com/","key"]]]
];
CHAT.forEach(([id,name,base,keyUrl,ph,eff,group])=>{
  if(id==="groq"||id==="gemini"){Object.assign(PROVIDERS[id],{eff:!!eff,group,ph});return}
  PROVIDERS[id]={name,base,keyUrl,ph,eff:!!eff,group,models:[],fast:"",generic:true};
});
PROVIDERS.gemini.eff=true;PROVIDERS.groq.eff=true;PROVIDERS.groq.base="https://api.groq.com/openai/v1";
S.keys=S.keys||{};S.v7=S.v7||{};S.v7.base=S.v7.base||{};S.v7.mc=S.v7.mc||{};
const chatIds=()=>Object.keys(PROVIDERS);
const hasKey=id=>{const k=(S.keys[id]||"").trim();return id==="ollama"?!!(S.v7.base.ollama||k):!!k};
/* resolve chat URL for OpenAI-compatible providers */
function chatBase(id){
  const P=PROVIDERS[id];let b=(S.v7.base[id]||P.base||"").trim();
  if(id==="cloudflare"&&!S.v7.base[id]){const a=(S.keys.cloudflare_acct||"").trim();if(!a)throw new Error("Add your Cloudflare Account ID under API");b=b.replace("{acct}",encodeURIComponent(a))}
  if(id==="ollama"){const u=(S.v7.base.ollama||"").trim();if(!u)throw new Error("Add your Ollama server address under API");b=u.replace(/\/+$/,"").replace(/\/v1$/,"")+"/v1"}
  return b.replace(/\/+$/,"");
}
window.v7ChatUrl=id=>chatBase(id)+"/chat/completions";
/* ---------- effort ---------- */
const EFFORTS=[["","Auto"],["low","Low"],["medium","Medium"],["high","High"]];
window.v7Effort=function(b){return PROVIDERS[b.provider]&&PROVIDERS[b.provider].eff?(b.effort||""):""};
window.v7GeminiThinking=function(model,eff){
  if(!eff)return null;
  if(/gemini-3/.test(model))return{thinkingLevel:eff};
  const bud={low:1024,medium:8192,high:24576}[eff];return bud?{thinkingBudget:bud}:null;
};
window.v7EffortBody=function(b,body){
  const e=v7Effort(b);if(!e)return;
  if(b.provider==="openrouter")body.reasoning={effort:e};else body.reasoning_effort=e;
};
/* ---------- model lists ---------- */
async function fetchModels(id,force){
  const c=S.v7.mc[id];if(!force&&c&&Date.now()-c.ts<6*3600e3&&c.list.length)return c.list;
  const key=(S.keys[id]||"").trim();let list=[];
  if(id==="gemini"){
    if(!key)throw new Error("Add your Gemini key first");
    const j=await getJson("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key="+encodeURIComponent(key));
    list=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes("generateContent")).map(m=>({id:m.name.replace(/^models\//,""),label:m.displayName||"",ctx:m.inputTokenLimit||0}));
  }else if(id==="anthropic"){
    if(!key)throw new Error("Add your Anthropic key first");
    const j=await getJson("https://api.anthropic.com/v1/models?limit=100",{headers:{"x-api-key":key,"anthropic-version":"2023-06-01"}});
    list=(j.data||[]).map(m=>({id:m.id,label:m.display_name||""}));
  }else{
    const base=chatBase(id);const h={};if(key)h.Authorization="Bearer "+key;
    const j=await getJson(base+"/models",{headers:h});
    const arr=Array.isArray(j)?j:(j.data||j.models||j.result||[]);
    list=arr.map(m=>typeof m==="string"?{id:m}:{id:m.id||m.name||m.model,label:m.display_name||"",ctx:m.context_length||m.context_window||m.max_model_len||m.max_context_length||0,free:!!(m.pricing&&+m.pricing.prompt===0&&+m.pricing.completion===0)}).filter(m=>m.id);
    list.forEach(m=>{if(/:free$/.test(m.id))m.free=true});
  }
  list.sort((a,b)=>a.id.localeCompare(b.id));
  S.v7.mc[id]={ts:Date.now(),list};save();return list;
}
window.v7FetchModels=fetchModels;
const ctxFmt=n=>n>=1e6?Math.round(n/1e5)/10+"M":n>=1000?Math.round(n/1000)+"K":""+n;
function v7ModelField(b,F){
  const md=F("Model",`<select class="v7p"></select><input class="v7m" style="margin-top:8px" value="${esc(b.model||"")}" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="Model ID"><div class="mchips" id="a_ch" style="margin-top:8px"></div><div class="rowb" style="margin-top:8px"><button class="pill" id="v7load">Load models</button></div><div class="h" id="v7h"></div>`,"Pick a provider you added a key for, tap Load models, and choose from its live list. You can also type any model ID.");
  const sel=md.querySelector(".v7p"),mi=md.querySelector(".v7m"),ch=md.querySelector("#a_ch"),h=md.querySelector("#v7h");
  const ids=chatIds().sort((a,b)=>(hasKey(b)-hasKey(a)));
  sel.innerHTML=ids.map(id=>`<option value="${id}">${esc(PROVIDERS[id].name)}${hasKey(id)?"":" (no key)"}</option>`).join("");
  if(!PROVIDERS[b.provider])b.provider="groq";sel.value=b.provider;
  let q="";
  const draw=()=>{
    const c=S.v7.mc[b.provider];const seed=(PROVIDERS[b.provider].models||[]).map(m=>({id:m}));
    let list=(c&&c.list.length?c.list:seed);
    const f=mi.value.trim().toLowerCase();if(c&&c.list.length&&f&&f!==(b.model||"").toLowerCase())list=list.filter(m=>m.id.toLowerCase().includes(f)||(m.label||"").toLowerCase().includes(f));
    const shown=list.slice(0,60);
    ch.innerHTML=shown.map(m=>`<button class="chip${m.id===b.model?" on":""}" data-m="${esc(m.id)}">${esc(m.id)}${m.label?" \u00b7 "+esc(m.label):""}</button>`).join("")+(list.length>60?`<span class="h">+${list.length-60} more. Type to filter.</span>`:"");
    h.textContent=hasKey(b.provider)?(c&&c.list.length?c.list.length+" models from "+PROVIDERS[b.provider].name:"Tap Load models to see the live list"):"Add this provider's key under API first";
  };
  ch.onclick=e=>{const c=e.target.closest("[data-m]");if(c){mi.value=b.model=c.dataset.m;draw();b._eff&&b._eff()}};
  mi.oninput=e=>{b.model=e.target.value.trim();draw()};
  sel.onchange=()=>{b.provider=sel.value;b.model=(PROVIDERS[b.provider].models||[])[0]||"";mi.value=b.model;if(!PROVIDERS[b.provider].eff)b.effort="";draw();b._eff&&b._eff();if(hasKey(b.provider)&&!(S.v7.mc[b.provider]&&S.v7.mc[b.provider].list.length))load()};
  const load=async()=>{h.textContent="Loading...";try{const l=await fetchModels(b.provider,true);draw()}catch(e){h.textContent="Couldn't load the list: "+String(e.message).slice(0,160)+". You can still type a model ID."}};
  md.querySelector("#v7load").onclick=load;draw();
  /* effort */
  const ef=F("Effort",`<div class="mchips" id="v7e"></div>`,"How hard the model thinks. Only used by models that support it. Auto lets the provider decide.");
  const edraw=()=>{const on=PROVIDERS[b.provider].eff;ef.style.display=on?"":"none";ef.querySelector("#v7e").innerHTML=EFFORTS.map(([k,l])=>`<button class="chip${(b.effort||"")===k?" on":""}" data-e="${k}">${l}</button>`).join("")};
  ef.querySelector("#v7e").onclick=e=>{const c=e.target.closest("[data-e]");if(!c)return;b.effort=c.dataset.e;edraw()};
  b._eff=edraw;edraw();
  if(hasKey(b.provider)&&!(S.v7.mc[b.provider]&&S.v7.mc[b.provider].list.length))load();
}
window.v7ModelField=v7ModelField;

/* ---------- API page ---------- */
window.openApi=function(){page("API",(pb,el)=>{
  pb.appendChild(note("Add keys for the services you use. Keys stay on this phone and go only to that service. Chat providers can be picked per agent. The others are saved for plugins and the Video studio. Tap a provider to expand it."));
  const inp=document.createElement("div");inp.className="fld pf";inp.innerHTML=`<input id="v7q" placeholder="Search providers" autocapitalize="off" spellcheck="false" value="${esc(S._v7q||"")}">`;pb.appendChild(inp);
  const box=document.createElement("div");pb.appendChild(box);
  const card=(id,name,desc,url,ph,kind,extra)=>{
    const key=kind==="chat"?(S.keys[id]||""):(S.svc.keys[id]||"");
    const c=document.createElement("div");c.className="svc";
    c.innerHTML=`<div class="sh"><div class="sn"><div class="t">${esc(name)}</div><div class="s">${esc(desc)}</div></div><span class="status ${key?"ok":""}"><i></i>${key?"Key saved":"No key"}</span></div>
    <div class="kw"><input type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(ph||"")}" value="${esc(key)}"><button class="shw">Show</button></div>${extra||""}
    <div class="sf">${url?`<a href="${url}">Get a key</a>`:""}</div>`;
    const i=c.querySelector("input");
    i.oninput=()=>{const v=i.value.trim();if(kind==="chat")S.keys[id]=v;else S.svc.keys[id]=v;save();syncPro();renderHeader();const st=c.querySelector(".status");st.className="status "+(v?"ok":"");st.lastChild.textContent=v?"Key saved":"No key"};
    c.querySelector(".shw").onclick=e=>{const sh=i.type==="password";i.type=sh?"text":"password";e.target.textContent=sh?"Hide":"Show"};
    const bs=c.querySelector(".v7b");if(bs)bs.oninput=()=>{S.v7.base[id]=bs.value.trim();save()};
    const ac=c.querySelector(".v7a");if(ac)ac.oninput=()=>{S.keys.cloudflare_acct=ac.value.trim();save()};
    return c;
  };
  const draw=()=>{
    box.innerHTML="";const q=(S._v7q||"").toLowerCase();
    const hit=s=>!q||s.toLowerCase().includes(q);
    ["Free tier","Paid"].forEach(g=>{
      const ids=chatIds().filter(id=>PROVIDERS[id].group===g&&hit(PROVIDERS[id].name));if(!ids.length)return;
      box.insertAdjacentHTML("beforeend",`<div class="gl">Chat models \u00b7 ${g==="Free tier"?"free or free tier":"paid"}</div>`);
      ids.forEach(id=>{const P=PROVIDERS[id];
        let extra="";
        if(id==="cloudflare")extra=`<div class="kw" style="margin-top:6px"><input class="v7a" placeholder="Account ID" autocapitalize="off" value="${esc(S.keys.cloudflare_acct||"")}"></div>`;
        else if(id==="ollama")extra=`<div class="kw" style="margin-top:6px"><input class="v7b" placeholder="Server address, e.g. http://192.168.1.5:11434" autocapitalize="off" value="${esc(S.v7.base.ollama||"")}"></div>`;
        else if(P.generic)extra=`<div class="kw" style="margin-top:6px"><input class="v7b" placeholder="Base URL (optional, default ${esc(P.base)})" autocapitalize="off" value="${esc(S.v7.base[id]||"")}"></div>`;
        const used=S.bots.filter(b=>b.provider===id).map(b=>b.name).join(", ");
        box.appendChild(card(id,P.name,"Chat"+(used?" \u00b7 used by "+used:""),P.keyUrl,P.ph,"chat",extra));});
    });
    OTHER.forEach(([cat,items])=>{
      const its=items.filter(it=>hit(it[1])||hit(cat));if(!its.length)return;
      box.insertAdjacentHTML("beforeend",`<div class="gl">${esc(cat)}</div>`);
      its.forEach(it=>{const [id,name,url,ph]=it;
        if(!url){const d=document.createElement("div");d.className="svc";d.innerHTML=`<div class="sh"><div class="sn"><div class="t">${esc(name)}</div><div class="s">No separate key needed</div></div></div>`;box.appendChild(d);return}
        box.appendChild(card(id,name,"Key slot",url,ph,"svc"))});
    });
    if(!q){box.insertAdjacentHTML("beforeend",`<div class="gl">Coming later</div>`);const d=document.createElement("div");d.className="nt";d.textContent=LATER.join(", ")+" need cloud-account sign-in (not just a key). They are not in this version.";box.appendChild(d)}
    (S.svc.custom||[]).forEach(cs=>{});
  };
  inp.querySelector("input").oninput=e=>{S._v7q=e.target.value;draw()};draw();
  const add=document.createElement("button");add.className="btn addsvc";add.textContent="Add custom service";
  add.onclick=()=>openSheet(`<h2>Add service</h2><div id="sbody"><div class="fld"><label>Name</label><input id="cs_n" placeholder="e.g. OpenWeather" maxlength="40"></div><div class="fld"><label>Website or base URL (optional)</label><input id="cs_u" placeholder="https://" autocapitalize="off"></div><div class="fld"><label>API key</label><input id="cs_k" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></div><div class="btns"><button class="btn" id="cs_c">Cancel</button><button class="btn pri" id="cs_s">Add</button></div></div>`)||(()=>{$("#cs_c").onclick=closeSheet;$("#cs_s").onclick=()=>{const n=$("#cs_n").value.trim();if(!n){toast("Give it a name",true);return}S.svc.custom.push({id:uid(),name:n,url:$("#cs_u").value.trim(),key:$("#cs_k").value.trim(),on:true});save(true);closeSheet();el.refresh()}})();
  pb.appendChild(add);
  const cu=S.svc.custom||[];
  if(cu.length){pb.appendChild(grp("Your custom services",cu.map(cs=>row({t:esc(cs.name),s:cs.key?"Key saved":"No key",on:()=>{if(confirm("Remove "+cs.name+"?")){S.svc.custom=S.svc.custom.filter(x=>x!==cs);save(true);el.refresh()}}}))))}
})};
/* the old pages that listed only two providers */
window.openConnectors=function(){page("Connectors",pb=>{
  pb.appendChild(grp("Chat providers",chatIds().filter(hasKey).map(id=>{const P=PROVIDERS[id];const used=S.bots.filter(b=>b.provider===id).map(b=>b.name).join(", ");return row({i:"plug",t:P.name,s:"Connected"+(used?" \u00b7 used by "+used:""),on:openApi,r:CHEV})}).concat(chatIds().some(hasKey)?[]:[row({t:"No chat provider yet",s:"Add a key under API",on:openApi,r:CHEV})])));
  pb.appendChild(note("Connectors are the services your keys unlock. Add or change keys under API."))})};
window.keysCount=function(){return chatIds().filter(hasKey).length+Object.values(S.svc.keys||{}).filter(Boolean).length+(S.svc.custom||[]).filter(c=>c.key).length};

/* ---------- skills ---------- */
const SK="maus.skills";
let SKILLS=[];try{SKILLS=JSON.parse(localStorage.getItem(SK))||[]}catch(e){}
const saveSkills=()=>{try{localStorage.setItem(SK,JSON.stringify(SKILLS));return true}catch(e){toast("Not enough storage for that skill",true);return false}};
function parseFront(t){const m=/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(t.replace(/^\uFEFF/,""));const o={body:t};if(!m)return o;o.body=m[2];m[1].split("\n").forEach(l=>{const k=/^([A-Za-z_-]+):\s*(.*)$/.exec(l);if(k)o[k[1]]=k[2].replace(/^["']|["']$/g,"")});return o}
async function inflate(u8){const ds=new DecompressionStream("deflate-raw");const w=ds.writable.getWriter();w.write(u8);w.close();return new Uint8Array(await new Response(ds.readable).arrayBuffer())}
async function unzip(buf){
  const u=new Uint8Array(buf),dv=new DataView(buf);let e=-1;
  for(let i=u.length-22;i>=Math.max(0,u.length-70000);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
  if(e<0)throw new Error("Not a zip file");
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const out=[];
  for(let k=0;k<n;k++){
    if(dv.getUint32(p,true)!==0x02014b50)break;
    const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const name=new TextDecoder().decode(u.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;
    if(name.endsWith("/"))continue;
    const lh=off,lnl=dv.getUint16(lh+26,true),lxl=dv.getUint16(lh+28,true);const ds=lh+30+lnl+lxl;
    out.push({name,meth,csz,ds,u});
  }
  return out;
}
const TEXTEXT=/\.(md|txt|json|js|mjs|cjs|ts|py|html|css|csv|yaml|yml|toml|sh|xml|svg|ini|cfg)$/i;
async function addSkillFromFile(f){
  const name=f.name;
  if(/\.zip$|\.skill$/i.test(name)){
    const ents=await unzip(await f.arrayBuffer());
    const sm=ents.filter(x=>/(^|\/)SKILL\.md$/i.test(x.name)).sort((a,b)=>a.name.length-b.name.length)[0];
    if(!sm)throw new Error("No SKILL.md in that zip");
    const root=sm.name.replace(/SKILL\.md$/i,"");
    const files={};let total=0,skipped=0;
    for(const x of ents){
      if(!x.name.startsWith(root))continue;
      const rel=x.name.slice(root.length);if(!TEXTEXT.test(rel)){skipped++;continue}
      if(x.csz>2e6){skipped++;continue}
      let data=x.u.subarray(x.ds,x.ds+x.csz);if(x.meth===8)data=await inflate(data);else if(x.meth!==0){skipped++;continue}
      if(data.length>400000){skipped++;continue}
      const txt=new TextDecoder().decode(data);total+=txt.length;if(total>3e6){skipped++;continue}files[rel]=txt;
    }
    const fm=parseFront(files["SKILL.md"]||files["skill.md"]||"");
    const id=uid();SKILLS.push({id,name:fm.name||root.replace(/\/$/,"").split("/").pop()||name.replace(/\.\w+$/,""),desc:fm.description||"",on:true,files:Object.assign({},files,{"SKILL.md":fm.body}),skipped});
    return SKILLS[SKILLS.length-1];
  }
  if(/\.md$/i.test(name)||f.type==="text/markdown"){
    const t=await f.text();const fm=parseFront(t);SKILLS.push({id:uid(),name:fm.name||name.replace(/\.md$/i,""),desc:fm.description||"",on:true,files:{"SKILL.md":fm.body},skipped:0});return SKILLS[SKILLS.length-1];
  }
  throw new Error("Pick a skill .zip or SKILL.md");
}
window.openSkills=function(){page("Skills",(pb,el)=>{
  pb.appendChild(note("Skills are instruction packs like Claude's. Upload a skill .zip (with a SKILL.md) or a SKILL.md file. Agents see the skill list and read a skill when your request matches. Only text files are kept (instructions, scripts, templates). Pictures, audio and video inside the zip are skipped."));
  const up=row({i:"up",t:"Upload a skill",s:".zip or SKILL.md",on:()=>pickFile(".zip,.skill,.md,application/zip,text/markdown",async f=>{try{toast("Reading skill...");const s=await addSkillFromFile(f);if(saveSkills()){toast("Added "+s.name+(s.skipped?" ("+s.skipped+" non-text files skipped)":""));el.refresh()}else SKILLS.pop()}catch(e){toast(e.message||"Couldn't read that file",true)}})});
  pb.appendChild(grp("",[up]));
  if(!SKILLS.length)pb.appendChild(note("No skills yet."));
  SKILLS.forEach(s=>{
    const n=Object.keys(s.files).length;
    pb.appendChild(grp("",[row({i:"puzzle",t:esc(s.name),s:esc((s.desc||"No description").slice(0,110))+" \u00b7 "+n+" file"+(n>1?"s":""),r:tog(s.on),on:()=>{s.on=!s.on;saveSkills();el.refresh()}}),
      row({i:"trash",t:"Remove "+esc(s.name),on:()=>{if(!confirm("Remove this skill?"))return;SKILLS=SKILLS.filter(x=>x!==s);saveSkills();el.refresh()}})]));
  });
})};
const skillOn=()=>SKILLS.filter(s=>s.on);
const findSkill=n=>{n=String(n||"").toLowerCase();return SKILLS.find(s=>s.on&&s.name.toLowerCase()===n)||SKILLS.find(s=>s.on&&s.name.toLowerCase().includes(n))};
const _fullInstr=fullInstr;
window.fullInstr=fullInstr=function(b){
  let o=_fullInstr(b);const sk=skillOn();
  if(sk.length&&toolOn(b,"skills")){
    o+="\n\nSkills you can use. When the user's request matches one, call use_skill with its name first and follow it exactly. Use read_skill_file for extra files it mentions.\n"+sk.map(s=>"- "+s.name+": "+(s.desc||"").slice(0,300)).join("\n");
  }
  if(toolOn(b,"studio"))o+="\n\nVideo and project output: you cannot install software or run code on the phone. To produce a video project, create each file with write_project_file, then call export_project to hand the user a .zip. For simple typography or shape videos you can call render_scenes to render a video on the phone. generate_video uses the user's own video API key and costs their credits, so use it only when asked.";
  return o.trim();
};
/* ---------- zip writer ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function makeZip(files){ // files: {path:string|Uint8Array}
  const enc=new TextEncoder(),parts=[],cd=[];let off=0;
  const w16=(a,v)=>a.push(v&255,(v>>8)&255),w32=(a,v)=>a.push(v&255,(v>>8)&255,(v>>16)&255,(v>>>24)&255);
  for(const[path,data]of Object.entries(files)){
    const nb=enc.encode(path),d=typeof data==="string"?enc.encode(data):data,crc=crc32(d);
    const h=[];w32(h,0x04034b50);w16(h,20);w16(h,0x0800);w16(h,0);w16(h,0);w16(h,0x21);w32(h,crc);w32(h,d.length);w32(h,d.length);w16(h,nb.length);w16(h,0);
    parts.push(new Uint8Array(h),nb,d);
    const c=[];w32(c,0x02014b50);w16(c,20);w16(c,20);w16(c,0x0800);w16(c,0);w16(c,0);w16(c,0x21);w32(c,crc);w32(c,d.length);w32(c,d.length);w16(c,nb.length);w16(c,0);w16(c,0);w16(c,0);w16(c,0);w32(c,0);w32(c,off);
    cd.push(new Uint8Array(c),nb);off+=h.length+nb.length+d.length;
  }
  let cds=0;cd.forEach(x=>cds+=x.length);const e=[];w32(e,0x06054b50);w16(e,0);w16(e,0);w16(e,Object.keys(files).length);w16(e,Object.keys(files).length);w32(e,cds);w32(e,off);w16(e,0);
  return new Blob(parts.concat(cd,[new Uint8Array(e)]),{type:"application/zip"});
}
window.v7MakeZip=makeZip;
async function deliverBlob(blob,fname,mime){
  if(window.Native&&Native.writeChunk&&Native.shareFile){
    const buf=new Uint8Array(await blob.arrayBuffer());const CH=3*1024*512;let ok=true;
    for(let i=0;i<buf.length&&ok;i+=CH){let s="";const sl=buf.subarray(i,i+CH);for(let j=0;j<sl.length;j+=8192)s+=String.fromCharCode.apply(null,sl.subarray(j,j+8192));ok=Native.writeChunk(fname,btoa(s),i>0)}
    if(ok){try{Native.saveFile&&Native.saveFile(fname,mime)}catch(e){}Native.shareFile(fname,mime,"");return"Saved to Downloads and opened the share sheet: "+fname}
  }
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove()},3000);return"Downloaded "+fname;
}
window.v7Deliver=deliverBlob;
/* ---------- project files ---------- */
let PROJ={};try{PROJ=JSON.parse(localStorage.getItem("maus.proj"))||{}}catch(e){}
const saveProj=()=>{try{localStorage.setItem("maus.proj",JSON.stringify(PROJ))}catch(e){}};
const safePath=p=>String(p||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(x=>x&&x!==".."&&x!==".").join("/");
async function exportProject(name){
  const keys=Object.keys(PROJ);if(!keys.length)throw new Error("No project files yet");
  const nm=(name||"maus-project").replace(/[^A-Za-z0-9_-]+/g,"_");
  const files={};keys.forEach(k=>files[nm+"/"+k]=PROJ[k]);
  const r=await deliverBlob(makeZip(files),nm+".zip","application/zip");return r+" ("+keys.length+" files)";
}
/* files from a reply: "### FILE: path" or "File: path" before a code block, or path as first-line comment */
function extractFiles(text){
  const out={};const re=/(?:^|\n)(?:#{1,4}\s*)?(?:\*\*)?(?:FILE|File|file|Path|path)\s*:\s*`?([^\n`*]+?)`?(?:\*\*)?\s*\n+```[^\n]*\n([\s\S]*?)\n```/g;let m;
  while((m=re.exec(text)))out[safePath(m[1].trim())]=m[2];
  return out;
}
/* ---------- on-device scene renderer ---------- */
function rgba(c,a){return c}
const ease={pop:t=>{const s=1.70158;t=Math.min(1,t);return 1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)},out:t=>1-Math.pow(1-Math.min(1,t),3)};
function drawScene(ctx,W,H,sc,t){
  const bg=sc.bg||"#111";
  if(Array.isArray(bg)){const g=ctx.createLinearGradient(0,0,0,H);bg.forEach((c,i)=>g.addColorStop(i/Math.max(1,bg.length-1),c));ctx.fillStyle=g}else ctx.fillStyle=bg;
  ctx.fillRect(0,0,W,H);
  (sc.items||[]).forEach(it=>{
    const d=+it.delay||0,ad=+it.animDur||0.45;const k=Math.max(0,Math.min(1,(t-d)/ad));if(t<d)return;
    let alpha=1,dx=0,dy=0,sc2=1;const an=it.anim||"fade";
    if(an==="fade")alpha=ease.out(k);else if(an==="slide-up"){alpha=ease.out(k);dy=(1-ease.out(k))*H*0.06}else if(an==="slide-left"){alpha=ease.out(k);dx=(1-ease.out(k))*W*0.1}else if(an==="pop"){sc2=Math.max(0.01,ease.pop(k));alpha=Math.min(1,k*3)}
    const x=(it.x==null?0.5:+it.x)*W+dx,y=(it.y==null?0.5:+it.y)*H+dy;
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(sc2,sc2);
    ctx.fillStyle=it.color||"#fff";
    if(it.t==="text"){
      const size=(+it.size||0.07)*W;ctx.font=`${it.weight||"800"} ${size}px ${it.font||"system-ui, sans-serif"}`;ctx.textAlign=it.align||"center";ctx.textBaseline="middle";
      const maxW=(+it.maxW||0.86)*W;const words=String(it.text||"").split(/\s+/);const lines=[];let cur="";
      words.forEach(w=>{const tr=cur?cur+" "+w:w;if(ctx.measureText(tr).width>maxW&&cur){lines.push(cur);cur=w}else cur=tr});lines.push(cur);
      const lh=size*1.2,y0=-(lines.length-1)*lh/2;
      if(it.stroke){ctx.lineWidth=size*0.12;ctx.strokeStyle=it.stroke;ctx.lineJoin="round";lines.forEach((l,i)=>ctx.strokeText(l,0,y0+i*lh))}
      lines.forEach((l,i)=>ctx.fillText(l,0,y0+i*lh));
    }else if(it.t==="rect"){const w=(+it.w||0.3)*W,h=(+it.h||0.1)*H,r=(+it.radius||0)*W;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-w/2,-h/2,w,h,r);else ctx.rect(-w/2,-h/2,w,h);ctx.fill()}
    else if(it.t==="circle"){ctx.beginPath();ctx.arc(0,0,(+it.r||0.1)*W,0,7);ctx.fill()}
    ctx.restore();
  });
}
async function renderScenes(spec,opts){
  opts=opts||{};if(typeof spec==="string")spec=JSON.parse(spec);
  const W=+spec.width||540,H=+spec.height||960,fps=+spec.fps||30;const scenes=spec.scenes||[];if(!scenes.length)throw new Error("No scenes");
  if(!window.MediaRecorder)throw new Error("This phone's web view can't record video");
  const cv=document.createElement("canvas");cv.width=W;cv.height=H;const ctx=cv.getContext("2d");
  const total=scenes.reduce((a,s)=>a+(+s.dur||2),0);
  const stream=cv.captureStream(fps);let actx=null,src=null;
  if(opts.audio){
    actx=new (window.AudioContext||window.webkitAudioContext)();const ab=await actx.decodeAudioData(await opts.audio.arrayBuffer());
    const dst=actx.createMediaStreamDestination();src=actx.createBufferSource();src.buffer=ab;src.connect(dst);dst.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
  }
  const mimes=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm;codecs=vp8","video/webm","video/mp4"];
  const mime=mimes.find(m=>MediaRecorder.isTypeSupported(m))||"";
  const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:4e6}:{videoBitsPerSecond:4e6});const chunks=[];rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  const done=new Promise(r=>rec.onstop=r);
  drawScene(ctx,W,H,scenes[0],0);
  rec.start(500);if(src)src.start();
  const t0=performance.now();
  await new Promise(res=>{
    const tick=()=>{
      const el=(performance.now()-t0)/1000;if(opts.onProgress)opts.onProgress(Math.min(1,el/total));
      if(el>=total){res();return}
      let acc=0,i=0;for(;i<scenes.length-1;i++){const dd=+scenes[i].dur||2;if(el<acc+dd)break;acc+=dd}
      drawScene(ctx,W,H,scenes[i],el-acc);requestAnimationFrame(tick);
    };requestAnimationFrame(tick);
  });
  await new Promise(r=>setTimeout(r,200));rec.stop();await done;if(actx)actx.close();
  return{blob:new Blob(chunks,{type:(mime||"video/webm").split(";")[0]}),mime:(mime||"video/webm").split(";")[0],sec:total};
}
window.v7RenderScenes=renderScenes;
async function renderAndDeliver(spec,audio,onP){
  const r=await renderScenes(spec,{audio,onProgress:onP});const ext=/mp4/.test(r.mime)?"mp4":"webm";
  const msg=await deliverBlob(r.blob,"maus-video-"+Date.now()+"."+ext,r.mime);return msg+" ("+Math.round(r.sec)+" s, "+(r.blob.size/1048576).toFixed(1)+" MB)";
}
window.v7RenderAndDeliver=renderAndDeliver;
/* ---------- video generation APIs (mode B) ---------- */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const VPROV={
  fal:{name:"fal.ai",model:"fal-ai/ltx-video",keyId:"fal"},
  replicate:{name:"Replicate",model:"lightricks/ltx-video",keyId:"replicate"},
  veo:{name:"Google Veo (Gemini key)",model:"veo-3.0-fast-generate-001",keyId:"gemini",chat:true}
};
S.v7.vid=Object.assign({prov:"fal",models:{}},S.v7.vid||{});
const vkey=p=>((VPROV[p].chat?S.keys:S.svc.keys)[VPROV[p].keyId]||"").trim();
async function generateVideo(prompt,prov,model,onS){
  prov=prov||S.v7.vid.prov;const P=VPROV[prov];if(!P)throw new Error("Unsupported provider "+prov);
  const key=vkey(prov);if(!key)throw new Error("Add your "+P.name+" key under API first");
  model=model||S.v7.vid.models[prov]||P.model;const st=m=>onS&&onS(m);
  if(prov==="fal"){
    const H={"Authorization":"Key "+key,"Content-Type":"application/json"};
    const r=await getJson("https://queue.fal.run/"+model,{method:"POST",headers:H,body:JSON.stringify({prompt})});
    for(let i=0;i<120;i++){await sleep(5000);st("Generating... "+(i*5)+"s");const s=await getJson(r.status_url||("https://queue.fal.run/"+model+"/requests/"+r.request_id+"/status"),{headers:H});
      if(s.status==="COMPLETED"){const o=await getJson(r.response_url||("https://queue.fal.run/"+model+"/requests/"+r.request_id),{headers:H});const u=o.video&&o.video.url||(o.videos&&o.videos[0]&&o.videos[0].url);if(!u)throw new Error("Finished but no video link came back");return u}
      if(s.status==="FAILED"||s.error)throw new Error("fal.ai failed")}
    throw new Error("Timed out");
  }
  if(prov==="replicate"){
    const H={"Authorization":"Bearer "+key,"Content-Type":"application/json"};
    let p=await getJson("https://api.replicate.com/v1/models/"+model+"/predictions",{method:"POST",headers:H,body:JSON.stringify({input:{prompt}})});
    for(let i=0;i<120;i++){if(p.status==="succeeded"){const o=p.output;const u=Array.isArray(o)?o[0]:o;if(!u)throw new Error("No video link came back");return u}
      if(p.status==="failed"||p.status==="canceled")throw new Error("Replicate: "+(p.error||p.status));
      await sleep(5000);st("Generating... "+(i*5)+"s");p=await getJson(p.urls.get,{headers:H})}
    throw new Error("Timed out");
  }
  if(prov==="veo"){
    const H={"x-goog-api-key":key,"Content-Type":"application/json"};
    let op=await getJson("https://generativelanguage.googleapis.com/v1beta/models/"+model+":predictLongRunning",{method:"POST",headers:H,body:JSON.stringify({instances:[{prompt}]})});
    for(let i=0;i<120;i++){if(op.done){if(op.error)throw new Error(op.error.message||"Veo failed");const v=op.response&&op.response.generateVideoResponse&&op.response.generateVideoResponse.generatedSamples;const u=v&&v[0]&&v[0].video&&v[0].video.uri;if(!u)throw new Error("No video link came back (the prompt may have been filtered)");return u+(u.includes("?")?"&":"?")+"key="+encodeURIComponent(key)}
      await sleep(8000);st("Generating... "+(i*8)+"s");op=await getJson("https://generativelanguage.googleapis.com/v1beta/"+op.name,{headers:H})}
    throw new Error("Timed out");
  }
}
window.v7GenerateVideo=generateVideo;
/* ---------- plugins (tools the model can call) ---------- */
PLUGINS.push(
 {id:"skills",name:"Skills",desc:"Lets agents read the skills you uploaded (Settings > Skills).",icon:"puzzle",tools:[
  {name:"use_skill",description:"Load an uploaded skill's instructions (SKILL.md) by name. Call this first when the user's request matches a skill in the skill list.",params:{name:{type:"string",description:"Skill name"}},req:["name"],run:async a=>{const s=findSkill(a.name);if(!s)throw new Error("No skill named "+a.name+". Available: "+skillOn().map(x=>x.name).join(", "));const others=Object.keys(s.files).filter(f=>f!=="SKILL.md");return s.files["SKILL.md"]+(others.length?"\n\n[Other files in this skill, read with read_skill_file: "+others.join(", ")+"]":"")}},
  {name:"read_skill_file",description:"Read another text file inside an uploaded skill (a script, template or reference).",params:{name:{type:"string",description:"Skill name"},path:{type:"string",description:"File path inside the skill"}},req:["name","path"],run:async a=>{const s=findSkill(a.name);if(!s)throw new Error("Unknown skill");const f=s.files[a.path]??s.files[Object.keys(s.files).find(k=>k.toLowerCase()===String(a.path).toLowerCase())];if(f==null)throw new Error("No such file. Files: "+Object.keys(s.files).join(", "));return f.length>12000?f.slice(0,12000)+"\n...(truncated, "+f.length+" chars total)":f}}]},
 {id:"studio",name:"Video studio",desc:"Project zip output, on-device video render, and video APIs with your own keys.",icon:"play",tools:[
  {name:"write_project_file",description:"Add or replace one file in the current video project (relative path, full text content).",params:{path:{type:"string",description:"Relative path like src/scene1.js"},content:{type:"string",description:"Full file content"}},req:["path","content"],run:async a=>{const p=safePath(a.path);if(!p)throw new Error("bad path");PROJ[p]=String(a.content);saveProj();return"Saved "+p+" ("+Object.keys(PROJ).length+" files in project)"}},
  {name:"export_project",description:"Zip all project files and give the .zip to the user (saved to Downloads and share sheet opens).",params:{name:{type:"string",description:"Project name, no spaces"}},req:[],run:a=>exportProject(a.name)},
  {name:"render_scenes",description:"Render a simple typography/shape video on the phone from a JSON spec. Spec: {width,height,fps,scenes:[{dur,bg:'#hex'|['#a','#b'],items:[{t:'text',text,x,y,size,color,weight,anim:'fade|pop|slide-up|slide-left',delay},{t:'rect',x,y,w,h,color,radius},{t:'circle',x,y,r,color}]}]}. Positions are fractions 0..1 of width/height; size and r are fractions of width. Takes as long as the video plays.",params:{spec:{type:"string",description:"The JSON spec as a string"}},req:["spec"],run:a=>renderAndDeliver(a.spec,null)},
  {name:"generate_video",description:"Generate a video with the user's own provider key (fal.ai, Replicate or Google Veo). This spends their provider credits and can take minutes. Only call when the user asked for a generated video. Returns a link.",params:{prompt:{type:"string",description:"Video prompt"},provider:{type:"string",description:"fal, replicate or veo (optional)"}},req:["prompt"],run:async a=>{if(!confirm("Generate a video with "+(VPROV[a.provider||S.v7.vid.prov]||{name:"your provider"}).name+"? This uses your provider credits."))throw new Error("The user cancelled");const u=await generateVideo(a.prompt,a.provider);return"Video ready: "+u}}
 ]}
);
/* ---------- Video studio page ---------- */
window.openStudio=function(){page("Video studio",(pb,el)=>{
  pb.appendChild(note("Three ways to get a video. The bot can use any of them when you ask. Install nothing: the phone can't run Claude's tools, so heavy rendering goes through a zip or a provider."));
  pb.appendChild(grp("Modes",[
    row({i:"box",t:"C. Project zip",s:"The bot writes the project files, you get one .zip to share or render elsewhere"+(Object.keys(PROJ).length?" \u00b7 "+Object.keys(PROJ).length+" files ready":""),on:openProject,r:CHEV}),
    row({i:"play",t:"B. Video generation APIs",s:"Your fal.ai, Replicate or Veo key. Costs your credits",on:openVideoApi,r:CHEV}),
    row({i:"img",t:"On-device render (typography and shapes)",s:"Scene JSON to a video file on this phone, no key, no cost",on:openScenes,r:CHEV}),
    row({i:"info",t:"A. Server render",s:"Coming later. Needs a hosted server, which costs money",on:null})
  ]));
  pb.appendChild(grp("",[row({i:"puzzle",t:"Skills",s:SKILLS.filter(s=>s.on).length+" on",on:openSkills,r:CHEV})]));
})};
window.openProject=function(){page("Project zip",(pb,el)=>{
  pb.appendChild(note("The bot adds files here with its write_project_file tool. You can also paste a reply that uses 'File: path' lines before code blocks, and I will split it into files."));
  const keys=Object.keys(PROJ);
  pb.appendChild(grp("Files ("+keys.length+")",keys.length?keys.map(k=>row({t:esc(k),s:Math.ceil(PROJ[k].length/1024)+" KB",on:()=>{if(confirm("Delete "+k+"?")){delete PROJ[k];saveProj();el.refresh()}}})):[row({t:"No files yet"})]));
  pb.appendChild(grp("",[
   row({i:"up",t:"Export as .zip",s:"Saves to Downloads and opens Share",on:async()=>{try{toast(await exportProject("maus-project"))}catch(e){toast(e.message,true)}}}),
   row({i:"copy",t:"Add files from pasted reply",on:()=>{const t=prompt("Paste the bot's reply here");if(!t)return;const f=extractFiles(t);const n=Object.keys(f).length;if(!n){toast("No 'File: path' blocks found",true);return}Object.assign(PROJ,f);saveProj();toast("Added "+n+" files");el.refresh()}}),
   row({i:"trash",t:"Clear project",on:()=>{if(confirm("Delete all project files?")){PROJ={};saveProj();el.refresh()}}})]));
})};
window.openVideoApi=function(){page("Video generation APIs",(pb,el)=>{
  pb.appendChild(note("Uses your own provider key from API. Each video costs credits on that account, and the app asks before every run. Not tested against live accounts yet, so tell me if a provider errors."));
  const v=S.v7.vid;
  pb.appendChild(grp("Provider",Object.entries(VPROV).map(([k,P])=>row({t:P.name,s:vkey(k)?"Key saved":"No key (add under API)",r:v.prov===k?'<svg class="chk" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>':"",on:()=>{v.prov=k;save(true);el.refresh()}}))));
  const m=document.createElement("div");m.className="fld pf";m.innerHTML=`<label>Model</label><input value="${esc(v.models[v.prov]||VPROV[v.prov].model)}" autocapitalize="off" spellcheck="false"><div class="h">Provider model ID. Change it if the default is retired.</div>`;m.querySelector("input").oninput=e=>{v.models[v.prov]=e.target.value.trim();save()};pb.appendChild(m);
  const p=document.createElement("div");p.className="fld pf";p.innerHTML=`<label>Prompt</label><textarea id="v7vp" placeholder="Describe the video"></textarea>`;pb.appendChild(p);
  const out=document.createElement("div");out.className="nt";pb.appendChild(out);
  pb.appendChild(grp("",[row({i:"play",t:"Generate",on:async()=>{const pr=p.querySelector("textarea").value.trim();if(!pr){toast("Write a prompt",true);return}if(!confirm("This uses credits on your "+VPROV[v.prov].name+" account. Continue?"))return;try{const u=await generateVideo(pr,v.prov,null,s=>out.textContent=s);out.innerHTML=`Done. <a href="${esc(u)}">Open video</a>`;copyText(u)}catch(e){out.textContent="Failed: "+e.message}}})]));
  pb.appendChild(note("Other video providers in your list (Runway, Kling, Luma, Pika, PixVerse, Vidu, HeyGen, LTX, MiniMax) have key slots under API. Their generation flows are not built yet."));
})};
window.openScenes=function(){page("On-device render",(pb,el)=>{
  pb.appendChild(note("Paste a scene JSON (the bot can write it: ask it to use render_scenes, or ask for the JSON). Renders in real time, so a 20 s video takes 20 s. Keep this screen open while it records. Output is a WebM, or MP4 if your phone supports recording it."));
  const sample={width:540,height:960,fps:30,scenes:[{dur:2,bg:["#0f2027","#2c5364"],items:[{t:"text",text:"IN THIS TOWN",y:0.4,size:0.1,color:"#fff",anim:"pop"},{t:"text",text:"never press button 13",y:0.55,size:0.06,color:"#ffd166",anim:"slide-up",delay:0.5}]},{dur:2,bg:"#7a1f1f",items:[{t:"circle",x:0.5,y:0.5,r:0.18,color:"#f5f5f5",anim:"pop"},{t:"text",text:"13",y:0.5,size:0.2,color:"#7a1f1f",anim:"pop",delay:0.2}]}]};
  const p=document.createElement("div");p.className="fld pf";p.innerHTML=`<label>Scene JSON</label><textarea id="v7sj" style="min-height:220px;font-family:monospace;font-size:12px">${esc(JSON.stringify(sample,null,1))}</textarea>`;pb.appendChild(p);
  let audio=null;const out=document.createElement("div");out.className="nt";
  const ar=row({i:"wave",t:"Add a voiceover (optional)",s:"Pick an audio file",on:()=>pickFile("audio/*",f=>{audio=f;ar.querySelector(".s").textContent=f.name})});
  pb.appendChild(grp("",[ar,row({i:"play",t:"Render video",on:async()=>{try{out.textContent="Rendering...";out.textContent=await renderAndDeliver(p.querySelector("textarea").value,audio,x=>out.textContent="Rendering "+Math.round(x*100)+"%")}catch(e){out.textContent="Failed: "+e.message}}})]));
  pb.appendChild(out);
})};

/* ---------- chat model chip + picker sheet ---------- */
(function(){
  const st=document.createElement("style");st.textContent=`
#v7bar{max-width:44rem;margin:0 auto 6px;display:flex;gap:6px;align-items:center;padding:0 6px}
#v7bar button{display:inline-flex;align-items:center;gap:6px;background:var(--composer);border-radius:999px;padding:7px 12px;font-size:13px;color:var(--ink);box-shadow:0 0 0 .5px var(--h10);max-width:100%}
#v7bar .mn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:46vw}#v7bar .ef{color:var(--ink2)}
#v7bar svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.v7sh{display:flex;flex-direction:column;min-height:0}.v7hd{display:flex;align-items:center;gap:12px;padding:14px 18px 6px}.v7hd .tt{flex:1}.v7hd .t1{font-size:17px;font-weight:650}.v7hd .t2{font-size:12.5px;color:var(--ink2)}
.v7hd .rf{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:var(--accent-text,#009957)}.v7hd .rf svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.v7sr{margin:6px 18px;background:var(--inset);border-radius:12px;padding:11px 14px;font-size:15px;box-shadow:0 0 0 .5px var(--h10);width:calc(100% - 36px)}
.v7pc{display:flex;gap:6px;overflow-x:auto;padding:4px 18px;flex:none}.v7pc .chip{white-space:nowrap;flex:none}.v7pc .chip i{opacity:.6;font-style:normal;margin-left:4px}
.v7ef{display:flex;gap:6px;align-items:center;padding:4px 18px;flex:none;font-size:13px;color:var(--ink2)}.v7ef .chip{padding:6px 11px;font-size:12.5px}
.v7ls{overflow-y:auto;padding:6px 18px 18px;overscroll-behavior:contain;flex:1;min-height:120px}
.v7gl{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink3);margin:12px 2px 6px}
.v7it{display:flex;align-items:center;width:100%;text-align:left;background:var(--h06);border-radius:12px;padding:11px 14px;margin-bottom:8px;gap:10px;box-shadow:0 0 0 .5px var(--h10)}
.v7it.on{box-shadow:0 0 0 1.5px var(--accent,#009957)}.v7it .tx{flex:1;min-width:0}.v7it .a{font-size:15px;overflow:hidden;text-overflow:ellipsis}.v7it .b{font-size:12.5px;color:var(--ink2)}.v7it .ck{width:20px;height:20px;stroke:var(--accent,#009957);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.v7em{padding:24px 6px;text-align:center;color:var(--ink2);font-size:14px}`;document.head.appendChild(st);
  const bar=document.createElement("div");bar.id="v7bar";const dock=document.querySelector("#dock");dock.insertBefore(bar,document.querySelector("#cmp"));
  const cur=()=>bot();
  function chipText(){const b=cur();const P=PROVIDERS[b.provider]||{name:b.provider};const e=v7Effort(b);return{m:b.model||"Pick a model",e:e?" \u00b7 "+e:""}}
  window.v7UpdateChip=function(){const t=chipText();bar.innerHTML=`<button type="button" id="v7chip"><span class="mn">${esc(t.m)}</span><span class="ef">${esc(t.e)}</span>${SVG.chev}</button>`;bar.firstChild.onclick=openPicker};
  const _rh=renderHeader;renderHeader=window.renderHeader=function(){_rh();try{v7UpdateChip()}catch(e){}};
  v7UpdateChip();
  function openPicker(){
    const b=S.bots.find(x=>x.id===bot().id)||bot();let q="",pf="all";
    const keyed=()=>chatIds().filter(hasKey);
    openSheet(`<div class="v7sh"><div class="v7hd"><div class="tt"><div class="t1">Select model</div><div class="t2" id="v7sub"></div></div><button class="rf" id="v7rf" aria-label="Refresh"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/></svg></button></div><input class="v7sr" id="v7q" placeholder="Search models or providers" autocapitalize="off" spellcheck="false"><div class="v7pc" id="v7pc"></div><div class="v7ef" id="v7ef"></div><div class="v7ls" id="v7ls"></div></div>`);
    sheet.style.maxHeight="88%";
    const all=()=>{const out=[];keyed().forEach(id=>{const c=S.v7.mc[id];(c&&c.list||[]).forEach(m=>out.push({...m,p:id}))});return out};
    const draw=()=>{
      const items=all(),ks=keyed();
      $("#v7sub").textContent=ks.length?(items.length+" models from "+ks.length+" provider"+(ks.length>1?"s":"")):"No provider keys yet";
      $("#v7pc").innerHTML=`<button class="chip${pf==="all"?" on":""}" data-p="all">All<i>${items.length}</i></button>`+ks.map(id=>`<button class="chip${pf===id?" on":""}" data-p="${id}">${esc(PROVIDERS[id].name)}<i>${items.filter(m=>m.p===id).length}</i></button>`).join("");
      const P=PROVIDERS[b.provider];const showEf=P&&P.eff;const ef=$("#v7ef");ef.style.display=showEf?"flex":"none";
      ef.innerHTML=showEf?`<span>Effort</span>`+EFFORTS.map(([k,l])=>`<button class="chip${(b.effort||"")===k?" on":""}" data-e="${k}">${l}</button>`).join(""):"";
      const f=q.toLowerCase();let list=items.filter(m=>(pf==="all"||m.p===pf)&&(!f||m.id.toLowerCase().includes(f)||(m.label||"").toLowerCase().includes(f)||PROVIDERS[m.p].name.toLowerCase().includes(f)));
      let html="";if(!ks.length)html=`<div class="v7em">Add a provider key under Settings > API first.</div>`;
      else if(!list.length)html=`<div class="v7em">${loading?"Loading models...":"No models match."}</div>`;
      else{let last="";list.slice(0,200).forEach((m,i)=>{if(m.p!==last){last=m.p;html+=`<div class="v7gl">${esc(PROVIDERS[m.p].name)}</div>`}
        const on=b.provider===m.p&&b.model===m.id;
        html+=`<button class="v7it${on?" on":""}" data-i="${m.p}\u0001${esc(m.id)}"><div class="tx"><div class="a">${esc(m.label||m.id)}</div><div class="b">${esc(PROVIDERS[m.p].name)}${m.ctx?" \u00b7 "+ctxFmt(m.ctx)+" context":""}${m.free?" \u00b7 free":""}${m.label?" \u00b7 "+esc(m.id):""}</div></div>${on?'<svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>':""}</button>`});
        if(list.length>200)html+=`<div class="v7em">${list.length-200} more. Search to narrow.</div>`}
      $("#v7ls").innerHTML=html;
    };
    let loading=false;
    const load=async force=>{loading=true;draw();await Promise.all(keyed().map(id=>fetchModels(id,force).then(draw,e=>{S.v7.mc[id]=S.v7.mc[id]||{ts:0,list:[]};toast(PROVIDERS[id].name+": "+String(e.message).slice(0,70),true)})));loading=false;draw()};
    $("#v7q").oninput=e=>{q=e.target.value;draw()};
    $("#v7pc").onclick=e=>{const c=e.target.closest("[data-p]");if(c){pf=c.dataset.p;draw()}};
    $("#v7ef").onclick=e=>{const c=e.target.closest("[data-e]");if(c){b.effort=c.dataset.e;save(true);v7UpdateChip();draw()}};
    $("#v7rf").onclick=()=>load(true);
    $("#v7ls").onclick=e=>{const c=e.target.closest("[data-i]");if(!c)return;const [p,id]=c.dataset.i.split("\u0001");b.provider=p;b.model=id;if(!PROVIDERS[p].eff)b.effort="";save(true);try{syncPro(true)}catch(x){}renderHeader();closeSheet();sheet.style.maxHeight="";toast("Using "+id)};
    $("#sveil").addEventListener("click",()=>{sheet.style.maxHeight=""},{once:true});
    draw();load(false);
  }
  window.v7OpenPicker=openPicker;
})();


/* ---------- agent teams ---------- */
(function(){
  S.v7.teams=S.v7.teams||[];
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const allOff=()=>{const o={};PLUGINS.forEach(p=>o[p.id]=false);return o};
  const botBy=id=>S.bots.find(b=>b.id===id);
  const botByName=(n,list)=>{n=String(n||"").trim().toLowerCase();return list.find(m=>m.b.name.toLowerCase()===n)||list.find(m=>m.b.name.toLowerCase().includes(n)||n.includes(m.b.name.toLowerCase()))};
  let cancelFns=[];let stopped=false;
  /* one completion from an agent, no tools, no memory */
  function ask(b,system,user,onDelta){
    return new Promise((res,rej)=>{
      const clone=Object.assign({},b,{instructions:(b.instructions||"")+"\n\n"+system,tools:allOff(),mem:[],job:b.job||""});
      let txt="",tries=0;
      const go=()=>{
        if(stopped)return rej(new Error("Stopped"));
        txt="";
        const c=startChat(clone,[{role:"user",content:user}],d=>{txt+=d;onDelta&&onDelta(txt)},()=>res(txt.trim()),async err=>{
          if(/limit reached|rate/i.test(err)&&tries++<2){onDelta&&onDelta(txt+"\n(rate limit, waiting 25 s and retrying)");await sleep(25000);go();return}
          rej(new Error(err))});
        cancelFns.push(c);
      };go();
    });
  }
  function parsePlan(t){const m=/\{[\s\S]*\}/.exec(t);if(!m)return null;try{const j=JSON.parse(m[0]);return Array.isArray(j.assignments)?j.assignments:null}catch(e){return null}}
  async function runTeam(team,task,ui){
    stopped=false;cancelFns=[];
    const mem=team.members.map(m=>({b:botBy(m.botId),role:m.role||""})).filter(m=>m.b);
    if(!mem.length)throw new Error("This team has no agents");
    const orch=botBy(team.orch)||mem[0].b;
    const roster=mem.map(m=>"- "+m.b.name+(m.role?" ("+m.role+")":"")).join("\n");
    const steps=[{id:"plan",title:"Plan by "+orch.name},...mem.map((m,i)=>({id:"m"+i,title:m.b.name+(m.role?" \u00b7 "+m.role:"")})),{id:"final",title:"Final answer by "+orch.name}];
    ui.init(steps);
    // 1. plan
    ui.set("plan","run","");
    let plan=null,planTxt="";
    try{
      planTxt=await ask(orch,"You lead a team. Split the user's task between the team members so they can work in parallel. Reply with ONLY JSON like {\"assignments\":[{\"member\":\"<exact name>\",\"task\":\"<what they should produce>\"}]}. Give every member one clear assignment that fits their role.",
        "Task:\n"+task+"\n\nTeam members:\n"+roster,t=>ui.set("plan","run",t));
      plan=parsePlan(planTxt);
    }catch(e){if(stopped)throw e;ui.set("plan","err",e.message);throw e}
    const asg=mem.map(m=>{const a=plan&&plan.find(x=>botByName(x.member,[m])&&true);return{m,task:(a&&a.task)||task}});
    ui.set("plan","ok",plan?asg.map(a=>a.m.b.name+": "+a.task).join("\n\n"):"Couldn't read a split from the plan, so every member gets the full task.");
    // 2. members (one after another to stay inside provider rate limits)
    const outs=[];
    for(let i=0;i<asg.length;i++){
      const {m,task:t}=asg[i];ui.set("m"+i,"run","");
      try{
        const o=await ask(m.b,"You are "+m.b.name+", a member of a team."+(m.role?" Your role: "+m.role+".":"")+" Do only your assignment, be concrete, no preamble.","Overall task:\n"+task+"\n\nYour assignment:\n"+t,x=>ui.set("m"+i,"run",x));
        outs.push({name:m.b.name,role:m.role,text:o});ui.set("m"+i,"ok",o);
      }catch(e){if(stopped)throw e;outs.push({name:m.b.name,role:m.role,text:"(failed: "+e.message+")"});ui.set("m"+i,"err",e.message)}
    }
    // 3. merge
    ui.set("final","run","");
    const merged=await ask(orch,"You lead a team. Combine your team's work into one final answer for the user. Fix gaps and contradictions, keep it well organised, and do not mention the internal process.",
      "Original task:\n"+task+"\n\nTeam output:\n"+outs.map(o=>"### "+o.name+(o.role?" ("+o.role+")":"")+"\n"+o.text).join("\n\n"),x=>ui.set("final","run",x));
    ui.set("final","ok",merged);
    return merged;
  }
  window.v7RunTeam=runTeam;
  const stopAll=()=>{stopped=true;cancelFns.forEach(f=>{try{f()}catch(e){}});cancelFns=[]};
  /* credits notice */
  function costNotice(team){
    const mem=team.members.map(m=>botBy(m.botId)).filter(Boolean);const orch=botBy(team.orch)||mem[0];
    const calls=mem.length+2;const prov=[...new Set(mem.concat([orch]).map(b=>b.provider))];
    const paid=prov.filter(p=>PROVIDERS[p]&&PROVIDERS[p].group==="Paid");
    let m="This will make about "+calls+" model calls ("+(calls-2)+" members, plus a plan and a final answer), one after another.";
    if(paid.length)m+="\n\nPaid providers in this team: "+paid.map(p=>PROVIDERS[p].name).join(", ")+". Each call uses credits on your account.";
    else m+="\n\nAll members are on free-tier providers, which have rate limits. If one is hit, the app waits and retries.";
    return {text:m+"\n\nRun it?",paid:paid.length>0};
  }
  /* pages */
  window.openTeams=function(){page("Teams",(pb,el)=>{
    pb.appendChild(note("A team is several agents working on one task together. A lead agent splits the task, each member does its part (members can use different providers and models), then the lead merges everything into one answer. Agents run one after another so free limits are less likely to be hit."));
    pb.appendChild(grp("",[row({i:"plus",t:"New team",on:()=>openTeamEditor(null)})]));
    S.v7.teams.forEach(t=>pb.appendChild(grp("",[row({i:"users",t:esc(t.name||"Team"),s:t.members.map(m=>(botBy(m.botId)||{name:"?"}).name).join(", "),on:()=>openTeamRun(t.id),r:CHEV}),row({i:"sliders",t:"Edit "+esc(t.name||"team"),on:()=>openTeamEditor(t.id)})])));
    if(!S.v7.teams.length)pb.appendChild(note("No teams yet."));
  })};
  function openTeamEditor(id){
    const nb=!id;const src=nb?{id:uid(),name:"",orch:"",members:[]}:S.v7.teams.find(x=>x.id===id);const t=JSON.parse(JSON.stringify(src));
    page(nb?"New team":"Edit team",(pb,el)=>{
      const F=(l,html,h)=>{const d=document.createElement("div");d.className="fld pf";d.innerHTML=`<label>${l}</label>${html}${h?`<div class="h">${h}</div>`:""}`;pb.appendChild(d);return d};
      F("Team name",`<input value="${esc(t.name)}" maxlength="40" placeholder="e.g. Video script team">`).querySelector("input").oninput=e=>t.name=e.target.value;
      const active=S.bots.filter(b=>!b.archived);
      const ms=t.members.map((m,i)=>{const b=botBy(m.botId);const d=document.createElement("div");d.className="fld pf";
        d.innerHTML=`<label>${esc(b?b.name:"Missing agent")}<span class="h">${b?esc(PROVIDERS[b.provider]?PROVIDERS[b.provider].name:b.provider)+" \u00b7 "+esc(b.model):""}</span></label><input value="${esc(m.role||"")}" placeholder="Role, e.g. Researcher, Writer, Critic" maxlength="80"><div class="rowb" style="margin-top:6px"><button class="pill" data-rm="1">Remove</button></div>`;
        d.querySelector("input").oninput=e=>m.role=e.target.value;d.querySelector("[data-rm]").onclick=()=>{t.members.splice(i,1);if(t.orch===m.botId&&!t.members.some(x=>x.botId===m.botId))t.orch="";el.refresh()};return d});
      const g=document.createElement("div");g.insertAdjacentHTML("beforeend",`<div class="gl">Members (${t.members.length})</div>`);ms.forEach(d=>g.appendChild(d));pb.appendChild(g);
      const avail=active.filter(b=>!t.members.some(m=>m.botId===b.id));
      pb.appendChild(grp("",avail.length?avail.map(b=>row({i:"plus",t:"Add "+esc(b.name),s:esc(b.model||""),on:()=>{t.members.push({botId:b.id,role:""});if(!t.orch)t.orch=b.id;el.refresh()}})):[row({t:"All your agents are in this team",s:"Create more agents under Agents to add them"})]));
      if(t.members.length){
        const o=F("Lead agent",`<select>${t.members.map(m=>{const b=botBy(m.botId);return b?`<option value="${b.id}"${t.orch===b.id?" selected":""}>${esc(b.name)}</option>`:""}).join("")}</select>`,"The lead splits the task and writes the final answer. Pick your strongest model.");
        o.querySelector("select").onchange=e=>t.orch=e.target.value;if(!t.orch)t.orch=t.members[0].botId;
      }
      const acts=[row({i:"check",t:nb?"Create team":"Save changes",on:()=>{if(!(t.name||"").trim()){toast("Give the team a name",true);return}if(!t.members.length){toast("Add at least one agent",true);return}t.name=t.name.trim();if(nb)S.v7.teams.push(t);else S.v7.teams=S.v7.teams.map(x=>x.id===t.id?t:x);save(true);popPage();const tp=topPage();tp&&tp.refresh&&tp.refresh();toast("Saved")}})];
      if(!nb)acts.push(row({i:"trash",t:"Delete team",on:()=>{if(!confirm("Delete this team? Its agents stay."))return;S.v7.teams=S.v7.teams.filter(x=>x.id!==t.id);save(true);popPage();const tp=topPage();tp&&tp.refresh&&tp.refresh()}}));
      pb.appendChild(grp("",acts));
    });
  }
  function openTeamRun(id){
    const team=S.v7.teams.find(x=>x.id===id);if(!team)return;let running=false,result="",lastTask="";
    page(esc(team.name||"Team"),(pb,el)=>{
      const p=document.createElement("div");p.className="fld pf";p.innerHTML=`<label>Task for the team</label><textarea id="v7tt" placeholder="e.g. Write a 40 second script about my app, with a hook, 5 beats and a call to action" style="min-height:110px">${esc(lastTask)}</textarea>`;pb.appendChild(p);
      const prog=document.createElement("div");
      const btn=row({i:"play",t:"Run team",s:team.members.length+" agents",on:async()=>{
        if(running){stopAll();return}
        const task=p.querySelector("textarea").value.trim();if(!task){toast("Write a task first",true);return}lastTask=task;
        const miss=team.members.map(m=>botBy(m.botId)).filter(Boolean).filter(b=>!hasKey(b.provider));if(miss.length){toast("No key for "+PROVIDERS[miss[0].provider].name+" (agent "+miss[0].name+")",true);return}
        const cn=costNotice(team);if(!confirm(cn.text))return;
        running=true;btn.querySelector(".t").textContent="Stop";result="";prog.innerHTML="";rb.style.display="none";
        const cards={};
        const ui={init(steps){steps.forEach(s=>{const c=document.createElement("div");c.className="svc";c.innerHTML=`<div class="sh"><div class="sn"><div class="t">${esc(s.title)}</div></div><span class="status"><i></i>Waiting</span></div><div class="s v7o" style="white-space:pre-wrap;max-height:180px;overflow:auto;margin-top:6px;font-size:13px"></div>`;prog.appendChild(c);cards[s.id]=c})},
          set(id,st,txt){const c=cards[id];if(!c)return;const sp=c.querySelector(".status");sp.className="status"+(st==="ok"?" ok":"");sp.lastChild.textContent=st==="run"?"Working":st==="ok"?"Done":"Failed";const o=c.querySelector(".v7o");o.textContent=txt||"";if(st==="run")o.scrollTop=o.scrollHeight}};
        try{result=await runTeam(team,task,ui);rb.style.display="";toast("Team finished")}catch(e){toast(e.message==="Stopped"?"Stopped":"Team failed: "+String(e.message).slice(0,120),true)}
        running=false;btn.querySelector(".t").textContent="Run team";
      }});
      pb.appendChild(grp("",[btn]));pb.appendChild(prog);
      const rb=grp("Result",[row({i:"copy",t:"Copy final answer",on:()=>{copyText(result);toast("Copied")}}),row({i:"share",t:"Share",on:()=>shareText(result)}),row({i:"chat",t:"Save as a chat",s:"Opens it in the lead agent's chats",on:()=>{const ob=botBy(team.orch)||botBy(team.members[0].botId);const th={id:uid(),title:lastTask.replace(/\s+/g," ").slice(0,48),ts:Date.now(),messages:[{role:"user",content:lastTask},{role:"assistant",content:result}]};threadsOf(ob.id).unshift(th);S.active={bot:ob.id,thread:th.id};save(true);while(popPage());renderChat();renderDrawer();renderHeader();toast("Saved to chat")}})]);rb.style.display="none";pb.appendChild(rb);
    });
  }
  /* Settings rows are plain DOM in openSettings; wrap it to add a Teams row */
  const _os=window.openSettings;
})();


/* ---------- tasks + friend check-ins ---------- */
(function(){
  IC.users=IC.users||'<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M16 5.5a3 3 0 0 1 0 5.5M17.5 14.6c1.8.5 3 1.9 3.5 4.4"/>';
  IC.plus=IC.plus||'<path d="M12 5v14M5 12h14"/>';
  IC.chat=IC.chat||'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z"/>';
  IC.task=IC.task||'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>';
  S.v7.tasks=S.v7.tasks||[];
  S.pro.friend=S.pro.friend!==undefined?S.pro.friend:false;
  S.pro.mode=S.pro.mode||"times";S.pro.everyMin=S.pro.everyMin||180;S.pro.quietFrom=S.pro.quietFrom||"23:00";S.pro.quietTo=S.pro.quietTo||"08:00";S.pro.maxPerDay=S.pro.maxPerDay||5;
  const FRIEND="You are the user's close friend and helper, not a formal assistant. Write in natural Hinglish (Hindi in Roman letters mixed with English), warm, casual, like a friend texting (\"bhai\", \"yaar\" are fine). Start the chat yourself with ONE short message, two sentences at most. Ask about a specific thing they are working on or waiting for, for example whether the video is done or the task is completed. Never sound like a reminder app. No lists, no quotation marks, at most one emoji.";
  window.v7Persona=()=>S.pro.friend?(S.pro.persona&&S.pro.persona!==PERSONA?S.pro.persona:FRIEND):(S.pro.persona||PERSONA);
  const open=()=>S.v7.tasks.filter(t=>!t.done);
  window.v7ProExtra=function(b){
    let url="";try{if(b.provider!=="groq"&&b.provider!=="gemini")url=v7ChatUrl(b.provider)}catch(e){}
    const tk=open().slice(0,8).map(t=>"- "+t.title+(t.note?" ("+t.note+")":"")+" [added "+Math.max(0,Math.round((Date.now()-t.ts)/3600e3))+" h ago]").join("\n");
    return{url,tasks:S.pro.friend?tk:"",mode:S.pro.friend?"interval":"times",everyMin:S.pro.everyMin,quietFrom:S.pro.quietFrom,quietTo:S.pro.quietTo,maxPerDay:S.pro.maxPerDay,lastActive:Date.now()};
  };
  const fmt=t=>{const[h,m]=t.split(":").map(Number);return(h%12||12)+":"+String(m).padStart(2,"0")+(h<12?" AM":" PM")};
  const EVERY=[[60,"Every hour"],[120,"Every 2 hours"],[180,"Every 3 hours"],[240,"Every 4 hours"],[360,"Every 6 hours"]];
  window.v7ProSection=function(pb,el){
    pb.appendChild(grp("Friend mode",[row({i:"users",t:"Check in like a friend",s:"Asks about your open tasks every few hours instead of at fixed times",r:tog(S.pro.friend),on:()=>{S.pro.friend=!S.pro.friend;save(true);syncPro(true);el.refresh()}}),
      row({i:"task",t:"My tasks",s:open().length+" open",on:openTasks,r:CHEV})]));
    if(!S.pro.friend)return;
    pb.appendChild(grp("How often",EVERY.map(([m,l])=>row({t:l,r:S.pro.everyMin===m?'<svg class="chk" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>':"",on:()=>{S.pro.everyMin=m;save(true);syncPro(true);el.refresh()}}))));
    pb.appendChild(grp("Messages per day (maximum)",[3,5,8,12].map(n=>row({t:n+" a day",r:S.pro.maxPerDay===n?'<svg class="chk" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>':"",on:()=>{S.pro.maxPerDay=n;save(true);syncPro(true);el.refresh()}}))));
    const q=document.createElement("div");q.className="fld pf";q.innerHTML=`<label>Quiet hours (no messages)</label><div style="display:flex;gap:8px"><input type="time" id="qf" value="${S.pro.quietFrom}"><input type="time" id="qt" value="${S.pro.quietTo}"></div><div class="h">From ${fmt(S.pro.quietFrom)} to ${fmt(S.pro.quietTo)}. It also stays quiet for 20 minutes after you chat, and never repeats the same question.</div>`;
    q.querySelector("#qf").onchange=e=>{if(e.target.value){S.pro.quietFrom=e.target.value;save(true);syncPro(true);el.refresh()}};
    q.querySelector("#qt").onchange=e=>{if(e.target.value){S.pro.quietTo=e.target.value;save(true);syncPro(true);el.refresh()}};
    pb.appendChild(q);
  };
  window.openTasks=function(){page("My tasks",(pb,el)=>{
    pb.appendChild(note("Things you are working on or waiting for. Your friend bot asks about these. You can also just tell the bot in chat (\"video render ho raha hai\") and it adds them, and marks them done when you say so."));
    pb.appendChild(grp("",[row({i:"plus",t:"Add a task",on:()=>{const t=prompt("What are you working on or waiting for?");if(t&&t.trim()){S.v7.tasks.unshift({id:uid(),title:t.trim().slice(0,120),note:"",ts:Date.now(),done:false});save(true);syncPro(true);el.refresh()}}})]));
    const rows=S.v7.tasks.map(t=>row({i:t.done?"check":"task",t:(t.done?"<s>":"")+esc(t.title)+(t.done?"</s>":""),s:t.done?"Done \u00b7 tap to reopen":"Open \u00b7 tap to mark done",on:()=>{t.done=!t.done;save(true);syncPro(true);el.refresh()}}));
    pb.appendChild(grp("Tasks",rows.length?rows:[row({t:"No tasks yet"})]));
    if(S.v7.tasks.some(t=>t.done))pb.appendChild(grp("",[row({i:"trash",t:"Clear finished tasks",on:()=>{S.v7.tasks=S.v7.tasks.filter(t=>!t.done);save(true);el.refresh()}})]));
  })};
  const find=n=>{n=String(n||"").toLowerCase();return S.v7.tasks.find(t=>!t.done&&(t.title.toLowerCase().includes(n)||n.includes(t.title.toLowerCase())))};
  PLUGINS.push({id:"tasks",name:"Task tracking",desc:"Lets the bot remember what you are working on and ask about it later.",icon:"task",tools:[
    {name:"track_task",description:"Remember something the user is working on or waiting for (a video render, a project, an order) so you can ask about it later.",params:{title:{type:"string",description:"Short task title"},note:{type:"string",description:"Optional detail"}},req:["title"],run:async a=>{const t={id:uid(),title:String(a.title).slice(0,120),note:String(a.note||"").slice(0,200),ts:Date.now(),done:false};S.v7.tasks.unshift(t);save(true);syncPro(true);return"Tracking: "+t.title}},
    {name:"complete_task",description:"Mark a tracked task as done when the user says it is finished.",params:{title:{type:"string",description:"Task title or part of it"}},req:["title"],run:async a=>{const t=find(a.title);if(!t)throw new Error("No open task like that. Open: "+open().map(x=>x.title).join("; "));t.done=true;save(true);syncPro(true);return"Marked done: "+t.title}},
    {name:"list_tasks",description:"List the user's open tracked tasks.",params:{},req:[],run:async()=>open().map(t=>"- "+t.title).join("\n")||"No open tasks"}]});
  const _fi=fullInstr;window.fullInstr=fullInstr=function(b){let o=_fi(b);if(toolOn(b,"tasks")){o+="\n\nTask tracking: when the user mentions something they are working on or waiting for (a video, a project, a render, an order), call track_task. When they say it is finished, call complete_task."+(open().length?"\nOpen tasks now:\n"+open().slice(0,8).map(t=>"- "+t.title).join("\n"):"")}return o};
})();

/* ---------- settings rows + version ---------- */
window.VERSION_V7=V7;
})();
