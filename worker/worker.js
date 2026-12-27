/**
 * OM Reels Studio — Cloudflare Worker
 * Keeps the Kling API key server-side. Never put KLING_API_KEY in browser code.
 */
const cors = (origin, env) => {
  const allowed = env.APP_ORIGIN || "";
  const ok = origin && (origin === allowed || origin === "http://localhost:8788");
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-App-Access-Code",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
};
function json(data, status, headers) {
  return new Response(JSON.stringify(data), {status, headers:{...headers,"Content-Type":"application/json; charset=utf-8"}});
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin, env);
    if (request.method === "OPTIONS") return new Response(null,{status:204,headers});
    if (!env.KLING_API_KEY || !env.APP_ACCESS_CODE || !env.APP_ORIGIN) return json({error:"Worker setup incomplete. Configure KLING_API_KEY, APP_ACCESS_CODE and APP_ORIGIN secrets/variables."},503,headers);
    if (origin !== env.APP_ORIGIN && origin !== "http://localhost:8788") return json({error:"Origin not allowed."},403,headers);
    if (request.headers.get("X-App-Access-Code") !== env.APP_ACCESS_CODE) return json({error:"Incorrect app access code."},401,headers);
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/api/health") return json({ok:true,provider:"kling-4.5-preview"},200,headers);
    if (request.method === "POST" && url.pathname === "/api/video") {
      let body; try { body = await request.json(); } catch { return json({error:"Invalid JSON."},400,headers); }
      const prompt = String(body.prompt || "").trim();
      const duration = Number(body.duration || 5);
      const resolution = body.resolution === "1080p" ? "1080p" : "480p";
      const aspect = ["9:16","16:9","1:1","3:4","4:3","21:9"].includes(body.aspect_ratio) ? body.aspect_ratio : "9:16";
      if (!prompt || prompt.length > 52000) return json({error:"Prompt is required and must be 52,000 characters or fewer."},400,headers);
      if (!Number.isInteger(duration) || duration < 5 || duration > 45) return json({error:"Duration must be a whole number from 5 to 45 seconds."},400,headers);
      const upstream = await fetch("https://api-singapore.klingai.com/text-to-video/kling-4.5-preview",{
        method:"POST",
        headers:{"Authorization":"Bearer "+env.KLING_API_KEY,"Content-Type":"application/json"},
        body:JSON.stringify({prompt,settings:{duration,resolution,aspect_ratio:aspect},options:{watermark_info:{enabled:false}}})
      });
      const data = await upstream.json().catch(()=>({message:"Non-JSON response from Kling."}));
      return json(data,upstream.status,headers);
    }
    if (request.method === "GET" && url.pathname.startsWith("/api/video/")) {
      const id = url.pathname.slice("/api/video/".length);
      if (!/^[A-Za-z0-9_-]{5,100}$/.test(id)) return json({error:"Invalid task ID."},400,headers);
      const upstream = await fetch("https://api-singapore.klingai.com/tasks?task_ids="+encodeURIComponent(id),{
        headers:{"Authorization":"Bearer "+env.KLING_API_KEY,"Content-Type":"application/json"}
      });
      const data = await upstream.json().catch(()=>({message:"Non-JSON response from Kling."}));
      return json(data,upstream.status,headers);
    }
    return json({error:"Not found. Use POST /api/video or GET /api/video/:taskId."},404,headers);
  }
};
