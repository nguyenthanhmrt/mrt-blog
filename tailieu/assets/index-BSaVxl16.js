const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-0J8imhSq.js","assets/jszip.min-BVE94Fbg.js","assets/jszip.min-BFsA_Gzm.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))e(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&e(c)}).observe(document,{childList:!0,subtree:!0});function i(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(s){if(s.ep)return;s.ep=!0;const a=i(s);fetch(s.href,a)}})();const Y="mrt_tailieu_access_token",Z="mrt_tailieu_refresh_token",yt="mrt_tailieu_api_base",vt="mrt_tailieu_auth_mode";class ot extends Error{status;code;constructor(t,i,e){super(i==="DRIVE_REAUTH_REQUIRED"?`DRIVE_REAUTH_REQUIRED: ${e}`:e),this.name="ApiError",this.status=t,this.code=i}}function At(){try{const t=localStorage.getItem(yt);if(t&&/^https?:\/\//i.test(t.trim()))return t.trim().replace(/\/+$/,"")}catch{}return"https://mrt-tailieu-api.tiktoknguyenthanh952.workers.dev".replace(/\/+$/,"")}function Pt(){try{const t=localStorage.getItem(vt);if(t==="token"||t==="cookie")return t}catch{}return"token"==="token"?"token":"cookie"}class Mt{baseUrl;authMode;fetcher;reauthListeners=new Set;refreshPromise=null;constructor(t={}){this.baseUrl=(t.baseUrl??At()).replace(/\/+$/,""),this.authMode=t.authMode??Pt(),this.fetcher=t.fetcher??((i,e)=>fetch(i,e))}getBaseUrl(){return this.baseUrl}getAuthMode(){return this.authMode}configure(t,i){const e=t.trim();if(!/^https?:\/\//i.test(e))throw new Error("URL Worker API phải bắt đầu bằng http:// hoặc https://");this.baseUrl=e.replace(/\/+$/,""),i&&(this.authMode=i);try{localStorage.setItem(yt,this.baseUrl),i&&localStorage.setItem(vt,i)}catch{}}setTokens(t,i){try{localStorage.setItem(Y,t),localStorage.setItem(Z,i)}catch{}}clearTokens(){try{localStorage.removeItem(Y),localStorage.removeItem(Z)}catch{}}getAccessToken(){try{return localStorage.getItem(Y)}catch{return null}}getRefreshToken(){try{return localStorage.getItem(Z)}catch{return null}}onReauthRequired(t){return this.reauthListeners.add(t),()=>this.reauthListeners.delete(t)}notifyReauthRequired(){for(const t of this.reauthListeners)try{t()}catch{}}getAuthStartUrl(t="#/docs"){const i=new URLSearchParams({return:t});return`${this.baseUrl}/api/auth/start?${i.toString()}`}handleTokenCallback(t){const i=new URLSearchParams(t),e=i.get("access_token"),s=i.get("refresh_token"),a=i.get("return")||"#/docs",c=a.startsWith("#/")?a:"#/docs";return e&&s?(this.authMode="token",this.configure(this.baseUrl,"token"),this.setTokens(e,s),{ok:!0,returnPath:c}):{ok:!1,returnPath:"#/docs"}}async tryRefreshSession(){return this.refreshPromise?this.refreshPromise:(this.refreshPromise=(async()=>{try{if(this.authMode==="token"){const i=this.getRefreshToken();if(!i)return!1;const e=await this.fetcher(`${this.baseUrl}/api/auth/refresh`,{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify({refreshToken:i})});if(!e.ok)return!1;const s=await e.json();return s.accessToken&&s.refreshToken?(this.setTokens(s.accessToken,s.refreshToken),!0):!1}return(await this.fetcher(`${this.baseUrl}/api/auth/refresh`,{method:"POST",credentials:"include"})).ok}finally{this.refreshPromise=null}})(),this.refreshPromise)}async request(t,i={},e=!0){const s=new Headers(i.headers);if(i.body&&!s.has("Content-Type")&&s.set("Content-Type","application/json"),this.authMode==="token"){const y=this.getAccessToken();y&&s.set("Authorization",`Bearer ${y}`)}const a=await this.fetcher(`${this.baseUrl}${t}`,{...i,headers:s,credentials:this.authMode==="cookie"?"include":"omit"});if(a.ok)return await a.json();let c={};try{c=await a.json()}catch{c={}}const r=c.code??"INTERNAL_ERROR",f=c.message??`Lỗi kết nối API (HTTP ${a.status})`;if(a.status===401&&r==="DRIVE_REAUTH_REQUIRED")throw this.notifyReauthRequired(),new ot(401,"DRIVE_REAUTH_REQUIRED",f);if(a.status===401&&r==="UNAUTHORIZED"&&e&&await this.tryRefreshSession())return this.request(t,i,!1);throw new ot(a.status,r,f)}async getMe(){const t=await this.request("/api/auth/me",{method:"GET"});return t.authMode&&t.authMode!==this.authMode&&(this.configure(this.baseUrl,t.authMode),!t.authenticated&&t.authMode==="token"&&this.getAccessToken())?this.request("/api/auth/me",{method:"GET"}):(t.authenticated&&t.driveTokenStatus==="expired"&&this.notifyReauthRequired(),t)}async logout(){try{await this.request("/api/auth/logout",{method:"POST"},!1)}finally{this.clearTokens()}}async getDriveAccessToken(){return(await this.request("/api/auth/drive-token",{method:"POST"})).accessToken}async searchDocs(t={}){const i=new URLSearchParams;t.q&&i.set("q",t.q),t.categoryId&&i.set("categoryId",t.categoryId),t.tag&&i.set("tag",t.tag),t.mimeGroup&&t.mimeGroup!=="all"&&i.set("mimeGroup",t.mimeGroup),t.status&&i.set("status",t.status),t.starredOnly&&i.set("starredOnly","1"),t.privateOnly&&i.set("privateOnly","1"),t.folderId&&i.set("folderId",t.folderId),t.dateFrom&&i.set("dateFrom",t.dateFrom),t.dateTo&&i.set("dateTo",t.dateTo),t.limit&&i.set("limit",String(t.limit)),t.offset&&i.set("offset",String(t.offset));const e=i.toString();return this.request(`/api/docs${e?`?${e}`:""}`)}async getDoc(t){return(await this.request(`/api/docs/${encodeURIComponent(t)}`)).document}async updateDocMetadata(t,i){return(await this.request(`/api/docs/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(i)})).document}async submitExtractedText(t,i){return(await this.request(`/api/docs/${encodeURIComponent(t)}/extract-text`,{method:"POST",body:JSON.stringify(i)})).document}async analyzeDoc(t){return(await this.request(`/api/docs/${encodeURIComponent(t)}/analyze`,{method:"POST"})).document}async translateDoc(t,i=!1){return this.request(`/api/docs/${encodeURIComponent(t)}/translate${i?"?force=1":""}`,{method:"POST"})}async listFolders(){return(await this.request("/api/folders")).folders}async saveFolder(t){return(await this.request("/api/folders",{method:"POST",body:JSON.stringify(t)})).folder}async updateFolder(t,i){return(await this.request(`/api/folders/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(i)})).folder}async deleteFolder(t){await this.request(`/api/folders/${encodeURIComponent(t)}`,{method:"DELETE"})}async browseDriveFolders(t="root"){return(await this.request(`/api/drive/browse?parentId=${encodeURIComponent(t)}`)).folders}async scanFolders(t){return this.request("/api/sync/scan",{method:"POST",body:JSON.stringify(t?{folderId:t}:{})})}async initUpload(t){return this.request("/api/upload/init",{method:"POST",body:JSON.stringify(t)})}async completeUpload(t){return(await this.request("/api/upload/complete",{method:"POST",body:JSON.stringify(t)})).document}async listCategories(){return(await this.request("/api/categories")).categories}async saveCategory(t){return(await this.request("/api/categories",{method:"POST",body:JSON.stringify(t)})).category}async deleteCategory(t){await this.request(`/api/categories/${encodeURIComponent(t)}`,{method:"DELETE"})}async getQueueStatus(){return this.request("/api/queue/status")}async runQueueBatch(t=3){return this.request("/api/queue/process",{method:"POST",body:JSON.stringify({maxItems:t})})}async exportBackup(){return this.request("/api/backup/export",{method:"POST"})}async restoreBackup(t){return this.request("/api/backup/restore",{method:"POST",body:JSON.stringify(t?{payload:t}:{})})}}const bt="mrt_tailieu_theme",tt=["light","dark","oled"],Rt={light:"#f6f7fb",dark:"#0b0f17",oled:"#000000"},Dt={light:"Sáng",dark:"Tối",oled:"OLED"};let F="dark";function Ct(n){return n==="light"||n==="dark"||n==="oled"}function wt(n){document.documentElement.setAttribute("data-theme",n);const t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",Rt[n])}function Ot(){let n=null;try{n=localStorage.getItem(bt)}catch{n=null}return F=Ct(n)?n:"dark",wt(F),F}function Ut(n){F=n,wt(n);try{localStorage.setItem(bt,n)}catch{}return F}function Vt(){const n=tt.indexOf(F),t=tt[(n+1)%tt.length];return Ut(t)}function ct(n=F){return Dt[n]}function d(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function lt(n,t){t.innerHTML=`
    <div class="reauth-banner" role="alert">
      <div>
        <strong>Phiên Google Drive đã hết hạn</strong> — Chỉ mục D1 và ghi chú vẫn nguyên vẹn 100%.
        Bấm kết nối lại để tiếp tục quét và mở file Drive.
      </div>
      <a class="btn btn-primary btn-sm" href="${d(n.getAuthStartUrl(window.location.hash||"#/docs"))}">
        Kết nối lại Google Drive (1 chạm)
      </a>
    </div>
  `}function et(n,t,i,e){const s=t.getBaseUrl(),a=t.getAuthMode();n.innerHTML=`
    <div class="login-page">
      <div class="login-card">
        <div class="brand">
          <span class="brand-badge">TL</span>
          <span>MRT Tài Liệu</span>
        </div>
        <h1 class="login-title">Kho Tài Liệu Cá Nhân Riêng Tư</h1>
        <p class="login-sub">
          Lưu trữ gốc trên Google Drive • Chỉ tài khoản chủ sở hữu (<code>OWNER_EMAIL</code>) mới có quyền truy cập.
        </p>

        ${i?`<div class="reauth-banner" style="border-radius:10px;margin-bottom:16px">${d(i)}</div>`:""}

        <ul class="feature-list">
          <li><span>🔒</span><span>Quyền Drive chỉ đọc thư mục cũ + upload riêng vào <code>MRT-TaiLieu/Inbox</code>.</span></li>
          <li><span>🛡️</span><span><strong>Vùng Riêng Tư:</strong> giấy tờ mật không bao giờ được gửi lên AI.</span></li>
          <li><span>⚡</span><span>Tìm tiếng Việt có dấu & không dấu tức thì, dịch cache & đọc TTS giọng nữ VN.</span></li>
        </ul>

        <a
          id="btn-google-login"
          class="btn btn-primary"
          style="width:100%;padding:12px 16px;font-size:15px"
          href="${d(t.getAuthStartUrl("#/docs"))}"
        >
          Đăng nhập bằng Google Drive chủ sở hữu
        </a>

        <details style="margin-top:18px">
          <summary class="muted" style="cursor:pointer">Cấu hình địa chỉ Worker API & Chế độ phiên</summary>
          <div style="display:grid;gap:10px;margin-top:12px">
            <label class="muted">
              Worker API URL
              <input id="cfg-api-base" class="input" type="url" value="${d(s)}" placeholder="https://tailieu-api.nguyenthanhazt.tech" />
            </label>
            <label class="muted">
              Chế độ xác thực (AUTH_MODE)
              <select id="cfg-auth-mode" class="select">
                <option value="cookie" ${a==="cookie"?"selected":""}>cookie (Custom Domain cùng tên miền)</option>
                <option value="token" ${a==="token"?"selected":""}>token (PKCE + workers.dev)</option>
              </select>
            </label>
            <button id="btn-save-api-cfg" class="btn btn-sm" type="button">Lưu cấu hình API</button>
            <div id="cfg-api-status" class="muted" aria-live="polite"></div>
          </div>
        </details>
      </div>
    </div>
  `,n.querySelector("#btn-save-api-cfg")?.addEventListener("click",async()=>{const c=n.querySelector("#cfg-api-base")?.value??"",r=n.querySelector("#cfg-auth-mode")?.value??"cookie",f=n.querySelector("#cfg-api-status"),y=h=>{f&&(f.textContent=h)};try{t.configure(c.trim(),r)}catch(h){y(h instanceof Error?h.message:"URL Worker API phải bắt đầu bằng http:// hoặc https://");return}const v=n.querySelector("#btn-google-login");v&&(v.href=t.getAuthStartUrl("#/docs")),y("Đã lưu cấu hình API. Đang kiểm tra kết nối...");try{(await t.getMe()).authenticated?(y("Đã lưu cấu hình API — Kết nối thành công!"),e&&await e()):y("Đã lưu cấu hình API — Kết nối Worker OK. Bạn có thể đăng nhập.")}catch(h){y(`Đã lưu cấu hình API nhưng chưa kết nối được Worker (${h instanceof Error?h.message:"lỗi kết nối"}).`)}})}const Nt="modulepreload",Ht=function(n){return"/tailieu/"+n},dt={},Q=function(t,i,e){let s=Promise.resolve();if(i&&i.length>0){let c=function(y){return Promise.all(y.map(v=>Promise.resolve(v).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),f=r?.nonce||r?.getAttribute("nonce");s=c(i.map(y=>{if(y=Ht(y),y in dt)return;dt[y]=!0;const v=y.endsWith(".css"),h=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${h}`))return;const b=document.createElement("link");if(b.rel=v?"stylesheet":Nt,v||(b.as="script"),b.crossOrigin="",b.href=y,f&&b.setAttribute("nonce",f),document.head.appendChild(b),v)return new Promise((g,m)=>{b.addEventListener("load",g),b.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${y}`)))})}))}function a(c){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=c,window.dispatchEvent(r),!r.defaultPrevented)throw c}return s.then(c=>{for(const r of c||[])r.status==="rejected"&&a(r.reason);return t().catch(a)})},Kt=1e5;function G(n,t=Kt){return!n||t<=0?"":n.length<=t?n:n.slice(0,t)}const Bt="/tailieu/assets/pdf.worker.min-yatZIOMy.mjs";let ut=!1;async function xt(){const n=await Q(()=>import("./pdf-C-olXVQ4.js"),[]);return ut||(n.GlobalWorkerOptions.workerSrc=Bt,ut=!0),n}const Ft="application/vnd.openxmlformats-officedocument.wordprocessingml.document",jt="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",Gt="application/vnd.ms-excel",zt="application/vnd.openxmlformats-officedocument.presentationml.presentation";async function kt(n){return typeof n.arrayBuffer=="function"?n.arrayBuffer():new Promise((t,i)=>{const e=new FileReader;e.onload=()=>t(e.result),e.onerror=()=>i(e.error??new Error("Không thể đọc dữ liệu file")),e.readAsArrayBuffer(n)})}async function Wt(n){if(typeof n.text=="function")return n.text();const t=await kt(n);return new TextDecoder("utf-8").decode(t)}function Qt(n){return n.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&")}function ht(n){const t=n.match(/slide(\d+)\.xml$/i);return t?Number(t[1]):999999}async function Jt(n,t){try{const i=await Q(()=>import("./index-0J8imhSq.js").then(a=>a.i),__vite__mapDeps([0,1])),s=await(i.default??i).extractRawText({arrayBuffer:n});return{text:G((s.value||"").trim())}}catch(i){const e=i instanceof Error?i.message:"";throw new Error(`Không thể đọc file Word "${t}" (file hỏng hoặc có mật khẩu)${e?`: ${e}`:""}`)}}async function Xt(n,t){try{const i=await Q(()=>import("./xlsx-DmfUrazE.js"),[]),e=i.read(n,{type:"array"}),s=[];for(const a of e.SheetNames){const c=e.Sheets[a];if(!c)continue;const r=i.utils.sheet_to_csv(c).trim();r&&s.push(`=== Trang tính: ${a} ===
${r}`)}return{text:G(s.join(`

`)),pageCount:e.SheetNames.length}}catch(i){const e=i instanceof Error?i.message:"";throw new Error(`Không thể đọc file Excel "${t}" (file hỏng hoặc có mật khẩu)${e?`: ${e}`:""}`)}}async function Yt(n,t){try{const i=await Q(()=>import("./jszip.min-BFsA_Gzm.js").then(r=>r.j),__vite__mapDeps([2,1])),s=await(i.default??i).loadAsync(n),a=Object.keys(s.files).filter(r=>/^ppt\/slides\/slide\d+\.xml$/i.test(r)).sort((r,f)=>ht(r)-ht(f)),c=[];for(let r=0;r<a.length;r++){const f=await s.files[a[r]].async("string"),v=Array.from(f.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)).map(h=>Qt(h[1])).join(" ").replace(/\s+/g," ").trim();v&&c.push(`[Slide ${r+1}] ${v}`)}return{text:G(c.join(`

`)),pageCount:a.length||1}}catch(i){const e=i instanceof Error?i.message:"";throw new Error(`Không thể đọc file PowerPoint "${t}" (file hỏng hoặc có mật khẩu)${e?`: ${e}`:""}`)}}async function Zt(n,t){try{const s=await(await xt()).getDocument({data:new Uint8Array(n),useWorkerFetch:!1,isEvalSupported:!1}).promise,a=[];let c=0;try{for(let r=1;r<=s.numPages;r++){const v=(await(await s.getPage(r)).getTextContent()).items.map(h=>"str"in h?h.str:"").join(" ").replace(/\s+/g," ").trim();if(v){const h=`[Trang ${r}]
${v}`;a.push(h),c+=h.length+2}if(c>=1e5)break}return{text:G(a.join(`

`)),pageCount:s.numPages}}finally{await s.destroy()}}catch(i){const e=i instanceof Error?i.name:"",s=i instanceof Error?i.message:"";throw e==="PasswordException"||/password/i.test(s)?new Error(`Không thể đọc file PDF "${t}": file đang được khóa mật khẩu.`):new Error(`Không thể đọc file PDF "${t}" (file hỏng hoặc không hỗ trợ)${s?`: ${s}`:""}`)}}async function St(n,t,i){const e=i.toLowerCase();if(t.startsWith("text/")||t==="application/json"||t==="application/xml"||e.endsWith(".txt")||e.endsWith(".md")||e.endsWith(".csv")||e.endsWith(".json")){const a=await Wt(n);return{text:G(a.trim()),pageCount:1}}const s=await kt(n);if(t===Ft||e.endsWith(".docx"))return Jt(s,i);if(t===jt||t===Gt||e.endsWith(".xlsx")||e.endsWith(".xls"))return Xt(s,i);if(t===zt||e.endsWith(".pptx"))return Yt(s,i);if(t==="application/pdf"||e.endsWith(".pdf"))return Zt(s,i);throw new Error(`Không thể đọc file "${i}": định dạng ${t||"không xác định"} chưa hỗ trợ trích xuất trên trình duyệt (vẫn tìm được theo tên file).`)}async function te(n,t,i={}){const e=i.fetcher??((y,v)=>fetch(y,v)),a=(await n.searchDocs({status:"needs_client_extract",limit:50})).items;if(a.length===0)return{succeeded:0,failed:0};const c=await n.getDriveAccessToken();let r=0,f=0;for(let y=0;y<a.length&&!i.signal?.aborted;y++){const v=a[y];t?.({current:y+1,total:a.length,fileName:v.original_name,succeeded:r,failed:f});const h=await e(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(v.drive_file_id)}?alt=media`,{headers:{Authorization:`Bearer ${c}`},signal:i.signal});if(h.status===401)throw new Error("DRIVE_REAUTH_REQUIRED: Phiên truy cập Google Drive đã hết hạn giữa quá trình trích xuất.");try{if(!h.ok)throw new Error(`Không thể tải file "${v.original_name}" từ Google Drive (HTTP ${h.status}).`);const b=await h.blob(),g=await St(b,v.mime_type,v.original_name);await n.submitExtractedText(v.id,{text:g.text,pageCount:g.pageCount}),r++}catch(b){f++;const g=b instanceof Error?b.message:`Không thể đọc file "${v.original_name}".`;try{await n.submitExtractedText(v.id,{error:g})}catch{}}}return{succeeded:r,failed:f}}function ee(n){return d(n||"").replace(/&lt;mark&gt;/g,"<mark>").replace(/&lt;\/mark&gt;/g,"</mark>")}const pt={".md":"text/markdown",".markdown":"text/markdown",".txt":"text/plain",".csv":"text/csv",".json":"application/json",".pdf":"application/pdf",".docx":"application/vnd.openxmlformats-officedocument.wordprocessingml.document",".xlsx":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",".xls":"application/vnd.ms-excel",".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation"};function ne(n,t){const i=(t??"").trim();if(i)return i;const e=n.toLowerCase().match(/(\.[a-z0-9]+)$/);return e&&e[1]in pt?pt[e[1]]:"application/octet-stream"}function gt(n){return!n||n<=0?"—":n<1024?`${n} B`:n<1024*1024?`${(n/1024).toFixed(1)} KB`:`${(n/(1024*1024)).toFixed(1)} MB`}function mt(n){if(n.ai_opt_out===1||n.folder_privacy_blocked||n.status==="private_indexed")return'<span class="pill pill-private">🛡️ Vùng Riêng Tư</span>';switch(n.status){case"ready":return'<span class="pill pill-ready">✓ Đã phân tích AI</span>';case"queued_ai":return'<span class="pill pill-queue">⏳ Chờ AI</span>';case"needs_client_extract":return'<span class="pill pill-queue">📄 Cần trích xuất</span>';case"error":return'<span class="pill pill-error">⚠️ Lỗi đọc</span>';default:return'<span class="pill">Chỉ mục tên</span>'}}async function ie(n,t,i){const e={q:"",categoryId:"",mimeGroup:"all",statusFilter:"",starredOnly:!1,privateOnly:!1,viewMode:"cards",items:[],total:0,categories:[],queueStatus:null,aiLoopRunning:!1,busyMessage:""};let s,a=!1;n.innerHTML=`
    <div class="workspace-grid">
      <aside class="sidebar" id="workspace-sidebar">
        <div class="row-between" style="margin-bottom:-4px">
          <strong style="font-size:13.5px">Điều hướng & Lọc</strong>
          <button class="btn btn-sm" type="button" id="btn-close-mobile-sidebar" style="display:none">✕ Đóng</button>
        </div>
        <div style="display:grid;gap:8px">
          <button class="btn btn-primary" type="button" id="btn-upload-trigger">+ Tải lên tài liệu</button>
          <button class="btn" type="button" id="btn-camera-ocr">📷 Chụp ảnh OCR</button>
          <button class="btn" type="button" id="btn-scan-drive">🔄 Quét thư mục Drive</button>
          <input id="file-upload-input" type="file" multiple hidden />
          <input id="camera-ocr-input" type="file" accept="image/*" capture="environment" hidden />
        </div>

        <div>
          <div class="sidebar-section-title">Bộ lọc nhanh</div>
          <ul class="nav-list" id="smart-filter-list">
            <li><button class="nav-item active" data-filter="all"><span>📚 Tất cả tài liệu</span></button></li>
            <li><button class="nav-item" data-filter="starred"><span>⭐ Đã gắn sao</span></button></li>
            <li><button class="nav-item" data-filter="private"><span>🛡️ Vùng Riêng Tư</span></button></li>
            <li><button class="nav-item" data-filter="queued"><span>⏳ Chờ phân tích AI</span></button></li>
            <li><button class="nav-item" data-filter="extract"><span>📄 Cần trích Office/PDF</span></button></li>
            <li><button class="nav-item" data-filter="error"><span>⚠️ Cần kiểm tra lỗi</span></button></li>
          </ul>
        </div>

        <div>
          <div class="sidebar-section-title">Danh mục</div>
          <ul class="nav-list" id="category-nav-list"></ul>
        </div>
      </aside>

      <main class="main-pane">
        <div class="search-toolbar">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input
              id="global-search-input"
              class="input"
              type="search"
              placeholder="Tìm tiếng Việt có dấu hoặc không dấu (vd: hop dong thue nha)..."
              autocomplete="off"
            />
            <span class="search-kbd">Ctrl+K</span>
          </div>
          <select id="mime-filter-select" class="select" style="width:auto;min-width:150px">
            <option value="all">Tất cả định dạng</option>
            <option value="pdf">PDF</option>
            <option value="office">Office (Word/Excel/PPT)</option>
            <option value="image">Ảnh / Scan OCR</option>
            <option value="google">Google Docs / Sheets</option>
            <option value="text">Văn bản / Markdown</option>
          </select>
          <button class="btn btn-sm" type="button" id="btn-view-mode">Chế độ: Thẻ</button>
        </div>

        <div id="queue-ribbon-slot"></div>
        <div id="workspace-notice" class="muted" style="min-height:18px"></div>
        <div id="docs-list-slot"></div>
      </main>
    </div>
  `;const c=n.querySelector("#global-search-input"),r=n.querySelector("#mime-filter-select"),f=n.querySelector("#category-nav-list"),y=n.querySelector("#queue-ribbon-slot"),v=n.querySelector("#workspace-notice"),h=n.querySelector("#docs-list-slot"),b=n.querySelector("#btn-view-mode"),g=u=>{e.busyMessage=u,v.textContent=u},m=()=>{f.innerHTML=e.categories.map(u=>`
          <li>
            <button class="nav-item ${e.categoryId===u.id?"active":""}" data-cat-id="${d(u.id)}">
              <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${d(u.color)};margin-right:8px"></span>${d(u.name)}</span>
            </button>
          </li>
        `).join(""),f.querySelectorAll("[data-cat-id]").forEach(u=>{u.addEventListener("click",()=>{const o=u.dataset.catId||"";e.categoryId=e.categoryId===o?"":o,n.querySelector("#workspace-sidebar")?.classList.remove("mobile-open"),m(),w()})})},l=()=>{const u=e.queueStatus;if(!u){y.innerHTML="";return}y.innerHTML=`
      <div class="queue-ribbon">
        <div>
          <strong>Kho:</strong> ${u.ready} sẵn sàng • ${u.queuedAi} chờ AI • ${u.needsClientExtract} chờ trích Office/PDF • ${u.privateIndexed} Riêng tư
          <span class="muted" style="margin-left:8px">(AI hôm nay: ${u.dailyAiQuotaUsed}/${u.dailyAiQuotaLimit})</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${u.needsClientExtract>0?`<button class="btn btn-sm" type="button" id="btn-run-client-extract">Trích xuất Office/PDF lớn (${u.needsClientExtract})</button>`:""}
          ${u.queuedAi>0||e.aiLoopRunning?`<button class="btn btn-sm btn-primary" type="button" id="btn-toggle-ai-queue">${e.aiLoopRunning?"⏸ Tạm dừng hàng đợi AI":`▶ Phân tích AI (${u.queuedAi})`}</button>`:""}
        </div>
      </div>
    `,y.querySelector("#btn-run-client-extract")?.addEventListener("click",async()=>{g("Đang trích xuất nội dung Office / PDF lớn trực tiếp trên trình duyệt...");try{const o=await te(t,x=>{g(`Đang trích xuất ${x.current}/${x.total}: ${x.fileName} (Thành công: ${x.succeeded}, Lỗi: ${x.failed})`)});g(`Hoàn tất trích xuất phía trình duyệt: ${o.succeeded} thành công, ${o.failed} lỗi.`),await I()}catch(o){g(o instanceof Error?o.message:"Lỗi trích xuất file.")}}),y.querySelector("#btn-toggle-ai-queue")?.addEventListener("click",async()=>{if(e.aiLoopRunning){a=!0,e.aiLoopRunning=!1,l(),g("Đã tạm dừng hàng đợi phân tích AI.");return}a=!1,e.aiLoopRunning=!0,l();let o=0;try{for(;!a;){g(`Đang chạy lô phân tích AI Gemini... (đã xong ${o} tài liệu)`);const x=await t.runQueueBatch(3);if(o+=x.processed,await I(),x.rateLimited){g("Gemini tạm giới hạn (429). Tài liệu vẫn được giữ an toàn trong hàng đợi.");break}if(x.quotaExhausted){g("Đã chạm ngân sách AI trong ngày. Hôm sau hoặc khi nâng hạn mức sẽ chạy tiếp.");break}if(x.remaining===0||x.processed===0){g(`Hoàn tất phân tích AI (${o} tài liệu).`);break}}}catch(x){g(x instanceof Error?x.message:"Lỗi khi chạy hàng đợi AI.")}finally{e.aiLoopRunning=!1,l()}})},k=()=>{const u=new Map(e.categories.map(o=>[o.id,o]));if(e.items.length===0){h.innerHTML=`
        <div class="card" style="text-align:center;padding:36px 20px">
          <p style="margin:0;font-weight:600">Chưa có tài liệu nào khớp bộ lọc</p>
          <p class="muted" style="margin:0">
            Hãy vào <strong>Cài đặt</strong> chọn thư mục Google Drive cần theo dõi rồi bấm <strong>Quét thư mục Drive</strong>, hoặc tải lên tài liệu đầu tiên.
          </p>
        </div>
      `;return}e.viewMode==="table"?h.innerHTML=`
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead>
              <tr>
                <th>Tài liệu</th>
                <th>Danh mục</th>
                <th>Trạng thái</th>
                <th>Kích thước</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${e.items.map(o=>{const x=o.category_id?u.get(o.category_id):null;return`
                    <tr data-open-id="${d(o.id)}">
                      <td>
                        <strong>${d(o.display_title)}</strong>
                        <div class="muted">${d(o.drive_path||o.original_name)}</div>
                      </td>
                      <td>${d(x?.name??"Khác")}</td>
                      <td>${mt(o)}</td>
                      <td>${gt(o.file_size)}</td>
                      <td>
                        <button class="btn btn-sm" type="button" data-star-id="${d(o.id)}">${o.is_starred?"⭐":"☆"}</button>
                      </td>
                    </tr>
                  `}).join("")}
            </tbody>
          </table>
        </div>
      `:h.innerHTML=`
        <div class="doc-grid">
          ${e.items.map(o=>{const x=o.category_id?u.get(o.category_id):null,S=o.ai_opt_out===1||o.folder_privacy_blocked||o.status==="private_indexed";return`
                <article class="doc-card" data-open-id="${d(o.id)}">
                  <div class="row-between">
                    ${mt(o)}
                    <button class="btn btn-sm" type="button" data-star-id="${d(o.id)}" title="Gắn sao">${o.is_starred?"⭐":"☆"}</button>
                  </div>
                  <h3 class="doc-card-title">${d(o.display_title)}</h3>
                  <p class="doc-snippet">${ee(o.snippet)}</p>
                  <div class="doc-meta-row">
                    <span>${d(x?.name??"Khác")}</span>
                    <span>•</span>
                    <span>${gt(o.file_size)}</span>
                    ${o.doc_date?`<span>• ${d(o.doc_date)}</span>`:""}
                  </div>
                  ${o.tags.length>0?`<div class="doc-meta-row">${o.tags.slice(0,4).map($=>`<span class="pill">#${d($)}</span>`).join("")}</div>`:""}
                  ${o.status==="queued_ai"&&!S?`<div style="margin-top:4px"><button class="btn btn-sm" type="button" data-analyze-id="${d(o.id)}">⚡ Phân tích AI ngay</button></div>`:""}
                </article>
              `}).join("")}
        </div>
      `,h.querySelectorAll("[data-open-id]").forEach(o=>{o.addEventListener("click",x=>{if(x.target.closest("button"))return;const $=o.dataset.openId;$&&i($)})}),h.querySelectorAll("[data-star-id]").forEach(o=>{o.addEventListener("click",async x=>{x.stopPropagation();const S=o.dataset.starId,$=e.items.find(_=>_.id===S);if($)try{await t.updateDocMetadata(S,{is_starred:$.is_starred!==1}),await w()}catch(_){g(_ instanceof Error?_.message:"Không thể cập nhật trạng thái gắn sao.")}})}),h.querySelectorAll("[data-analyze-id]").forEach(o=>{o.addEventListener("click",async x=>{x.stopPropagation();const S=o.dataset.analyzeId;o.disabled=!0,o.textContent="Đang phân tích...";try{await t.analyzeDoc(S),g("Đã hoàn tất phân tích AI cho tài liệu."),await I()}catch($){g($ instanceof Error?$.message:"Không thể phân tích tài liệu."),o.disabled=!1,o.textContent="⚡ Phân tích AI ngay"}})})},w=async()=>{try{const u=await t.searchDocs({q:e.q||void 0,categoryId:e.categoryId||void 0,mimeGroup:e.mimeGroup,status:e.statusFilter||void 0,starredOnly:e.starredOnly||void 0,privateOnly:e.privateOnly||void 0,limit:40});e.items=u.items,e.total=u.total,k()}catch(u){g(u instanceof Error?u.message:"Không tải được danh sách tài liệu.")}},I=async()=>{const[u,o]=await Promise.all([t.listCategories().catch(()=>e.categories),t.getQueueStatus().catch(()=>e.queueStatus)]);e.categories=u,e.queueStatus=o,m(),l(),await w()},D=async u=>{if(!(!u||u.length===0)){for(const o of Array.from(u)){g(`Đang tải lên Google Drive: ${o.name}...`);try{const x=ne(o.name,o.type),{uploadUrl:S,targetFolderId:$}=await t.initUpload({name:o.name,mimeType:x}),_=await fetch(S,{method:"PUT",headers:{"Content-Type":x},body:o});if(!_.ok)throw new Error(`Upload Drive thất bại (HTTP ${_.status})`);const P=await _.json(),N=await t.completeUpload({driveFileId:P.id,name:P.name||o.name,mimeType:P.mimeType||x,fileSize:Number(P.size??o.size)||o.size,parentId:$,webViewLink:P.webViewLink,modifiedTime:P.modifiedTime,md5Checksum:P.md5Checksum});if(N.status==="needs_client_extract"){g(`Đang trích xuất nội dung ${o.name} trên trình duyệt...`);try{const U=await St(o,x,o.name);await t.submitExtractedText(N.id,U)}catch(U){await t.submitExtractedText(N.id,{error:U instanceof Error?U.message:`Không thể đọc file "${o.name}".`})}}g(`Đã tải lên thành công: ${o.name}`)}catch(x){g(x instanceof Error?x.message:`Lỗi tải lên ${o.name}`)}}await I()}},R=n.querySelector("#file-upload-input"),C=n.querySelector("#camera-ocr-input");n.querySelector("#btn-upload-trigger")?.addEventListener("click",()=>R.click()),n.querySelector("#btn-camera-ocr")?.addEventListener("click",()=>C.click()),R.addEventListener("change",()=>{D(R.files),R.value=""}),C.addEventListener("change",()=>{D(C.files),C.value=""}),n.querySelector("#btn-scan-drive")?.addEventListener("click",async()=>{g("Đang quét nhanh tên file & thư mục trên Google Drive...");try{const u=await t.scanFolders();g(`Quét xong ${u.scanned} tài liệu (${u.queuedAi} chờ AI, ${u.needsClientExtract} cần trích Office/PDF, ${u.privateIndexed} Vùng Riêng Tư).`),await I()}catch(u){g(u instanceof Error?u.message:"Lỗi quét Google Drive.")}}),c.addEventListener("input",()=>{clearTimeout(s),s=setTimeout(()=>{e.q=c.value.trim(),w()},200)});const A=u=>{(u.ctrlKey||u.metaKey)&&u.key.toLowerCase()==="k"&&(u.preventDefault(),c.focus(),c.select())};return window.addEventListener("keydown",A),r.addEventListener("change",()=>{e.mimeGroup=r.value,w()}),b.addEventListener("click",()=>{e.viewMode=e.viewMode==="cards"?"table":"cards",b.textContent=`Chế độ: ${e.viewMode==="cards"?"Thẻ":"Bảng"}`,k()}),n.querySelector("#btn-close-mobile-sidebar")?.addEventListener("click",()=>{n.querySelector("#workspace-sidebar")?.classList.remove("mobile-open")}),n.querySelectorAll("#smart-filter-list [data-filter]").forEach(u=>{u.addEventListener("click",()=>{n.querySelectorAll("#smart-filter-list .nav-item").forEach(x=>x.classList.remove("active")),u.classList.add("active"),n.querySelector("#workspace-sidebar")?.classList.remove("mobile-open");const o=u.dataset.filter;e.starredOnly=o==="starred",e.privateOnly=o==="private",e.statusFilter=o==="queued"?"queued_ai":o==="extract"?"needs_client_extract":o==="error"?"error":"",w()})}),await I(),()=>{a=!0,clearTimeout(s),window.removeEventListener("keydown",A)}}const ae=210,se=/\b(namminh|nam minh|microsoft an|vi-vn-x-(?:vid|vif)|male)\b/i;function Tt(n){const t=(n.lang||"").toLowerCase(),i=(n.name||"").toLowerCase();return t==="vi"||t.startsWith("vi-")||t.startsWith("vi_")||i.includes("vietnam")||i.includes("tiếng việt")}function re(n){if(!Tt(n))return-1;const t=n.name||"";return se.test(t)?-1:/hoaimy|hoài my/i.test(t)?100:/\blinh\b/i.test(t)?90:/google.*(tiếng việt|vietnamese)|vi-vn-x-(vie|vic|gft)/i.test(t)?80:/natural|online|neural|female|nữ/i.test(t)?70:50}function ft(n){let t=null,i=-1;for(const e of n){const s=re(e);s>i&&(i=s,t=e)}return t}function oe(n,t){const i=n.replace(/\s+/g," ").trim();if(!i)return[];if(i.length<=t)return[i];const e=[],s=i.split(" ");let a="";for(const c of s){if(c.length>t){a&&(e.push(a),a="");for(let f=0;f<c.length;f+=t)e.push(c.slice(f,f+t));continue}const r=a?`${a} ${c}`:c;r.length<=t?a=r:(a&&e.push(a),a=c)}return a&&e.push(a),e}function ce(n,t=220){const i=(n||"").replace(/\r\n/g,`
`).trim();if(!i)return[];const e=Math.max(40,Math.floor(t)),s=[],a=i.split(/\n+/);for(const r of a){const f=r.trim();if(!f)continue;const y=f.match(/[^.!?…;]+[.!?…;]*\s*/g)??[f];for(const v of y){const h=v.trim();h&&s.push(h)}}const c=[];for(const r of s)c.push(...oe(r,e));return c}class le{paragraphs=[];listeners=new Set;state={status:"idle",currentIndex:0,totalParagraphs:0,rate:1,voiceId:""};playToken=0;pauseTimer;pendingNext=null;activeVoice=null;getSynth(){return typeof window>"u"||!("speechSynthesis"in window)?null:window.speechSynthesis}getNativeVoices(){const t=this.getSynth();return t?t.getVoices()??[]:[]}listVoices(){const t=this.getNativeVoices(),i=ft(t),e=t.filter(a=>Tt(a));return(e.length>0?e:t).map(a=>({id:a.voiceURI||a.name,name:a.name,lang:a.lang,isFemalePreferred:i!==null&&(a.voiceURI||a.name)===(i.voiceURI||i.name)})).sort((a,c)=>Number(c.isFemalePreferred)-Number(a.isFemalePreferred))}getState(){return{...this.state}}onStateChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){const t=this.getState();for(const i of this.listeners)try{i(t)}catch{}}resolveSelectedVoice(){const t=this.getNativeVoices();if(this.state.voiceId){const e=t.find(s=>(s.voiceURI||s.name)===this.state.voiceId);if(e)return e}const i=ft(t);return i?(this.state.voiceId=i.voiceURI||i.name,i):null}setRate(t){const i=Math.min(2,Math.max(.8,Number(t)||1));this.state.rate=Number(i.toFixed(1)),this.emit()}setVoice(t){this.state.voiceId=t,this.emit()}speakParagraphs(t,i=0){const e=this.getSynth();if(!e){this.state.warning="Trình duyệt hiện tại không hỗ trợ Web Speech TTS.",this.state.status="idle",this.emit();return}if(this.paragraphs=t.map(c=>c.trim()).filter(Boolean),this.paragraphs.length===0){this.stop();return}const s=Math.min(Math.max(0,i),this.paragraphs.length-1),a=this.resolveSelectedVoice();this.activeVoice=a,this.pendingNext=null,this.state.warning=a?void 0:"Thiết bị chưa có giọng nữ Tiếng Việt (vi-VN); đang dùng giọng mặc định hệ thống.",this.state.totalParagraphs=this.paragraphs.length,this.state.currentIndex=s,this.state.status="playing",this.playToken++,clearTimeout(this.pauseTimer),this.pauseTimer=void 0,e.cancel(),this.emit(),this.speakParagraphAt(s,0,this.playToken,a)}scheduleNext(t,i,e,s){this.pendingNext={paragraphIdx:t,sentenceIdx:i,voice:s},clearTimeout(this.pauseTimer),this.pauseTimer=setTimeout(()=>{this.pauseTimer=void 0,!(e!==this.playToken||this.state.status!=="playing")&&(this.pendingNext=null,this.speakParagraphAt(t,i,e,s))},ae)}speakParagraphAt(t,i,e,s){if(e!==this.playToken||this.state.status!=="playing")return;if(t>=this.paragraphs.length){this.pendingNext=null,this.state.status="idle",this.emit();return}const a=this.getSynth();if(!a)return;const c=ce(this.paragraphs[t],220);if(i>=c.length){const f=t+1;if(f>=this.paragraphs.length){this.pendingNext=null,this.state.status="idle",this.emit();return}this.state.currentIndex=f,this.emit(),this.scheduleNext(f,0,e,s);return}const r=new SpeechSynthesisUtterance(c[i]);r.lang=s?.lang||"vi-VN",s&&(r.voice=s),r.rate=this.state.rate,r.onend=()=>{e===this.playToken&&this.scheduleNext(t,i+1,e,s)},r.onerror=()=>{e===this.playToken&&(this.pendingNext=null,this.state.status="idle",this.emit())},a.speak(r)}pause(){const t=this.getSynth();!t||this.state.status!=="playing"||(clearTimeout(this.pauseTimer),this.pauseTimer=void 0,t.pause(),this.state.status="paused",this.emit())}resume(){const t=this.getSynth();if(!(!t||this.state.status!=="paused")){if(this.state.status="playing",this.emit(),this.pendingNext){const i=this.pendingNext;this.pendingNext=null,this.speakParagraphAt(i.paragraphIdx,i.sentenceIdx,this.playToken,i.voice??this.activeVoice);return}t.resume()}}stop(){this.playToken++,this.pendingNext=null,clearTimeout(this.pauseTimer),this.pauseTimer=void 0,this.getSynth()?.cancel(),this.state.status="idle",this.emit()}jumpTo(t){if(this.paragraphs.length===0)return;const i=Math.min(Math.max(0,t),this.paragraphs.length-1);this.speakParagraphs(this.paragraphs,i)}}function nt(n){const t=(n||"").replace(/\r\n/g,`
`).trim();return t?t.split(/\n{2,}|\n/).map(i=>i.trim()).filter(Boolean):[]}function de(n){return typeof n=="string"&&/^https?:\/\//i.test(n.trim())}function ue(n){try{const t=JSON.parse(n||"{}");return t&&typeof t=="object"?t:{}}catch{return{}}}async function he(n,t,i){n.innerHTML='<div class="settings-wrap"><div class="card"><p class="muted">Đang tải tài liệu...</p></div></div>';let e,s=[];try{[e,s]=await Promise.all([t.getDoc(i),t.listCategories().catch(()=>[])])}catch(p){return n.innerHTML=`
      <div class="settings-wrap">
        <div class="card">
          <h2>Không mở được tài liệu</h2>
          <p class="muted">${d(p instanceof Error?p.message:"Lỗi không xác định")}</p>
          <a class="btn btn-sm" href="#/docs">← Quay lại kho tài liệu</a>
        </div>
      </div>
    `,()=>{}}const a=new le,c=new AbortController;let r=!1,f="summary",y="dark",v=16;const h=[1.5,1.7,2];let b=1.7,g=!!e.translated_vi_text,m=!1,l="full",k=1.15,w=1,I=1,D=1,R=0,C=null,A=null;const u=e.ai_opt_out===1||e.folder_privacy_blocked===!0,o=()=>{r||(r=!0,c.abort(),a.stop(),typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.onvoiceschanged=null),A&&typeof A.destroy=="function"&&(A.destroy(),A=null),C&&(URL.revokeObjectURL(C),C=null))};n.innerHTML=`
    <div style="padding:12px 20px 0;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <a class="btn btn-sm" href="#/docs">← Quay lại</a>
        <h1 id="reader-doc-title" style="margin:0;font-size:18px">${d(e.display_title)}</h1>
        ${u?'<span class="pill pill-private">🛡️ Vùng Riêng Tư (Cấm AI)</span>':""}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-sm" type="button" id="btn-reader-star">${e.is_starred?"⭐ Đã gắn sao":"☆ Gắn sao"}</button>
        ${de(e.drive_web_url)?`<a class="btn btn-sm btn-primary" href="${d(e.drive_web_url.trim())}" target="_blank" rel="noopener noreferrer">Mở trên Google Drive ↗</a>`:""}
      </div>
    </div>

    <div class="reader-layout">
      <section class="reader-panel" id="original-pane">
        <div class="row-between">
          <strong>Tài liệu gốc (${d(e.original_name)})</strong>
          <div id="original-controls" style="display:flex;gap:6px;flex-wrap:wrap"></div>
        </div>
        <div id="original-viewer" style="flex:1;min-height:320px;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;background:var(--surface-2);border-radius:10px;padding:12px">
          <p class="muted">Đang chuẩn bị trình xem gốc...</p>
        </div>
      </section>

      <section class="reader-panel" id="vietnamese-pane">
        <div class="tabs">
          <button class="tab-btn active" type="button" data-rtab="summary">Tóm tắt & Phân loại</button>
          <button class="tab-btn" type="button" data-rtab="reader">Đọc sạch / Dịch tiếng Việt</button>
        </div>
        <div id="reader-notice" class="muted"></div>
        <div id="right-tab-content"></div>
      </section>
    </div>

    <div class="tts-dock" role="region" aria-label="Thanh đọc thành tiếng tiếng Việt">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <button class="btn btn-sm" type="button" id="tts-prev" title="Đoạn trước">⏮</button>
        <button class="btn btn-sm btn-primary" type="button" id="tts-play-pause">▶ Nghe tiếng Việt</button>
        <button class="btn btn-sm" type="button" id="tts-stop" title="Dừng">⏹</button>
        <button class="btn btn-sm" type="button" id="tts-next" title="Đoạn sau">⏭</button>
        <span id="tts-status-label" class="muted" style="margin-left:4px">Sẵn sàng</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <select id="tts-source-select" class="select" style="width:auto;padding:5px 8px;font-size:12.5px">
          <option value="full">Đọc toàn bộ nội dung</option>
          <option value="summary">Đọc phần tóm tắt</option>
        </select>
        <select id="tts-rate-select" class="select" style="width:auto;padding:5px 8px;font-size:12.5px">
          <option value="0.8">0.8x</option>
          <option value="1" selected>1.0x</option>
          <option value="1.2">1.2x</option>
          <option value="1.5">1.5x</option>
          <option value="1.8">1.8x</option>
          <option value="2">2.0x</option>
        </select>
        <select id="tts-voice-select" class="select" style="width:auto;max-width:220px;padding:5px 8px;font-size:12.5px"></select>
      </div>
    </div>
  `;const x=n.querySelector("#reader-notice"),S=n.querySelector("#right-tab-content"),$=n.querySelector("#original-viewer"),_=n.querySelector("#original-controls"),P=n.querySelector("#tts-play-pause"),N=n.querySelector("#tts-status-label"),U=n.querySelector("#tts-voice-select"),at=n.querySelector("#tts-rate-select"),J=n.querySelector("#tts-source-select"),V=p=>{x.textContent=p},X=()=>{if(l==="summary")return nt(e.summary_vi||e.display_title);const p=g&&e.translated_vi_text?e.translated_vi_text:e.extracted_text||e.summary_vi||e.display_title;return nt(p)},st=()=>{const p=a.listVoices();if(p.length===0){U.innerHTML='<option value="">Giọng mặc định hệ thống</option>';return}U.innerHTML=p.map(L=>`<option value="${d(L.id)}" ${L.isFemalePreferred?"selected":""}>${d(L.name)} (${d(L.lang)})</option>`).join("");const E=p.find(L=>L.isFemalePreferred)??p[0];E&&a.setVoice(E.id)};st(),typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.onvoiceschanged=()=>st());const Et=(p,E)=>{S.querySelectorAll(".tts-paragraph").forEach(L=>{const T=E&&Number(L.dataset.pIdx)===p;L.classList.toggle("active",T),T&&typeof L.scrollIntoView=="function"&&L.scrollIntoView({behavior:"smooth",block:"nearest"})})};a.onStateChange(p=>{const E=p.warning?` • ${p.warning}`:"";p.status==="playing"?(P.textContent="⏸ Tạm dừng",N.textContent=`Đang đọc đoạn ${p.currentIndex+1}/${p.totalParagraphs}${E}`):p.status==="paused"?(P.textContent="▶ Tiếp tục",N.textContent=`Tạm dừng (${p.currentIndex+1}/${p.totalParagraphs})${E}`):(P.textContent="▶ Nghe tiếng Việt",N.textContent=p.warning||"Sẵn sàng"),Et(p.currentIndex,p.status!=="idle")});const O=()=>{const p=e.ai_opt_out===1||e.folder_privacy_blocked===!0;if(f==="summary"){const T=ue(e.entities_json),M=Object.entries(T).filter(([,q])=>Array.isArray(q)&&q.length>0);S.innerHTML=`
        <div style="display:grid;gap:14px">
          <div style="padding:12px;border-radius:10px;background:var(--surface-2)">
            <div class="row-between" style="margin-bottom:6px">
              <strong>Tóm tắt tiếng Việt</strong>
              <button class="btn btn-sm" type="button" id="btn-reanalyze" ${p?"disabled":""}>
                ${p?"🛡️ Đã khóa AI":"✨ Phân tích AI"}
              </button>
            </div>
            <p style="margin:0;white-space:pre-wrap">${d(e.summary_vi||(p?"Tài liệu thuộc Vùng Riêng Tư nên không gửi lên AI.":'Chưa có tóm tắt AI. Bấm "Phân tích AI" để tạo tóm tắt tiếng Việt.'))}</p>
          </div>

          ${M.length>0?`<div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${M.flatMap(([q,H])=>H.map(K=>`<span class="pill">${d(q)}: ${d(String(K))}</span>`)).join("")}
                </div>`:""}

          <form id="meta-edit-form" style="display:grid;gap:10px">
            <label class="muted">Tiêu đề hiển thị
              <input id="edit-title" class="input" value="${d(e.display_title)}" />
            </label>
            <label class="muted">Danh mục
              <select id="edit-category" class="select">
                ${s.map(q=>`<option value="${d(q.id)}" ${e.category_id===q.id?"selected":""}>${d(q.name)}</option>`).join("")}
              </select>
            </label>
            <label class="muted">Thẻ (phân tách bằng dấu phẩy)
              <input id="edit-tags" class="input" value="${d(e.tags.join(", "))}" placeholder="hợp đồng, tài chính, 2026" />
            </label>
            <label class="muted">Ghi chú cá nhân
              <textarea id="edit-note" class="textarea" rows="3" placeholder="Thêm ghi chú để tìm lại nhanh...">${d(e.pinned_note??"")}</textarea>
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--privacy);cursor:pointer">
              <input id="edit-privacy" type="checkbox" ${e.ai_opt_out===1?"checked":""} />
              🛡️ Vùng Riêng Tư (Cấm gửi file này lên AI)
            </label>
            <button class="btn btn-primary" type="submit">Lưu thay đổi</button>
          </form>
        </div>
      `,S.querySelector("#btn-reanalyze")?.addEventListener("click",async()=>{V("Đang phân tích tài liệu bằng AI...");try{e=await t.analyzeDoc(e.id),n.querySelector("#reader-doc-title").textContent=e.display_title,V("Đã cập nhật tóm tắt và phân loại AI."),O()}catch(q){V(q instanceof Error?q.message:"Lỗi phân tích AI.")}}),S.querySelector("#meta-edit-form")?.addEventListener("submit",async q=>{q.preventDefault();const H=S.querySelector("#edit-title").value.trim(),K=S.querySelector("#edit-category").value,z=S.querySelector("#edit-tags").value,_t=S.querySelector("#edit-note").value,Lt=S.querySelector("#edit-privacy").checked,qt=z.split(",").map(B=>B.trim()).filter(Boolean),It=e.folder_privacy_blocked;try{const B=await t.updateDocMetadata(e.id,{display_title:H||e.display_title,category_id:K,tags:qt,pinned_note:_t||null,ai_opt_out:Lt});e={...B,folder_privacy_blocked:B.folder_privacy_blocked??It},n.querySelector("#reader-doc-title").textContent=e.display_title,V("Đã lưu thông tin tài liệu."),O()}catch(B){V(B instanceof Error?B.message:"Không thể lưu thông tin tài liệu.")}});return}const E=g&&e.translated_vi_text?e.translated_vi_text:e.extracted_text||e.summary_vi||"",L=nt(E);S.innerHTML=`
      <div style="display:grid;gap:10px">
        <div class="row-between">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn btn-sm ${y==="light"?"btn-primary":""}" type="button" data-paper-btn="light">Sáng</button>
            <button class="btn btn-sm ${y==="sepia"?"btn-primary":""}" type="button" data-paper-btn="sepia">Giấy ấm</button>
            <button class="btn btn-sm ${y==="dark"?"btn-primary":""}" type="button" data-paper-btn="dark">Tối</button>
            <button class="btn btn-sm" type="button" id="btn-font-dec">A-</button>
            <button class="btn btn-sm" type="button" id="btn-font-inc">A+</button>
            <button class="btn btn-sm" type="button" id="btn-line-height" title="Đổi giãn dòng">Giãn dòng ${b.toFixed(1)}</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${e.translated_vi_text?`<button class="btn btn-sm" type="button" id="btn-toggle-trans">${g?"Xem bản gốc":"Xem bản dịch VI"}</button>`:""}
            <button class="btn btn-sm btn-primary" type="button" id="btn-translate-vi" ${p?"disabled":""}>
              ${p?"🛡️ Khóa dịch AI":"🌐 Dịch sang tiếng Việt"}
            </button>
          </div>
        </div>

        ${g&&m?'<div class="muted" id="translation-truncated-banner" style="padding:6px 10px;border-radius:8px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.35)">⚠️ Tài liệu rất dài nên bản dịch tiếng Việt đã tạm cắt ở giới hạn tối đa của AI.</div>':""}

        <article
          class="reader-article"
          data-paper="${y}"
          style="font-size:${v}px;line-height:${b}"
        >
          ${L.length>0?L.map((T,M)=>`<p class="tts-paragraph" data-p-idx="${M}" title="Bấm để nghe từ đoạn này">${d(T)}</p>`).join(""):'<p class="muted">Tài liệu chưa có văn bản trích xuất để hiển thị ở chế độ đọc sạch.</p>'}
        </article>
      </div>
    `,S.querySelectorAll("[data-paper-btn]").forEach(T=>{T.addEventListener("click",()=>{y=T.dataset.paperBtn,O()})}),S.querySelector("#btn-font-dec")?.addEventListener("click",()=>{v=Math.max(13,v-1),O()}),S.querySelector("#btn-font-inc")?.addEventListener("click",()=>{v=Math.min(24,v+1),O()}),S.querySelector("#btn-line-height")?.addEventListener("click",()=>{const T=h.indexOf(b);b=h[(T+1)%h.length],O()}),S.querySelector("#btn-toggle-trans")?.addEventListener("click",()=>{g=!g,O()}),S.querySelector("#btn-translate-vi")?.addEventListener("click",async()=>{V("Đang dịch tài liệu sang tiếng Việt (tự động dùng cache nếu đã dịch)...");try{const T=await t.translateDoc(e.id);e.translated_vi_text=T.translatedViText,m=T.truncated===!0,g=!0;const M=m?" (Lưu ý: tài liệu rất dài nên bản dịch tạm cắt tại ngưỡng tối đa của AI.)":"";V((T.cached?"Đã mở bản dịch tiếng Việt từ bộ nhớ đệm D1.":"Dịch sang tiếng Việt hoàn tất và đã lưu cache.")+M),O()}catch(T){V(T instanceof Error?T.message:"Không thể dịch tài liệu.")}}),S.querySelectorAll(".tts-paragraph").forEach(T=>{T.addEventListener("click",()=>{l="full",J.value="full",a.speakParagraphs(X(),Number(T.dataset.pIdx))})})},$t=async()=>{if(e.mime_type==="application/pdf"){try{const p=await t.getDriveAccessToken();if(r)return;const E=await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(e.drive_file_id)}?alt=media`,{headers:{Authorization:`Bearer ${p}`},signal:c.signal});if(!E.ok)throw new Error(`HTTP ${E.status}`);const L=new Uint8Array(await E.arrayBuffer());if(r)return;if(A=await(await xt()).getDocument({data:L,useWorkerFetch:!1,isEvalSupported:!1}).promise,r){A.destroy?.(),A=null;return}I=A.numPages;const M=async()=>{const q=await A.getPage(w),H=q.getViewport({scale:k});$.innerHTML='<canvas id="pdf-canvas" style="max-width:100%;height:auto;border-radius:6px"></canvas>';const K=$.querySelector("#pdf-canvas");K.width=H.width,K.height=H.height;const z=K.getContext("2d");z&&await q.render({canvasContext:z,viewport:H}).promise,_.innerHTML=`
            <button class="btn btn-sm" type="button" id="pdf-prev">◀</button>
            <span class="muted" style="align-self:center">Trang ${w}/${I}</span>
            <button class="btn btn-sm" type="button" id="pdf-next">▶</button>
            <button class="btn btn-sm" type="button" id="pdf-zout">-</button>
            <button class="btn btn-sm" type="button" id="pdf-zin">+</button>
          `,_.querySelector("#pdf-prev")?.addEventListener("click",()=>{w>1&&(w--,M())}),_.querySelector("#pdf-next")?.addEventListener("click",()=>{w<I&&(w++,M())}),_.querySelector("#pdf-zout")?.addEventListener("click",()=>{k=Math.max(.6,k-.15),M()}),_.querySelector("#pdf-zin")?.addEventListener("click",()=>{k=Math.min(2.5,k+.15),M()})};await M()}catch(p){$.innerHTML=`<p class="muted">Không thể tải bản xem trước PDF trực tiếp (${d(p instanceof Error?p.message:"")}). Hãy dùng nút <strong>Mở trên Google Drive</strong> hoặc tab Đọc sạch bên cạnh.</p>`}return}if(e.mime_type.startsWith("image/")){try{const p=await t.getDriveAccessToken();if(r)return;const E=await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(e.drive_file_id)}?alt=media`,{headers:{Authorization:`Bearer ${p}`},signal:c.signal});if(!E.ok)throw new Error(`HTTP ${E.status}`);const L=await E.blob();if(r)return;C=URL.createObjectURL(L);const T=()=>{$.innerHTML=`<img src="${C}" alt="${d(e.display_title)}" style="max-width:100%;transform:scale(${D}) rotate(${R}deg);transition:transform 0.15s ease;border-radius:8px" />`};_.innerHTML=`
          <button class="btn btn-sm" type="button" id="img-zout">-</button>
          <button class="btn btn-sm" type="button" id="img-zin">+</button>
          <button class="btn btn-sm" type="button" id="img-rot">↻ Xoay 90°</button>
        `,_.querySelector("#img-zout")?.addEventListener("click",()=>{D=Math.max(.5,D-.2),T()}),_.querySelector("#img-zin")?.addEventListener("click",()=>{D=Math.min(3,D+.2),T()}),_.querySelector("#img-rot")?.addEventListener("click",()=>{R=(R+90)%360,T()}),T()}catch{$.innerHTML='<p class="muted">Không tải được ảnh gốc từ Drive. Bấm "Mở trên Google Drive" ở góc trên.</p>'}return}$.innerHTML=`
      <pre style="width:100%;margin:0;white-space:pre-wrap;word-break:break-word;font-family:var(--font-sans);font-size:14px;line-height:1.65">${d(e.extracted_text||'Chưa có văn bản trích xuất cho định dạng này. Bấm "Mở trên Google Drive" để xem file gốc.')}</pre>
    `};n.querySelectorAll("[data-rtab]").forEach(p=>{p.addEventListener("click",()=>{n.querySelectorAll("[data-rtab]").forEach(E=>E.classList.remove("active")),p.classList.add("active"),f=p.dataset.rtab,O()})});const rt=n.querySelector("#btn-reader-star");return rt.addEventListener("click",async()=>{const p=e.folder_privacy_blocked;try{const E=await t.updateDocMetadata(e.id,{is_starred:e.is_starred!==1});e={...E,folder_privacy_blocked:E.folder_privacy_blocked??p},rt.textContent=e.is_starred?"⭐ Đã gắn sao":"☆ Gắn sao"}catch(E){V(E instanceof Error?E.message:"Không thể cập nhật trạng thái gắn sao.")}}),P.addEventListener("click",()=>{const p=a.getState();p.status==="playing"?a.pause():p.status==="paused"?a.resume():a.speakParagraphs(X(),0)}),n.querySelector("#tts-stop")?.addEventListener("click",()=>a.stop()),n.querySelector("#tts-prev")?.addEventListener("click",()=>{const p=a.getState();a.jumpTo(Math.max(0,p.currentIndex-1))}),n.querySelector("#tts-next")?.addEventListener("click",()=>{const p=a.getState();a.jumpTo(p.currentIndex+1)}),at.addEventListener("change",()=>a.setRate(Number(at.value))),U.addEventListener("change",()=>a.setVoice(U.value)),J.addEventListener("change",()=>{l=J.value,a.getState().status!=="idle"&&a.speakParagraphs(X(),0)}),O(),$t(),o}async function pe(n,t){n.innerHTML=`
    <div class="settings-wrap">
      <div class="row-between">
        <h1 style="margin:0;font-size:22px">Cài đặt & Vùng Riêng Tư</h1>
        <a class="btn btn-sm" href="#/docs">← Quay lại kho tài liệu</a>
      </div>

      <div id="settings-notice" class="muted"></div>

      <section class="card">
        <div class="row-between">
          <div>
            <h2>Thư mục Google Drive theo dõi</h2>
            <p class="muted" style="margin:4px 0 0">
              Quyền GĐ 1 chỉ đọc thư mục cũ. Bật <strong>Vùng Riêng Tư (Cấm gửi AI)</strong> cho thư mục chứa CCCD, sao kê, hợp đồng mật.
            </p>
          </div>
          <button class="btn btn-sm btn-primary" type="button" id="btn-browse-drive">+ Duyệt Google Drive</button>
        </div>
        <div id="drive-browser-slot"></div>
        <div id="watched-folders-slot"><p class="muted">Đang tải danh sách thư mục...</p></div>
      </section>

      <section class="card">
        <h2>Quản lý Danh mục</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input id="new-cat-name" class="input" style="flex:1 1 200px" placeholder="Tên danh mục mới (vd: Bất động sản)..." />
          <input id="new-cat-color" type="color" value="#0ea5e9" style="width:48px;height:40px;border-radius:8px;border:1px solid var(--border);background:var(--surface)" />
          <button class="btn btn-primary" type="button" id="btn-add-cat">Thêm danh mục</button>
        </div>
        <div id="categories-slot"></div>
      </section>

      <section class="card">
        <h2>Ngân sách Free Tier trong ngày</h2>
        <div id="quota-slot"><p class="muted">Đang tải thống kê...</p></div>
      </section>

      <section class="card">
        <h2>Sao lưu & Khôi phục JSON (Google Drive)</h2>
        <p class="muted" style="margin:0">
          Xuất toàn bộ chỉ mục, tóm tắt AI, danh mục, thẻ và ghi chú thành file JSON lưu trong <code>MRT-TaiLieu/_backup/</code> trên Google Drive của anh.
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-primary" type="button" id="btn-backup-export">☁️ Sao lưu JSON về Drive</button>
          <button class="btn btn-danger" type="button" id="btn-backup-restore">♻️ Khôi phục từ Drive</button>
        </div>
      </section>
    </div>
  `;const i=n.querySelector("#settings-notice"),e=n.querySelector("#watched-folders-slot"),s=n.querySelector("#drive-browser-slot"),a=n.querySelector("#categories-slot"),c=n.querySelector("#quota-slot"),r=m=>{i.textContent=m};let f=[{id:"root",name:"My Drive"}];const y=m=>{if(m.length===0){e.innerHTML='<p class="muted">Chưa chọn thư mục nào. Bấm <strong>+ Duyệt Google Drive</strong> để thêm.</p>';return}e.innerHTML=`
      <div style="display:grid;gap:8px">
        ${m.map(l=>`
              <div class="row-between" style="padding:10px 12px;border:1px solid var(--border);border-radius:10px">
                <div>
                  <strong>📁 ${d(l.name)}</strong>
                  <div class="muted">${d(l.drive_path)}</div>
                </div>
                <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
                  <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer">
                    <input type="checkbox" data-toggle-sync="${d(l.drive_folder_id)}" ${l.sync_enabled?"checked":""} />
                    Đồng bộ
                  </label>
                  <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;color:var(--privacy)">
                    <input type="checkbox" data-toggle-privacy="${d(l.drive_folder_id)}" ${l.ai_privacy_block?"checked":""} />
                    🛡️ Vùng Riêng Tư (Cấm AI)
                  </label>
                  <button class="btn btn-sm btn-danger" type="button" data-del-folder="${d(l.drive_folder_id)}">Bỏ theo dõi</button>
                </div>
              </div>
            `).join("")}
      </div>
    `,e.querySelectorAll("[data-toggle-sync]").forEach(l=>{l.addEventListener("change",async()=>{try{await t.updateFolder(l.dataset.toggleSync,{sync_enabled:l.checked?1:0}),r("Đã cập nhật trạng thái đồng bộ thư mục.")}catch(k){l.checked=!l.checked,r(k instanceof Error?k.message:"Không thể cập nhật trạng thái đồng bộ thư mục.")}})}),e.querySelectorAll("[data-toggle-privacy]").forEach(l=>{l.addEventListener("change",async()=>{try{await t.updateFolder(l.dataset.togglePrivacy,{ai_privacy_block:l.checked?1:0}),r(l.checked?"Đã bật Vùng Riêng Tư — toàn bộ file trong thư mục này sẽ bị chặn gửi lên AI.":"Đã tắt Vùng Riêng Tư cho thư mục.")}catch(k){l.checked=!l.checked,r(k instanceof Error?k.message:"Không thể cập nhật Vùng Riêng Tư cho thư mục.")}})}),e.querySelectorAll("[data-del-folder]").forEach(l=>{l.addEventListener("click",async()=>{try{await t.deleteFolder(l.dataset.delFolder),r("Đã bỏ theo dõi thư mục (file gốc trên Google Drive vẫn nguyên vẹn)."),await g()}catch(k){r(k instanceof Error?k.message:"Không thể bỏ theo dõi thư mục.")}})})},v=async()=>{const m=f[f.length-1];s.innerHTML=`<p class="muted">Đang tải danh sách thư mục trong ${d(m.name)}...</p>`;try{const l=await t.browseDriveFolders(m.id),k="/"+f.slice(1).map(w=>w.name).join("/");s.innerHTML=`
        <div style="padding:12px;border:1px solid var(--accent);border-radius:10px;background:var(--surface-2);display:grid;gap:8px">
          <div class="row-between">
            <strong>📂 ${d(f.map(w=>w.name).join(" / "))}</strong>
            <div style="display:flex;gap:6px">
              ${f.length>1?'<button class="btn btn-sm" type="button" id="btn-browse-up">⬆ Lên 1 cấp</button>':""}
              <button class="btn btn-sm" type="button" id="btn-browse-close">Đóng</button>
            </div>
          </div>
          ${l.length===0?'<p class="muted" style="margin:0">Không có thư mục con nào ở đây.</p>':`<div style="display:grid;gap:6px;max-height:240px;overflow-y:auto">
                  ${l.map(w=>`
                        <div class="row-between" style="padding:6px 8px;background:var(--surface);border-radius:8px">
                          <button class="nav-item" style="flex:1" data-enter-id="${d(w.id)}" data-enter-name="${d(w.name)}">
                            📁 ${d(w.name)}
                          </button>
                          <div style="display:flex;gap:6px">
                            <button class="btn btn-sm btn-primary" type="button" data-pick-id="${d(w.id)}" data-pick-name="${d(w.name)}" data-pick-private="0">+ Theo dõi</button>
                            <button class="btn btn-sm" type="button" data-pick-id="${d(w.id)}" data-pick-name="${d(w.name)}" data-pick-private="1">🛡️ Thêm Riêng Tư</button>
                          </div>
                        </div>
                      `).join("")}
                </div>`}
        </div>
      `,s.querySelector("#btn-browse-up")?.addEventListener("click",()=>{f.length>1&&(f.pop(),v())}),s.querySelector("#btn-browse-close")?.addEventListener("click",()=>{s.innerHTML=""}),s.querySelectorAll("[data-enter-id]").forEach(w=>{w.addEventListener("click",()=>{f.push({id:w.dataset.enterId,name:w.dataset.enterName}),v()})}),s.querySelectorAll("[data-pick-id]").forEach(w=>{w.addEventListener("click",async()=>{const I=w.dataset.pickName,D=`${k==="/"?"":k}/${I}`;try{await t.saveFolder({drive_folder_id:w.dataset.pickId,name:I,drive_path:D,sync_enabled:1,ai_privacy_block:w.dataset.pickPrivate==="1"?1:0}),r(`Đã thêm thư mục "${I}" vào danh sách theo dõi.`),await g()}catch(R){r(R instanceof Error?R.message:"Không thể thêm thư mục theo dõi.")}})})}catch(l){s.innerHTML=`<p class="muted" style="color:var(--danger)">${d(l instanceof Error?l.message:"Không thể duyệt Google Drive.")}</p>`}},h=m=>{a.innerHTML=`
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${m.map(l=>`
              <span class="pill" style="padding:6px 10px;gap:8px">
                <span style="width:9px;height:9px;border-radius:50%;background:${d(l.color)}"></span>
                <span>${d(l.name)}</span>
                ${l.id!=="cat-other"?`<button type="button" data-del-cat="${d(l.id)}" style="border:none;background:none;cursor:pointer;color:var(--danger);padding:0">×</button>`:""}
              </span>
            `).join("")}
      </div>
    `,a.querySelectorAll("[data-del-cat]").forEach(l=>{l.addEventListener("click",async()=>{try{await t.deleteCategory(l.dataset.delCat),r("Đã xóa danh mục (tài liệu cũ chuyển về Khác)."),await g()}catch(k){r(k instanceof Error?k.message:"Không thể xóa danh mục.")}})})},b=m=>{const l=Math.min(100,Math.round(m.dailyAiQuotaUsed/Math.max(1,m.dailyAiQuotaLimit)*100)),k=Math.min(100,Math.round(m.dailyD1WritesEst/Math.max(1,m.dailyD1WritesLimit)*100));c.innerHTML=`
      <div style="display:grid;gap:10px">
        <div>
          <div class="row-between"><span>Lượt gọi AI hôm nay (${d(m.dateKey)})</span><strong>${m.dailyAiQuotaUsed} / ${m.dailyAiQuotaLimit} (${l}%)</strong></div>
          <div style="height:8px;border-radius:99px;background:var(--surface-2);overflow:hidden;margin-top:4px"><div style="height:100%;width:${l}%;background:var(--accent)"></div></div>
        </div>
        <div>
          <div class="row-between"><span>Ước tính ghi Cloudflare D1 hôm nay</span><strong>${m.dailyD1WritesEst.toLocaleString("vi-VN")} / ${m.dailyD1WritesLimit.toLocaleString("vi-VN")} (${k}%)</strong></div>
          <div style="height:8px;border-radius:99px;background:var(--surface-2);overflow:hidden;margin-top:4px"><div style="height:100%;width:${k}%;background:var(--success)"></div></div>
        </div>
      </div>
    `},g=async()=>{try{const[m,l,k]=await Promise.all([t.listFolders(),t.listCategories(),t.getQueueStatus()]);y(m),h(l),b(k)}catch(m){r(m instanceof Error?m.message:"Lỗi tải cấu hình.")}};return n.querySelector("#btn-browse-drive")?.addEventListener("click",()=>{f=[{id:"root",name:"My Drive"}],v()}),n.querySelector("#btn-add-cat")?.addEventListener("click",async()=>{const m=n.querySelector("#new-cat-name"),l=n.querySelector("#new-cat-color"),k=m.value.trim();if(k)try{await t.saveCategory({name:k,color:l.value}),m.value="",r(`Đã thêm danh mục "${k}".`),await g()}catch(w){r(w instanceof Error?w.message:"Không thể thêm danh mục.")}}),n.querySelector("#btn-backup-export")?.addEventListener("click",async()=>{r("Đang xuất file sao lưu JSON vào MRT-TaiLieu/_backup/ trên Google Drive...");try{const m=await t.exportBackup();r(`Sao lưu thành công: ${m.fileName} (${m.counts.documents} tài liệu, ${m.counts.categories} danh mục, ${m.counts.folders} thư mục).`)}catch(m){r(m instanceof Error?m.message:"Lỗi sao lưu JSON.")}}),n.querySelector("#btn-backup-restore")?.addEventListener("click",async()=>{if(window.confirm("Khôi phục từ bản sao lưu JSON mới nhất trên Google Drive sẽ thay thế chỉ mục D1 hiện tại. Tiếp tục?")){r("Đang khôi phục chỉ mục từ MRT-TaiLieu/_backup/...");try{const l=await t.restoreBackup();r(`Khôi phục xong (${l.restored.documents} tài liệu, ${l.restored.categories} danh mục) từ bản lưu ${l.exportedAt}.`),await g()}catch(l){r(l instanceof Error?l.message:"Lỗi khôi phục sao lưu.")}}}),await g(),()=>{}}const j={renderWorkspace:ie,renderReader:he,renderSettings:pe};function ge(){"serviceWorker"in navigator&&window.location.protocol==="https:"&&navigator.serviceWorker.register("/tailieu/sw.js",{scope:"/tailieu/"}).catch(()=>{})}function it(n){const t=(n||"#/docs").replace(/^#/,"");if(t.startsWith("/settings"))return{view:"settings"};const i=t.match(/^\/doc\/([^?]+)/);return i?{view:"doc",docId:decodeURIComponent(i[1])}:{view:"docs"}}async function W(){Ot(),ge();const n=document.getElementById("app");if(!n)return;const t=new Mt;if(window.location.hash.startsWith("#/auth-callback?")){const h=window.location.hash.slice(16),b=t.handleTokenCallback(h);b.ok&&window.history.replaceState(null,"",b.returnPath)}let i;try{i=await t.getMe()}catch{et(n,t,"Không kết nối được Worker API. Hãy kiểm tra URL API trong mục cấu hình bên dưới.",()=>void W());return}if(!i.authenticated){et(n,t,void 0,()=>void W());return}n.innerHTML=`
    <div class="app-shell">
      <header class="topbar">
        <a class="brand" href="#/docs">
          <span class="brand-badge">TL</span>
          <span>MRT Tài Liệu</span>
        </a>
        <div class="topbar-actions">
          <span class="muted" style="display:none" id="owner-email-label">${d(i.email??"")}</span>
          <a class="btn btn-sm" href="#/docs" id="nav-top-docs">Tài liệu</a>
          <a class="btn btn-sm" href="#/settings" id="nav-top-settings">Cài đặt</a>
          <button class="btn btn-sm" type="button" id="btn-theme-toggle">Giao diện: ${ct()}</button>
          <button class="btn btn-sm" type="button" id="btn-logout">Đăng xuất</button>
        </div>
      </header>
      <div id="reauth-slot"></div>
      <div id="view-slot" style="flex:1;display:flex;flex-direction:column"></div>
      <div id="mobile-upload-sheet" style="display:none;position:fixed;left:12px;right:12px;bottom:calc(var(--mobile-nav-h) + 12px);z-index:50;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;box-shadow:var(--shadow-md);gap:8px">
        <button class="btn btn-primary" type="button" id="sheet-pick-file">📄 Chọn file tải lên Drive</button>
        <button class="btn" type="button" id="sheet-pick-camera">📷 Chụp ảnh tài liệu (OCR)</button>
        <button class="btn btn-sm" type="button" id="sheet-close">Đóng</button>
      </div>
      <nav class="mobile-nav" aria-label="Điều hướng di động">
        <button type="button" data-mobile-nav="docs"><span>📄</span><span>Tài liệu</span></button>
        <button type="button" data-mobile-nav="categories"><span>🗂️</span><span>Danh mục</span></button>
        <button type="button" data-mobile-nav="upload"><span>📷</span><span>Tải / OCR</span></button>
        <button type="button" data-mobile-nav="settings"><span>⚙️</span><span>Cài đặt</span></button>
      </nav>
    </div>
  `;const e=n.querySelector("#reauth-slot"),s=n.querySelector("#view-slot"),a=n.querySelector("#mobile-upload-sheet");let c=null,r=0;t.onReauthRequired(()=>lt(t,e)),i.driveTokenStatus==="expired"&&lt(t,e);const f=n.querySelector("#btn-theme-toggle");f?.addEventListener("click",()=>{const h=Vt();f.textContent=`Giao diện: ${ct(h)}`});const y=async()=>{const h=++r;c&&(c(),c=null),a.style.display="none";const b=it(window.location.hash);n.querySelectorAll("[data-mobile-nav]").forEach(m=>{const l=m.dataset.mobileNav;m.classList.toggle("active",b.view==="docs"&&l==="docs"||b.view==="settings"&&l==="settings")});let g;b.view==="settings"?j.renderSettings?g=await j.renderSettings(s,t):s.innerHTML='<div class="settings-wrap"><div class="card"><h2>Cài đặt</h2><p class="muted">Đang tải cấu hình...</p></div></div>':b.view==="doc"&&b.docId?j.renderReader?g=await j.renderReader(s,t,b.docId):s.innerHTML=`<div class="settings-wrap"><div class="card"><h2>Trình đọc tài liệu</h2><p class="muted">ID: ${d(b.docId)}</p></div></div>`:j.renderWorkspace?g=await j.renderWorkspace(s,t,m=>{window.location.hash=`#/doc/${encodeURIComponent(m)}`}):s.innerHTML='<div class="settings-wrap"><div class="card"><h2>Kho tài liệu</h2><p class="muted">Đang tải không gian làm việc...</p></div></div>',typeof g=="function"&&(h!==r?g():c=g)},v=()=>{y()};window.addEventListener("hashchange",v),n.querySelector("#btn-logout")?.addEventListener("click",async()=>{c&&(c(),c=null),window.removeEventListener("hashchange",v),await t.logout(),window.history.replaceState(null,"","#/docs"),et(n,t,void 0,()=>void W())}),n.querySelector("#sheet-close")?.addEventListener("click",()=>{a.style.display="none"}),n.querySelector("#sheet-pick-file")?.addEventListener("click",()=>{a.style.display="none",document.querySelector("#file-upload-input")?.click()}),n.querySelector("#sheet-pick-camera")?.addEventListener("click",()=>{a.style.display="none",document.querySelector("#camera-ocr-input")?.click()}),n.querySelectorAll("[data-mobile-nav]").forEach(h=>{h.addEventListener("click",()=>{const b=h.dataset.mobileNav;b==="settings"?window.location.hash="#/settings":b==="docs"?(document.querySelector("#workspace-sidebar")?.classList.remove("mobile-open"),window.location.hash="#/docs"):b==="categories"?it(window.location.hash).view!=="docs"?(window.location.hash="#/docs",setTimeout(()=>{document.querySelector("#workspace-sidebar")?.classList.add("mobile-open")},120)):document.querySelector("#workspace-sidebar")?.classList.toggle("mobile-open"):b==="upload"&&(it(window.location.hash).view!=="docs"&&(window.location.hash="#/docs"),a.style.display=a.style.display==="grid"?"none":"grid")})}),await y()}typeof document<"u"&&document.getElementById("app")&&W();
