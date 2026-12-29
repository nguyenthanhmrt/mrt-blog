export function createCustomerHeatmapLayer() {
  const HeatmapLayer = L.Layer.extend({
    initialize() {
      this._points = [];
      this._canvas = null;
    },

    setPoints(points) {
      this._points = Array.isArray(points) ? points : [];
      this._redraw();
      return this;
    },

    onAdd(map) {
      this._map = map;
      this._canvas = L.DomUtil.create("canvas", "leaflet-heatmap-canvas");
      this._canvas.style.position = "absolute";
      this._canvas.style.top = "0";
      this._canvas.style.left = "0";
      this._canvas.style.pointerEvents = "none";
      this._canvas.style.zIndex = "310";
      map.getPanes().overlayPane.appendChild(this._canvas);
      map.on("moveend zoomend resize viewreset", this._redraw, this);
      this._redraw();
    },

    onRemove(map) {
      map.off("moveend zoomend resize viewreset", this._redraw, this);
      if (this._canvas && this._canvas.parentNode) {
        this._canvas.parentNode.removeChild(this._canvas);
      }
      this._canvas = null;
    },

    _redraw() {
      if (!this._map || !this._canvas) return;
      const size = this._map.getSize();
      const topLeft = this._map.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(this._canvas, topLeft);
      this._canvas.width = size.x;
      this._canvas.height = size.y;

      const ctx = this._canvas.getContext("2d");
      ctx.clearRect(0, 0, size.x, size.y);
      if (!this._points.length) return;

      // 1. Vẽ cường độ alpha trên canvas xám
      const radius = Math.max(24, Math.min(54, this._map.getZoom() * 2.7));
      this._points.forEach((p) => {
        const pt = this._map.latLngToContainerPoint([p.lat, p.lng]);
        if (pt.x < -radius || pt.y < -radius || pt.x > size.x + radius || pt.y > size.y + radius) return;
        const grad = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, radius);
        const weight = p.weight || 0.72;
        grad.addColorStop(0, `rgba(0, 0, 0, ${weight})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Ánh xạ alpha -> bảng màu nhiệt (Xanh lam -> Lục -> Vàng -> Đỏ)
      const img = ctx.getImageData(0, 0, size.x, size.y);
      const data = img.data;
      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 8) continue;
        const t = a / 255;
        let r = 0, g = 0, b = 0;
        if (t < 0.35) {
          const k = t / 0.35;
          r = 20; g = Math.round(140 + 100 * k); b = 255;
        } else if (t < 0.65) {
          const k = (t - 0.35) / 0.3;
          r = Math.round(40 + 210 * k); g = 240; b = Math.round(220 * (1 - k));
        } else {
          const k = (t - 0.65) / 0.35;
          r = 255; g = Math.round(230 * (1 - k)); b = 20;
        }
        data[i] = r;
        data[i + 1] = g;
        data[i + 2] = b;
        data[i + 3] = Math.min(205, Math.round(a * 0.85));
      }
      ctx.putImageData(img, 0, 0);
    }
  });

  return new HeatmapLayer();
}
