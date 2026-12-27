/* OM Reels Studio add-ons: local projects, import/export, secure Kling Worker bridge. */
(()=>{
const style=document.createElement("style");
style.textContent=`
.extra-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.extra-card{background:#0b101b;border:1px solid #303b52;border-radius:12px;padding:12px;margin-top:10px}.extra-card label{display:block;font-size:11px;color:#c2cbe0;font-weight:700;margin:8px 0 5px}.extra-card input,.extra-card select{width:100%;background:#111827;color:#f4f6fb;border:1px solid #35415a;border-radius:9px;padding:10px}.extra-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.extra-actions button{border:1px solid #46516b;border-radius:9px;padding:9px 11px;background:#20283a;color:#f4f6fb;font-weight:700}.extra-actions .primary{background:linear-gradient(100deg,#a78bfa,#67e8f9);color:#090b12;border:0}.extra-status{font-size:12px;color:#9ba6bc;margin-top:9px;overflow-wrap:anywhere}.generated-video{width:100%;border-radius:12px;margin-top:10px;background:#05070b}.scene-tools{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.scene-tools button{font-size:11px;border:1px solid #3a4260;background:#111827;color:#c4b5fd;border-radius:8px;padding:6px 8px}.@media(max-width:430px){.extra-grid{grid-template-columns:1fr}}`;
document.head.append(style);
const section=document.createElement("section");
section.className="panel section";
section.innerHTML=`
<h3>06 / Project & AI video connection</h3>
<p class="muted" style="font-size:12px">Your storyboard saves on this device. Connect an optional private API bridge to submit real Kling jobs.</p>
<div class="extra-grid">
 <div class="extra-card"><label for="workerUrl">PRIVATE WORKER URL</label><input id="workerUrl" placeholder="https://your-worker.workers.dev">
 <label for="accessCode">APP ACCESS CODE</label><input id="accessCode" type="password" autocomplete="off" placeholder="Your private access code">
 <div class="extra-actions"><button id="saveApi" class="primary">Save connection</button><button id="clearApi">Clear</button></div></div>
 <div class="extra-card"><label for="apiResolution">VIDEO QUALITY</label><select id="apiResolution"><option value="480p">480p draft (lower cost)</option><option value="1080p">1080p final (higher cost)</option></select>
 <label for="apiDuration">CLIP LENGTH</label><select id="apiDuration"><option value="5">5 seconds</option><option value="10">10 seconds</option><option value="15">15 seconds</option><option value="20">20 seconds</option><option value="30">30 seconds</option><option value="45">45 seconds</option></select>
 <div class="extra-actions"><button id="testApi">Test connection</button><button id="saveProject">Save project</button></div></div>
</div>
<div class="extra-actions"><button id="exportProject">Export project JSON</button><button id="importProject">Import project JSON</button><button id="characterBible">Download character bible</button><input id="projectFile" type="file" accept="application/json" hidden></div>
<div id="apiStatus" class="extra-status" aria-live="polite">API bridge not configured. The local planner works without it.</div>
<div class="notice"><b>Before generating:</b> Kling API generation can use paid credits. No video is submitted until you tap a scene's Generate with Kling button. API keys stay on your private Worker, never in this website.</div>
`;
document.querySelector("main.shell").append(section);
const status=(s)=>document.getElementById("apiStatus").textContent=s;
const readConfig=()=>({url:localStorage.getItem("omrs_worker_url")||"",code:localStorage.getItem("omrs_access_code")||""});
const cfg=readConfig();document.getElementById("workerUrl").value=cfg.url;document.getElementById("accessCode").value=cfg.code;
document.getElementById("saveApi").onclick=()=>{const u=document.getElementById("workerUrl").value.trim().replace(/\/$/,"");const c=document.getElementById("accessCode").value.trim();if(!/^https:\/\//.test(u)||!c){status("Enter a valid HTTPS Worker URL and app access code.");return;}localStorage.setItem("omrs_worker_url",u);localStorage.setItem("omrs_access_code",c);status("Connection settings saved on this device.");};
document.getElementById("clearApi").onclick=()=>{localStorage.removeItem("omrs_worker_url");localStorage.removeItem("omrs_access_code");document.getElementById("workerUrl").value="";document.getElementById("accessCode").value="";status("Saved connection removed from this device.");};
async function callApi(path,options={}){const c=readConfig();if(!c.url||!c.code)throw Error("Configure your private Worker URL and app access code first.");const r=await fetch(c.url+path,{...options,headers:{"Content-Type":"application/json","X-App-Access-Code":c.code,...(options.headers||{})}});const d=await r.json().catch(()=>({error:"Invalid response"}));if(!r.ok)throw Error(d.error||d.message||("HTTP "+r.status));return d;}
document.getElementById("testApi").onclick=async()=>{try{status("Checking secure Worker…");await callApi("/api/health");status("Worker is reachable and access code is accepted.");}catch(e){status("Connection check: "+e.message);}};
function saveProject(){const data={app:"OM Reels Studio",version:"0.2.0",savedAt:new Date().toISOString(),idea:$("idea").value,genre:$("genre").value,duration:$("duration").value,style:$("style").value,ratio:$("ratio").value,heroName:$("heroName").value,otherName:$("otherName").value,continuity:$("continuity").value,storyboard};localStorage.setItem("omrs_project",JSON.stringify(data));status("Project saved on this device.");return data;}
document.getElementById("saveProject").onclick=saveProject;
document.getElementById("exportProject").onclick=()=>download("om-reels-project.json",saveProject());
document.getElementById("characterBible").onclick=()=>{const d={characters:[{name:$("heroName").value,continuity:$("continuity").value},{name:$("otherName").value,continuity:$("continuity").value}],visualStyle:$("style").value,rule:"Keep face, hairstyle, age appearance, body proportions, clothing, accessories and color palette identical in every scene. Use the same reference images for every shot."};download("om-reels-character-bible.json",d);};
function download(name,obj){const a=document.createElement("a");const u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:"application/json"}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
document.getElementById("importProject").onclick=()=>document.getElementById("projectFile").click();
document.getElementById("projectFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.idea!==undefined)$("idea").value=d.idea;if(d.genre)$("genre").value=d.genre;if(d.duration)$("duration").value=String(d.duration);if(d.durationSeconds)$("duration").value=String(d.durationSeconds);if(d.style)$("style").value=d.style;if(d.ratio)$("ratio").value=d.ratio;if(d.format)$("ratio").value=d.format;if(d.heroName)$("heroName").value=d.heroName;if(d.otherName)$("otherName").value=d.otherName;if(d.characters?.[0])$("heroName").value=typeof d.characters[0]==="string"?d.characters[0]:d.characters[0].name;if(d.characters?.[1])$("otherName").value=typeof d.characters[1]==="string"?d.characters[1]:d.characters[1].name;if(d.continuity)$("continuity").value=d.continuity;makeScenes();status("Project imported. Review the storyboard before generating.");}catch(err){status("Could not import project: "+err.message);}e.target.value="";};
function addSceneButtons(){document.querySelectorAll("#scenes .scene").forEach((el,i)=>{if(el.dataset.klingReady)return;el.dataset.klingReady="1";const tools=document.createElement("div");tools.className="scene-tools";const gen=document.createElement("button");gen.textContent="Generate with Kling";gen.onclick=()=>generateScene(i,gen,el);tools.append(gen);el.children[1].append(tools);});}
async function generateScene(i,button,el){const scene=storyboard[i];if(!scene)return;const resolution=document.getElementById("apiResolution").value;const duration=Number(document.getElementById("apiDuration").value);if(!confirm("Submit Scene "+scene.number+" to Kling 4.5 Preview? This may consume paid API credits."))return;button.disabled=true;button.textContent="Submitting…";try{const d=await callApi("/api/video",{method:"POST",body:JSON.stringify({prompt:scene.prompt,duration,resolution,aspect_ratio:$("ratio").value.split(" ")[0]})});const id=d.data?.id;if(!id)throw Error(d.message||"Kling did not return a task ID.");status("Scene "+scene.number+" submitted. Task ID: "+id+". Checking status…");button.textContent="Processing…";let task;for(let n=0;n<60;n++){await new Promise(r=>setTimeout(r,5000));task=await callApi("/api/video/"+encodeURIComponent(id));const item=Array.isArray(task.data)?task.data[0]:null;if(item?.status==="succeeded"){const video=item.outputs?.find(x=>x.type==="video")?.url;if(video){const v=document.createElement("video");v.className="generated-video";v.controls=true;v.playsInline=true;v.src=video;el.children[1].append(v);const a=document.createElement("a");a.href=video;a.target="_blank";a.rel="noopener";a.textContent="Open generated clip";a.style.display="block";a.style.marginTop="6px";el.children[1].append(a);}status("Scene "+scene.number+" completed. Save the video promptly; provider links may expire.");button.textContent="Generated";button.disabled=false;return;}if(item?.status==="failed")throw Error(item.message||"Kling task failed.");}status("Task is still processing. Task ID: "+id+". Recheck later in Kling.");button.textContent="Check task later";button.disabled=false;button.onclick=()=>checkTask(id,button,el,scene.number);}catch(e){status("Kling error: "+e.message);button.textContent="Retry scene";button.disabled=false;}}
async function checkTask(id,button,el,num){try{button.disabled=true;const d=await callApi("/api/video/"+encodeURIComponent(id));const item=Array.isArray(d.data)?d.data[0]:null;if(item?.status==="succeeded"){const video=item.outputs?.find(x=>x.type==="video")?.url;if(video){const v=document.createElement("video");v.className="generated-video";v.controls=true;v.playsInline=true;v.src=video;el.children[1].append(v);}status("Scene "+num+" completed.");button.textContent="Generated";}else{status("Task "+id+" status: "+(item?.status||"unknown"));button.disabled=false;}}catch(e){status(e.message);button.disabled=false;}}
const originalRender=render;window.render=render; // preserve existing storyboard renderer
const scenesNode=document.getElementById("scenes");new MutationObserver(()=>addSceneButtons()).observe(scenesNode,{childList:true});
addSceneButtons();
try{const saved=localStorage.getItem("omrs_project");if(saved){const d=JSON.parse(saved);if(d.idea)$("idea").value=d.idea;if(d.genre)$("genre").value=d.genre;if(d.duration)$("duration").value=String(d.duration);if(d.style)$("style").value=d.style;if(d.ratio)$("ratio").value=d.ratio;if(d.heroName)$("heroName").value=d.heroName;if(d.otherName)$("otherName").value=d.otherName;if(d.continuity)$("continuity").value=d.continuity;makeScenes();status("Restored your last saved project from this device.");}}catch{}
})();


/* Free-first community video tools. These are independent public services, not hidden paid-plan bypasses. */
(()=>{
 const panel=document.createElement("section");
 panel.className="panel section";
 panel.innerHTML=`
 <h3>07 / Free AI video labs</h3>
 <p class="muted" style="font-size:12px">Use public community demos for short image-to-video shots. They may queue, change, or become unavailable; they are not guaranteed free production APIs.</p>
 <div class="extra-grid">
  <div class="extra-card">
   <strong>Wan 2.2 — NiftyVid</strong>
   <p class="muted" style="font-size:12px">Animate one still image into a short MP4. The public demo currently caps clips at about 4.5 seconds and may queue.</p>
   <div class="extra-actions"><a class="btn primary" style="text-decoration:none;display:inline-block" href="https://igorcsis.github.io/nifty-vid/" target="_blank" rel="noopener">Open free image-to-video</a></div>
  </div>
  <div class="extra-card">
   <strong>Wan video demos — Hugging Face</strong>
   <p class="muted" style="font-size:12px">Try community-hosted Wan demos. Availability and free GPU quota depend on each Space.</p>
   <div class="extra-actions"><a class="btn secondary" style="text-decoration:none;display:inline-block" href="https://huggingface.co/spaces/aloka307/fast-video-lab" target="_blank" rel="noopener">Open video demo hub</a></div>
  </div>
 </div>
 <div class="extra-card">
  <label for="freeSceneSelect">CHOOSE A SCENE PROMPT TO COPY</label>
  <select id="freeSceneSelect"><option value="0">Scene 1</option></select>
  <div class="extra-actions"><button id="copyFreeScene" class="primary">Copy selected scene prompt</button><button id="copyFreeAll">Copy all scene prompts</button></div>
  <p class="extra-status" id="freeToolStatus" aria-live="polite">Workflow: create or choose a still character image, open NiftyVid, upload the image, paste the scene motion prompt, generate, then download the MP4.</p>
 </div>
 <div class="notice"><b>Important:</b> These public demos are best for short shots, not one-click full-reel rendering. Generate a separate still image for each scene and reuse the same character reference image to improve consistency. Do not upload private or sensitive photos to public demos.</div>
 `;
 document.querySelector("main.shell").append(panel);
 const select=panel.querySelector("#freeSceneSelect");
 const status=panel.querySelector("#freeToolStatus");
 const getScenes=()=>Array.isArray(storyboard)?storyboard:[];
 function refresh(){
  const list=getScenes();const old=select.value;select.innerHTML="";
  list.forEach((s,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent="Scene "+s.number+": "+s.title;select.append(o);});
  if(list.length)select.value=String(Math.min(Number(old)||0,list.length-1));
 }
 function sceneText(s){return (s.prompt||"")+" Motion direction: "+(s.visual||"")+" Keep the same character identity, face, hairstyle and clothing as the uploaded reference image. Short cinematic shot, vertical 9:16.";}
 panel.querySelector("#copyFreeScene").onclick=async()=>{
  const s=getScenes()[Number(select.value)];if(!s){status.textContent="Generate your storyboard first.";return;}
  try{await navigator.clipboard.writeText(sceneText(s));status.textContent="Copied Scene "+s.number+". Paste it into the video demo after uploading the matching still image.";}catch{status.textContent=sceneText(s);}
 };
 panel.querySelector("#copyFreeAll").onclick=async()=>{
  const all=getScenes().map(s=>"SCENE "+s.number+" — "+s.title+"\n"+sceneText(s)).join("\n\n");
  if(!all){status.textContent="Generate your storyboard first.";return;}
  try{await navigator.clipboard.writeText(all);status.textContent="All scene prompts copied.";}catch{status.textContent="Clipboard unavailable. Use the production brief export to access all prompts.";}
 };
 const sceneRoot=document.getElementById("scenes");
 if(sceneRoot)new MutationObserver(refresh).observe(sceneRoot,{childList:true,subtree:true});
 refresh();
})();


/* FreeVideo: documented local MiniMax H3 workflow (desktop only; no fake cloud/API controls). */
(()=>{
 const panel=document.createElement("section");
 panel.className="panel section";
 panel.innerHTML=`
 <h3>08 / FreeVideo — local MiniMax H3</h3>
 <p class="muted" style="font-size:12px">A genuinely local, open-source video-generation option for a compatible computer. It is separate from this mobile website.</p>
 <div class="extra-card">
  <strong>Run generation on your own computer</strong>
  <p class="muted" style="font-size:12px">FreeVideo's upstream project describes a target of about 8 GB GPU VRAM and 16 GB system RAM. Supported setups include Windows/Linux with NVIDIA RTX 30-series-or-newer GPUs and Apple-silicon Macs. It will not run directly on an Android phone.</p>
  <div class="extra-actions">
   <a class="btn primary" style="text-decoration:none;display:inline-block" href="https://github.com/FlashML-org/FreeVideo" target="_blank" rel="noopener">Open official FreeVideo</a>
   <a class="btn secondary" style="text-decoration:none;display:inline-block" href="https://github.com/FlashML-org/FreeVideo/releases" target="_blank" rel="noopener">Desktop downloads</a>
   <a class="btn secondary" style="text-decoration:none;display:inline-block" href="./docs/FREEVIDEO-INTEGRATION.md">Setup & workflow guide</a>
  </div>
 </div>
 <div class="notice"><b>How to use it with this studio:</b> Generate your storyboard here → export the production brief / copy scene prompts → open FreeVideo on the compatible computer → generate clips → assemble them in its Edit view. No subscription is advertised by this project, but model weights, storage, downloads and suitable hardware are still required. The model weights have a separate community licence.</div>
 <p class="extra-status">Connection status: prompt/export workflow only. No supported FreeVideo local API has been wired into this website, so this panel does not pretend to start GPU jobs remotely.</p>
 `;
 document.querySelector("main.shell").append(panel);
})();


/* ComfyUI local creator workflow handoff. */
(()=>{
 const panel=document.createElement("section");
 panel.className="panel section";
 panel.innerHTML=`
 <h3>09 / ComfyUI — local AI creator</h3>
 <p class="muted" style="font-size:12px">Use a node-based local AI workflow for image, video, audio and 3D generation on a compatible Windows/macOS computer.</p>
 <div class="extra-card">
  <strong>Install the official desktop app</strong>
  <p class="muted" style="font-size:12px">ComfyUI is open-source and can run offline after model downloads. Optional partner/API nodes may use hosted services, so keep those disabled for a local-only setup.</p>
  <div class="extra-actions">
   <a class="btn primary" style="text-decoration:none;display:inline-block" href="https://www.comfy.org/download" target="_blank" rel="noopener">Download ComfyUI</a>
   <a class="btn secondary" style="text-decoration:none;display:inline-block" href="https://github.com/Comfy-Org/ComfyUI" target="_blank" rel="noopener">Official GitHub</a>
   <a class="btn secondary" style="text-decoration:none;display:inline-block" href="https://comfy.org/workflows" target="_blank" rel="noopener">Browse workflows</a>
   <a class="btn secondary" style="text-decoration:none;display:inline-block" href="./docs/COMFYUI-LOCAL-WORKFLOW.md">Setup guide</a>
  </div>
 </div>
 <div class="extra-card">
  <strong>Model families to explore</strong>
  <p class="muted" style="font-size:12px">Images: Flux and Qwen Image. Video: WAN-family workflows and MiniMax H3 audio/video. Audio: MiniMax Music 3. 3D: Hunyuan3D 2.1. Check each workflow's exact model files, hardware needs and licence. Some partner integrations are remote, not local.</p>
  <div class="extra-actions"><button id="copyComfyPrompts" class="primary">Copy all scene prompts for ComfyUI</button><button id="exportComfyBrief">Export ComfyUI production brief</button></div>
  <p class="extra-status" id="comfyStatus" aria-live="polite">Ready to hand off your storyboard prompts.</p>
 </div>
 <div class="notice"><b>Hardware note:</b> the ComfyUI project advertises techniques that can run some large models around 4 GB VRAM + 8 GB RAM. That is not a guarantee for every video/audio/3D model or acceptable speed. Downloads, disk space, electricity and suitable hardware are still required.</div>
 <p class="extra-status">Integration status: local prompt/brief export only. This hosted mobile site cannot install or control a GPU app on another computer.</p>
 `;
 document.querySelector("main.shell").append(panel);
 const status=panel.querySelector("#comfyStatus");
 panel.querySelector("#copyComfyPrompts").onclick=async()=>{
  const all=(Array.isArray(storyboard)?storyboard:[]).map(s=>"SCENE "+s.number+" — "+s.title+" ("+s.seconds+"s)\n"+s.prompt+"\nMotion: "+s.visual).join("\n\n");
  if(!all){status.textContent="Generate the storyboard first.";return;}
  try{await navigator.clipboard.writeText(all);status.textContent="Copied all scene prompts. Paste them into the relevant ComfyUI workflow.";}catch{status.textContent="Clipboard unavailable. Export the production brief instead.";}
 };
 panel.querySelector("#exportComfyBrief").onclick=()=>{
  const data={app:"OM Reels Studio",target:"ComfyUI local workflows",createdAt:new Date().toISOString(),idea:$("idea").value,genre:$("genre").value,durationSeconds:Number($("duration").value),style:$("style").value,format:$("ratio").value,characters:[$("heroName").value,$("otherName").value],continuity:$("continuity").value,scenes:Array.isArray(storyboard)?storyboard:[]};
  const a=document.createElement("a");const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.href=url;a.download="om-reels-comfyui-brief.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status("Downloaded ComfyUI production brief JSON.");
 };
})();
