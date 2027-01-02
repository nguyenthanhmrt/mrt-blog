// Bảo mật: không chạy trang Admin khi bị trang khác nhúng vào (chống clickjacking).
if (window.top !== window.self) {
  try { window.top.location = window.self.location.href; } catch (e) {}
  throw new Error('Admin không chạy trong khung của trang khác.');
}
document.getElementById('anti-frame')?.remove();
const API = "https://mrt-analytics.tiktoknguyenthanh952.workers.dev";
const STORAGE_KEY = 'mrt_admin_code';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

const NO_KEY_PROVIDERS = new Set(['cf_ai', 'pollinations', 'opencode']);
const HIDE_KEY_PROVIDERS = new Set(['cf_ai', 'pollinations']);

let OPENCODE_PRESETS = [
  { label: 'Big Pickle (OC Free)', name: 'OpenCode Big Pickle', provider: 'opencode', model_id: 'big-pickle', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 6 },
  { label: 'DeepSeek V4.1 Flash (OC Free)', name: 'DeepSeek V4.1 Flash (OC)', provider: 'opencode', model_id: 'deepseek-v4.1-flash-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 7 },
  { label: 'MiMo V2.6 Flash (OC Free)', name: 'MiMo V2.6 Flash (OC)', provider: 'opencode', model_id: 'mimo-v2.6-flash-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 8 },
  { label: 'Nemotron 3.5 Lightning (OC Free)', name: 'Nemotron 3.5 Lightning (OC)', provider: 'opencode', model_id: 'nemotron-3.5-lightning-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 9 },
  { label: 'Nemotron 3.5 Super VL (OC Free)', name: 'Nemotron 3.5 Super VL (OC)', provider: 'opencode', model_id: 'nemotron-3.5-super-vl-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 10 },
  { label: 'Flint 40B (OC Free)', name: 'Flint 40B (OC)', provider: 'opencode', model_id: 'flint-40b-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 11 },
  { label: 'HY4 Flash (OC Free)', name: 'HY4 Flash (OC)', provider: 'opencode', model_id: 'hy4-flash-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 12 },
  { label: 'Iceman (OC Free)', name: 'Iceman (OC)', provider: 'opencode', model_id: 'iceman-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 13 },
  { label: 'JEV 1.13 (OC Free)', name: 'JEV 1.13 (OC)', provider: 'opencode', model_id: 'jev-1.13-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 14 },
  { label: 'Seaglass Alpha (OC Free)', name: 'Seaglass Alpha (OC)', provider: 'opencode', model_id: 'seaglass-alpha-free', base_url: 'https://opencode.ai/zen/v1', badge: 'OpenCode Free', order: 15 },
];

const FREE_PRESETS = [
  { label: '⚡ Llama 4 Scout 17B (CF Free)', name: 'Llama 4 Scout 17B', provider: 'cf_ai', model_id: '@cf/meta/llama-4-scout-17b-16e-instruct', base_url: '', badge: 'Miễn phí · Mới nhất', order: 1 },
  { label: '⚡ Llama 3.3 70B (CF Free)', name: 'Llama 3.3 70B Fast', provider: 'cf_ai', model_id: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', base_url: '', badge: 'Miễn phí · Nhanh', order: 2 },
  { label: '⚡ Mistral Small 3.1 (CF Free)', name: 'Mistral Small 3.1 24B', provider: 'cf_ai', model_id: '@cf/mistralai/mistral-small-3.1-24b-instruct', base_url: '', badge: 'Miễn phí · Đa năng', order: 3 },
  { label: '⚡ Qwen 2.5 Coder 32B (CF Free)', name: 'Qwen 2.5 Coder 32B', provider: 'cf_ai', model_id: '@cf/qwen/qwen2.5-coder-32b-instruct', base_url: '', badge: 'Miễn phí · Code', order: 4 },
  { label: '🌐 Pollinations Fast (Free)', name: 'Pollinations AI Fast', provider: 'pollinations', model_id: 'openai-fast', base_url: 'https://text.pollinations.ai/openai', badge: 'Miễn phí · Dự phòng', order: 5 },
];

const PRESETS = [
  { label: 'Gemini 2.5 Flash', name: 'Gemini 2.5 Flash', provider: 'gemini', model_id: 'gemini-2.5-flash', base_url: '', badge: 'Google · Nhanh', order: 10 },
  { label: 'Gemini 2.5 Pro', name: 'Gemini 2.5 Pro', provider: 'gemini', model_id: 'gemini-2.5-pro', base_url: '', badge: 'Google · Mạnh', order: 11 },
  { label: 'GPT-4.1 Mini', name: 'GPT-4.1 Mini', provider: 'openai', model_id: 'gpt-4.1-mini', base_url: 'https://api.openai.com/v1', badge: 'OpenAI · Nhanh', order: 12 },
  { label: 'GPT-4.1', name: 'GPT-4.1', provider: 'openai', model_id: 'gpt-4.1', base_url: 'https://api.openai.com/v1', badge: 'OpenAI · Cao cấp', order: 13 },
  { label: 'OpenAI o4-mini', name: 'OpenAI o4-mini', provider: 'openai', model_id: 'o4-mini', base_url: 'https://api.openai.com/v1', badge: 'Suy luận', order: 14 },
  { label: 'Claude Sonnet 4.5', name: 'Claude Sonnet 4.5', provider: 'anthropic', model_id: 'claude-sonnet-4-5', base_url: 'https://api.anthropic.com/v1', badge: 'Viết hay', order: 15 },
  { label: 'Claude 3.5 Haiku', name: 'Claude 3.5 Haiku', provider: 'anthropic', model_id: 'claude-3-5-haiku-latest', base_url: 'https://api.anthropic.com/v1', badge: 'Nhanh', order: 16 },
  { label: 'DeepSeek V3', name: 'DeepSeek V3', provider: 'openai_compat', model_id: 'deepseek-chat', base_url: 'https://api.deepseek.com/v1', badge: 'Tiết kiệm', order: 17 },
  { label: 'DeepSeek R1', name: 'DeepSeek R1', provider: 'openai_compat', model_id: 'deepseek-reasoner', base_url: 'https://api.deepseek.com/v1', badge: 'Suy luận', order: 18 },
  { label: 'Groq Llama 4 Scout', name: 'Llama 4 Scout (Groq)', provider: 'openai_compat', model_id: 'meta-llama/llama-4-scout-17b-16e-instruct', base_url: 'https://api.groq.com/openai/v1', badge: 'Siêu nhanh', order: 19 },
  { label: 'OpenRouter Free', name: 'Gemini 2.5 Flash (OR Free)', provider: 'openai_compat', model_id: 'google/gemini-2.5-flash:free', base_url: 'https://openrouter.ai/api/v1', badge: 'OR Free', order: 20 },
  { label: 'xAI Grok 3 Mini', name: 'Grok 3 Mini', provider: 'openai_compat', model_id: 'grok-3-mini', base_url: 'https://api.x.ai/v1', badge: 'xAI', order: 21 },
];

let state = { models: [], settings: {}, stats: {} };

if (API) $('link-report').href = API + '/report';

function toast(msg, isErr) {
  const el = $('toast');
  el.textContent = msg;
  el.style.borderColor = isErr ? 'var(--err)' : 'var(--a)';
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 3200);
}

function getCode() {
  return sessionStorage.getItem(STORAGE_KEY) || '';
}

async function api(path, opts = {}) {
  const code = getCode();
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (code) headers.Authorization = 'Bearer ' + code;
  const res = await fetch(API + path, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    sessionStorage.removeItem(STORAGE_KEY);
    showGate('Phiên hết hạn hoặc mã bảo mật không đúng.');
    throw new Error('Unauthorized');
  }
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || ('HTTP ' + res.status));
  }
  return data;
}

function showGate(errMsg) {
  $('gate').hidden = false;
  $('app').hidden = true;
  $('top-actions').hidden = true;
  $('gate-err').textContent = errMsg || '';
  setTimeout(() => $('code-input').focus(), 40);
}

function showApp() {
  $('gate').hidden = true;
  $('app').hidden = false;
  $('top-actions').hidden = false;
}

function syncKeyField() {
  const p = $('f-provider').value;
  const hide = HIDE_KEY_PROVIDERS.has(p);
  $('wrap-apikey').style.display = hide ? 'none' : 'flex';
  if (hide) $('f-apikey').value = '';
  if (p === 'opencode') {
    $('f-apikey').placeholder = 'Để trống (dùng public) hoặc dán OpenCode API key miễn phí';
    $('f-key-note').textContent = 'OpenCode Zen: có thể để trống, hoặc lấy key miễn phí tại opencode.ai/auth để tránh giới hạn 429.';
  } else {
    $('f-apikey').placeholder = 'Dán API key vào đây (được lưu kín trên server)';
    $('f-key-note').textContent = 'Khi sửa model cũ: để trống ô này để giữ nguyên API key đã lưu.';
  }
}

function applyPreset(p) {
  $('f-id').value = '';
  $('form-title').textContent = 'Thêm Model: ' + p.name;
  $('f-name').value = p.name;
  $('f-provider').value = p.provider;
  $('f-model-id').value = p.model_id;
  $('f-baseurl').value = p.base_url;
  $('f-badge').value = p.badge;
  $('f-order').value = p.order;
  $('f-apikey').value = '';
  $('f-key-hint').textContent = NO_KEY_PROVIDERS.has(p.provider) ? '(không cần API key)' : '(bắt buộc cho model mới)';
  $('f-enabled').checked = true;
  $('f-default').checked = state.models.length === 0;
  syncKeyField();
  if (!NO_KEY_PROVIDERS.has(p.provider)) $('f-apikey').focus();
}

function renderOpenCodePresets() {
  $('presets-oc').innerHTML = OPENCODE_PRESETS.map((p, i) =>
    '<button type="button" class="preset oc" data-oci="' + i + '">' + esc(p.label) + '</button>'
  ).join('');
  $('presets-oc').querySelectorAll('[data-oci]').forEach((b) => {
    b.addEventListener('click', () => applyPreset(OPENCODE_PRESETS[+b.dataset.oci]));
  });
}

function renderPresets() {
  $('presets-free').innerHTML = FREE_PRESETS.map((p, i) =>
    '<button type="button" class="preset free" data-fpi="' + i + '">' + esc(p.label) + '</button>'
  ).join('');
  $('presets-free').querySelectorAll('[data-fpi]').forEach((b) => {
    b.addEventListener('click', () => applyPreset(FREE_PRESETS[+b.dataset.fpi]));
  });
  renderOpenCodePresets();
  $('presets').innerHTML = PRESETS.map((p, i) =>
    '<button type="button" class="preset" data-pi="' + i + '">' + esc(p.label) + '</button>'
  ).join('');
  $('presets').querySelectorAll('[data-pi]').forEach((b) => {
    b.addEventListener('click', () => applyPreset(PRESETS[+b.dataset.pi]));
  });
}

function resetForm() {
  $('f-id').value = '';
  $('form-title').textContent = 'Thêm Model AI mới';
  $('model-form').reset();
  $('f-temp').value = '0.6';
  $('f-tokens').value = '700';
  $('f-order').value = String((state.models.length + 1) * 10);
  $('f-enabled').checked = true;
  $('f-default').checked = state.models.length === 0;
  $('f-key-hint').textContent = '';
  syncKeyField();
}

function editModel(m) {
  $('f-id').value = m.id;
  $('form-title').textContent = 'Chỉnh sửa: ' + m.name;
  $('f-name').value = m.name;
  $('f-provider').value = m.provider;
  $('f-model-id').value = m.model_id;
  $('f-baseurl').value = m.base_url || '';
  $('f-badge').value = m.badge || '';
  $('f-temp').value = m.temperature ?? 0.6;
  $('f-tokens').value = m.max_tokens ?? 700;
  $('f-order').value = m.sort_order ?? 10;
  $('f-enabled').checked = !!m.enabled;
  $('f-default').checked = !!m.is_default;
  $('f-apikey').value = '';
  $('f-key-hint').textContent = m.no_key_needed ? '(miễn phí · không cần key)' : (m.has_key ? '(đã lưu: ' + m.api_key_masked + ')' : '(chưa có key!)');
  syncKeyField();
  $('f-name').focus();
}

function providerLabel(p) {
  return { cf_ai: 'Cloudflare AI (Free)', opencode: 'OpenCode Zen (Free)', pollinations: 'Pollinations (Free)', gemini: 'Gemini', openai: 'OpenAI', anthropic: 'Claude', openai_compat: 'OpenAI-Compat' }[p] || p;
}

function renderModels() {
  const list = state.models || [];
  $('m-count').textContent = list.length;
  $('st-total').textContent = list.length;
  $('st-enabled').textContent = list.filter((m) => m.enabled && m.has_key).length;

  if (!list.length) {
    $('mlist').innerHTML = '<div class="empty">Chưa có model AI nào. Chọn một mẫu bên phải, dán API key và bấm <b>Lưu Model</b> để kích hoạt Trợ lý AI đa model trên web!</div>';
    return;
  }

  $('mlist').innerHTML = list.map((m) => {
    const cls = 'mcard' + (m.enabled ? '' : ' off') + (m.is_default ? ' def' : '');
    return '<div class="' + cls + '" data-mid="' + esc(m.id) + '">' +
      '<div class="mtop">' +
        '<div>' +
          '<div class="mname">' +
            esc(m.name) +
            ' <span class="pill p-' + esc(m.provider) + '">' + esc(providerLabel(m.provider)) + '</span>' +
            (m.badge ? ' <span class="pill">' + esc(m.badge) + '</span>' : '') +
            (m.is_default ? ' <span class="pill def">Mặc định</span>' : '') +
            (!m.has_key ? ' <span class="pill nokey">Thiếu API key</span>' : '') +
            (!m.enabled ? ' <span class="pill">Đang tắt</span>' : '') +
          '</div>' +
          '<div class="mmeta" style="margin-top:6px">' +
            '<span>ID: ' + esc(m.model_id) + '</span>' +
            '<span>Key: ' + esc(m.api_key_masked || 'chưa nhập') + '</span>' +
            '<span>Thứ tự: ' + esc(m.sort_order) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="mact">' +
          '<button type="button" class="btn sm ok" data-act="test">Thử ngay</button>' +
          (!m.is_default ? '<button type="button" class="btn sm" data-act="default">Đặt mặc định</button>' : '') +
          '<button type="button" class="btn sm" data-act="toggle">' + (m.enabled ? 'Tắt' : 'Bật') + '</button>' +
          '<button type="button" class="btn sm" data-act="edit">Sửa</button>' +
          '<button type="button" class="btn sm danger" data-act="del">Xóa</button>' +
        '</div>' +
      '</div>' +
      '<div class="mtest" data-testbox></div>' +
    '</div>';
  }).join('');

  $('mlist').querySelectorAll('.mcard').forEach((card) => {
    const id = card.dataset.mid;
    const m = list.find((x) => x.id === id);
    if (!m) return;
    card.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const act = btn.dataset.act;
        if (act === 'edit') return editModel(m);
        if (act === 'del') {
          if (!confirm('Xóa model "' + m.name + '"?')) return;
          try {
            await api('/api/admin/models/' + encodeURIComponent(id), { method: 'DELETE' });
            toast('Đã xóa model ' + m.name);
            await loadState();
          } catch (e) { toast(e.message, true); }
          return;
        }
        if (act === 'toggle' || act === 'default') {
          btn.disabled = true;
          try {
            await api('/api/admin/models', {
              method: 'POST',
              body: JSON.stringify({
                ...m,
                api_key: '', // giữ nguyên key cũ
                enabled: act === 'toggle' ? !m.enabled : true,
                is_default: act === 'default' ? true : !!m.is_default,
              }),
            });
            toast(act === 'default' ? 'Đã đặt làm mặc định' : (m.enabled ? 'Đã tắt model' : 'Đã bật model'));
            await loadState();
          } catch (e) { toast(e.message, true); }
          finally { btn.disabled = false; }
          return;
        }
        if (act === 'test') {
          const box = card.querySelector('[data-testbox]');
          box.className = 'mtest show';
          box.textContent = 'Đang gửi thử yêu cầu tới ' + m.name + '…';
          btn.disabled = true;
          try {
            const res = await api('/api/admin/models/' + encodeURIComponent(id) + '/test', { method: 'POST', body: '{}' });
            box.className = 'mtest show ok';
            box.textContent = '✓ Thành công (' + res.latency_ms + ' ms): ' + res.reply;
          } catch (e) {
            box.className = 'mtest show err';
            box.textContent = '✗ Lỗi: ' + e.message;
          } finally { btn.disabled = false; }
        }
      });
    });
  });
}

function renderSettings() {
  const s = state.settings || {};
  $('s-prompt').value = s.system_prompt || '';
  $('s-limit').value = s.daily_limit ?? '40';
  $('s-switch').checked = s.allow_model_switch !== '0';
  $('s-fallback').checked = s.auto_fallback !== '0';
  $('s-byok').checked = s.allow_byok !== '0';
}

function renderStats() {
  const st = state.stats || {};
  const total = Number(st.total_calls || 0);
  const ok = Number(st.ok_calls || 0);
  $('st-calls').textContent = total.toLocaleString('vi-VN');
  $('st-rate').textContent = total ? Math.round((ok * 100) / total) + '%' : '–';

  const byModel = st.by_model || [];
  $('tbl-by-model').innerHTML =
    '<tr><th>Model</th><th style="text-align:right">Lượt gọi</th><th style="text-align:right">OK</th><th style="text-align:right">TB (ms)</th></tr>' +
    (byModel.length
      ? byModel.map((r) => '<tr><td>' + esc(r.model_name) + '</td><td class="n">' + r.calls + '</td><td class="n">' + r.ok_calls + '</td><td class="n">' + Math.round(r.avg_ms || 0) + '</td></tr>').join('')
      : '<tr><td colspan="4" style="color:var(--ink3)">Chưa có dữ liệu</td></tr>');

  const recent = st.recent || [];
  $('tbl-recent').innerHTML =
    '<tr><th>Thời gian</th><th>Model</th><th>Trạng thái</th><th style="text-align:right">ms</th></tr>' +
    (recent.length
      ? recent.map((r) => '<tr><td>' + new Date(r.ts).toLocaleString('vi-VN') + '</td><td>' + esc(r.model_name) + '</td><td style="color:' + (r.ok ? 'var(--ok)' : 'var(--err)') + '">' + (r.ok ? 'OK' : esc(r.err || 'Lỗi').slice(0, 60)) + '</td><td class="n">' + (r.latency_ms || 0) + '</td></tr>').join('')
      : '<tr><td colspan="4" style="color:var(--ink3)">Chưa có nhật ký</td></tr>');
}

async function loadState() {
  const data = await api('/api/admin/state');
  state = data;
  renderModels();
  renderSettings();
  renderStats();
}

// Events
$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const code = $('code-input').value.trim();
  if (!code) return;
  $('btn-login').disabled = true;
  $('gate-err').textContent = '';
  try {
    sessionStorage.setItem(STORAGE_KEY, code);
    await api('/api/admin/auth', { method: 'POST', body: '{}' });
    $('code-input').value = '';
    showApp();
    await loadState();
    resetForm();
  } catch (err) {
    sessionStorage.removeItem(STORAGE_KEY);
    $('gate-err').textContent = err.message === 'Unauthorized' ? 'Mã bảo mật không chính xác.' : err.message;
  } finally {
    $('btn-login').disabled = false;
  }
});

