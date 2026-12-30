/* X200 Pro — Pure JS ISO/IEC 18004 QR Generator (Version 1–5 ECC-L) + Realtime MQTT over WSS KTV Remote */
(function () {
  // ===== 1. QR CODE MATRIX GENERATOR (PURE JS, 0 DEPENDENCIES) =====
  const SPECS = [
    { v: 1, size: 21, total: 26, ec: 7, data: 19, align: -1 },
    { v: 2, size: 25, total: 44, ec: 10, data: 34, align: 18 },
    { v: 3, size: 29, total: 70, ec: 15, data: 55, align: 22 },
    { v: 4, size: 33, total: 100, ec: 20, data: 80, align: 26 },
    { v: 5, size: 37, total: 134, ec: 26, data: 108, align: 30 },
  ];
  const EXP = new Int32Array(512);
  const LOG = new Int32Array(256);
  let gx = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = gx;
    LOG[gx] = i;
    gx <<= 1;
    if (gx & 0x100) gx ^= 0x11D;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
  }
  function rsEncode(data, ecLen) {
    let gen = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(gen.length + 1).fill(0);
      const r = EXP[i];
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], r);
      }
      gen = next;
    }
    const res = new Int32Array(ecLen);
    for (const d of data) {
      const factor = d ^ res[0];
      for (let j = 0; j < ecLen - 1; j++) res[j] = res[j + 1];
      res[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return res;
  }

  function generateQrMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    const spec = SPECS.find((s) => bytes.length <= s.data - 2) || SPECS[SPECS.length - 1];
    const payload = bytes.slice(0, spec.data - 2);
    const bits = [];
    const pushBits = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(payload.length, 8);
    for (const b of payload) pushBits(b, 8);
    const maxBits = spec.data * 8;
    for (let i = 0; i < Math.min(4, maxBits - bits.length); i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = new Int32Array(spec.data);
    let idx = 0;
    for (let i = 0; i < bits.length && idx < spec.data; i += 8) {
      let v = 0;
      for (let k = 0; k < 8; k++) v = (v << 1) | bits[i + k];
      dataCw[idx++] = v;
    }
    let pad = true;
    while (idx < spec.data) {
      dataCw[idx++] = pad ? 0xEC : 0x11;
      pad = !pad;
    }
    const ecCw = rsEncode(dataCw, spec.ec);
    const all = new Int32Array(spec.total);
    all.set(dataCw, 0);
    all.set(ecCw, dataCw.length);

    const n = spec.size;
    const mod = Array.from({ length: n }, () => new Uint8Array(n));
    const fn = Array.from({ length: n }, () => new Uint8Array(n));
    const setFn = (r, c, d) => { if (r >= 0 && r < n && c >= 0 && c < n) { mod[r][c] = d ? 1 : 0; fn[r][c] = 1; } };

    const drawFinder = (t, l) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const d = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFn(t + dr, l + dc, d);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);
    for (let k = 8; k < n - 8; k++) { setFn(6, k, k % 2 === 0); setFn(k, 6, k % 2 === 0); }
    if (spec.align > 0) {
      const c0 = spec.align;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) setFn(c0 + dr, c0 + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }
    for (let k = 0; k <= 8; k++) { fn[8][k] = 1; fn[k][8] = 1; }
    for (let k = n - 8; k < n; k++) { fn[8][k] = 1; fn[k][8] = 1; }
    setFn(4 * spec.v + 9, 8, true);

    let bIdx = 0;
    const totBits = all.length * 8;
    let col = n - 1, up = true;
    while (col > 0) {
      if (col === 6) col--;
      for (let s = 0; s < n; s++) {
        const r = up ? n - 1 - s : s;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!fn[r][c]) {
            let bit = 0;
            if (bIdx < totBits) bit = (all[bIdx >>> 3] >>> (7 - (bIdx & 7))) & 1;
            bIdx++;
            mod[r][c] = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
          }
        }
      }
      col -= 2;
      up = !up;
    }

    const fmt = 0x77C4; // ECC-L + Mask 0
    for (let k = 0; k <= 5; k++) setFn(8, k, ((fmt >>> (14 - k)) & 1) === 1);
    setFn(8, 7, ((fmt >>> 8) & 1) === 1);
    setFn(8, 8, ((fmt >>> 7) & 1) === 1);
    setFn(7, 8, ((fmt >>> 6) & 1) === 1);
    for (let k = 9; k <= 14; k++) setFn(14 - k, 8, ((fmt >>> (14 - k)) & 1) === 1);
    for (let k = 0; k <= 7; k++) setFn(n - 1 - k, 8, ((fmt >>> (14 - k)) & 1) === 1);
    for (let k = 8; k <= 14; k++) setFn(8, n - 15 + k, ((fmt >>> (14 - k)) & 1) === 1);
    return mod;
  }

  function renderQrToCanvas(canvas, text) {
    const m = generateQrMatrix(text);
    const n = m.length;
    const size = canvas.width;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);
    const cell = size / n;
    ctx.fillStyle = '#000000';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (m[r][c]) ctx.fillRect(c * cell, r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  // ===== 2. MINIMAL MQTT v3.1.1 OVER WSS CLIENT (EMQX -> HIVEMQ FALLBACK) =====
  function encodeVarLen(len) {
    const out = [];
    let x = len;
    do {
      let b = x % 128;
      x = Math.floor(x / 128);
      if (x > 0) b |= 0x80;
      out.push(b);
    } while (x > 0);
    return out;
  }
  function encodeStr(s) {
    const b = new TextEncoder().encode(s);
    return [(b.length >> 8) & 0xFF, b.length & 0xFF, ...b];
  }
  function buildConnectPacket(clientId) {
    const payload = encodeStr(clientId);
    const vh = [0, 4, 77, 81, 84, 84, 4, 0x02, 0, 45]; // MQTT 3.1.1, clean session, keepalive 45s
    const rem = vh.length + payload.length;
    return new Uint8Array([0x10, ...encodeVarLen(rem), ...vh, ...payload]);
  }
  function buildSubscribePacket(pid, topic) {
    const body = [(pid >> 8) & 0xFF, pid & 0xFF, ...encodeStr(topic), 0];
    return new Uint8Array([0x82, ...encodeVarLen(body.length), ...body]);
  }
  function buildPublishPacket(topic, text) {
    const tb = encodeStr(topic);
    const pb = new TextEncoder().encode(text);
    const rem = tb.length + pb.length;
    return new Uint8Array([0x30, ...encodeVarLen(rem), ...tb, ...pb]);
  }

  class MqttKtvBridge {
    constructor() {
      this.ws = null;
      this.brokers = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
      this.brokerIdx = 0;
      this.roomId = '';
      this.role = 'host';
      this.connected = false;
      this.pingTimer = null;
      this.onMessage = null;
      this.onStatus = null;
      this.pid = 1;
    }

    connect(roomId, role, onMessage, onStatus) {
      this.disconnect();
      this.roomId = roomId;
      this.role = role;
      this.onMessage = onMessage;
      this.onStatus = onStatus;
      this._dial(0);
    }

    _dial(idx) {
      this.brokerIdx = idx;
      const url = this.brokers[idx % this.brokers.length];
      if (this.onStatus) this.onStatus('connecting', url);
      const ws = new WebSocket(url, 'mqtt');
      ws.binaryType = 'arraybuffer';
      this.ws = ws;

      let opened = false;
      const failTimer = setTimeout(() => {
        if (!opened && this.ws === ws) {
          try { ws.close(); } catch (_) {}
          if (idx + 1 < this.brokers.length) this._dial(idx + 1);
          else if (this.onStatus) this.onStatus('error', 'Không kết nối được máy chủ đồng bộ WSS');
        }
      }, 6500);

      ws.onopen = () => {
        opened = true;
        clearTimeout(failTimer);
        const cid = 'x200_' + this.role + '_' + Math.random().toString(36).slice(2, 9);
        ws.send(buildConnectPacket(cid));
      };

      ws.onmessage = (ev) => {
        const bytes = new Uint8Array(ev.data);
        this._parsePackets(bytes);
      };

      ws.onclose = () => {
        clearTimeout(failTimer);
        if (this.pingTimer) { clearInterval(this.pingTimer); this.pingTimer = null; }
        this.connected = false;
        if (this.onStatus) this.onStatus('closed', '');
      };

      ws.onerror = () => {
        clearTimeout(failTimer);
      };
    }

    _parsePackets(buf) {
      let off = 0;
      while (off < buf.length) {
        const type = buf[off] & 0xF0;
        let mult = 1, rem = 0, pos = off + 1;
        while (pos < buf.length) {
          const b = buf[pos++];
          rem += (b & 0x7F) * mult;
          if ((b & 0x80) === 0) break;
          mult *= 128;
        }
        const end = pos + rem;
        if (end > buf.length) break;

        if (type === 0x20) { // CONNACK
          this.connected = true;
          const topic = this.role === 'host'
            ? `x200ktv/${this.roomId}/cmd`
            : `x200ktv/${this.roomId}/state`;
          this.ws.send(buildSubscribePacket(this.pid++, topic));
          if (this.onStatus) this.onStatus('connected', this.brokers[this.brokerIdx]);
          this.pingTimer = setInterval(() => {
            if (this.ws && this.ws.readyState === 1) this.ws.send(new Uint8Array([0xC0, 0x00]));
          }, 28000);
        } else if (type === 0x30) { // PUBLISH
          const tLen = (buf[pos] << 8) | buf[pos + 1];
          const pStart = pos + 2 + tLen;
          const text = new TextDecoder().decode(buf.subarray(pStart, end));
          try {
            const json = JSON.parse(text);
            if (this.onMessage) this.onMessage(json);
          } catch (_) {}
        }
        off = end;
      }
    }

    publishState(obj) {
      if (!this.connected || !this.ws || this.ws.readyState !== 1) return;
      this.ws.send(buildPublishPacket(`x200ktv/${this.roomId}/state`, JSON.stringify(obj)));
    }

    publishCmd(obj) {
      if (!this.connected || !this.ws || this.ws.readyState !== 1) return;
      this.ws.send(buildPublishPacket(`x200ktv/${this.roomId}/cmd`, JSON.stringify(obj)));
    }

    disconnect() {
      if (this.pingTimer) { clearInterval(this.pingTimer); this.pingTimer = null; }
      if (this.ws) {
        try { this.ws.close(); } catch (_) {}
        this.ws = null;
      }
      this.connected = false;
    }
  }

  window.X200Remote = {
    generateQrMatrix,
    renderQrToCanvas,
    bridge: new MqttKtvBridge(),
  };
})();