$('btn-logout').addEventListener('click', () => {
  sessionStorage.removeItem(STORAGE_KEY);
  showGate('');
});

$('btn-reload').addEventListener('click', () => loadState().then(() => toast('Đã làm mới dữ liệu')).catch((e) => toast(e.message, true)));
$('btn-new').addEventListener('click', resetForm);
$('btn-reset').addEventListener('click', resetForm);
$('f-provider').addEventListener('change', syncKeyField);
$('btn-seed-free').addEventListener('click', async () => {
  $('btn-seed-free').disabled = true;
  try {
    const r = await api('/api/admin/seed-free', { method: 'POST', body: '{}' });
    toast(r.added ? ('Đã thêm ' + r.added + ' model miễn phí (không cần API key)') : 'Gói model miễn phí đã có sẵn!');
    await loadState();
  } catch (e) { toast(e.message, true); }
  finally { $('btn-seed-free').disabled = false; }
});
$('btn-sync-oc').addEventListener('click', async () => {
  $('btn-sync-oc').disabled = true;
  try {
    const r = await api('/api/admin/opencode-free');
    const list = r.models || [];
    if (!list.length) { toast('Không tìm thấy model free trên OpenCode', true); return; }
    OPENCODE_PRESETS = list.map((id, i) => ({
      label: id + ' (OC)',
      name: id.replace(/-free$/i, '').replace(/(^|-)([a-z])/g, (_, s, c) => (s ? ' ' : '') + c.toUpperCase()) + ' (OC)',
      provider: 'opencode',
      model_id: id,
      base_url: 'https://opencode.ai/zen/v1',
      badge: 'OpenCode Free',
      order: 6 + i,
    }));
    renderOpenCodePresets();
    toast('Đã cập nhật ' + list.length + ' model miễn phí mới nhất từ OpenCode Zen!');
  } catch (e) { toast(e.message, true); }
  finally { $('btn-sync-oc').disabled = false; }
});

$('model-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    id: $('f-id').value.trim() || undefined,
    name: $('f-name').value.trim(),
    provider: $('f-provider').value,
    model_id: $('f-model-id').value.trim(),
    base_url: $('f-baseurl').value.trim(),
    api_key: $('f-apikey').value.trim(),
    badge: $('f-badge').value.trim(),
    temperature: parseFloat($('f-temp').value) || 0.6,
    max_tokens: parseInt($('f-tokens').value, 10) || 700,
    sort_order: parseInt($('f-order').value, 10) || 10,
    enabled: $('f-enabled').checked,
    is_default: $('f-default').checked,
  };
  $('btn-save-model').disabled = true;
  try {
    await api('/api/admin/models', { method: 'POST', body: JSON.stringify(payload) });
    toast('Đã lưu model ' + payload.name);
    await loadState();
    resetForm();
  } catch (err) {
    toast(err.message, true);
  } finally {
    $('btn-save-model').disabled = false;
  }
});

$('settings-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('btn-save-settings').disabled = true;
  try {
    await api('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify({
        system_prompt: $('s-prompt').value.trim(),
        daily_limit: String(Math.max(0, parseInt($('s-limit').value, 10) || 0)),
        allow_model_switch: $('s-switch').checked ? '1' : '0',
        auto_fallback: $('s-fallback').checked ? '1' : '0',
        allow_byok: $('s-byok').checked ? '1' : '0',
      }),
    });
    toast('Đã lưu cấu hình trợ lý AI');
    await loadState();
  } catch (err) {
    toast(err.message, true);
  } finally {
    $('btn-save-settings').disabled = false;
  }
});

document.querySelectorAll('.tab').forEach((t) => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((x) => x.classList.remove('active'));
    t.classList.add('active');
    ['models', 'settings', 'logs'].forEach((k) => {
      $('tab-' + k).hidden = k !== t.dataset.tab;
    });
  });
});

renderPresets();
if (getCode()) {
  api('/api/admin/auth', { method: 'POST', body: '{}' })
    .then(() => { showApp(); return loadState(); })
    .then(() => resetForm())
    .catch(() => showGate(''));
} else {
  showGate('');
}
