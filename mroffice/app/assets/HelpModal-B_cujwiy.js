import{r as S,j as e}from"./vendor-react-DM4H5rnV.js";import{a as F,u as W,b as ie,p as Q,t as ae}from"./index-xaV51v6v.js";import{ag as oe,X as D,l as U,aO as le,G as ce,w as de,as as he,B as Z,f as pe,b0 as Y,t as ge,aw as ue,aq as fe,c7 as me,c4 as xe,n as be,u as ye,b2 as ke}from"./vendor-lucide-D9r0xWD8.js";import{k as Se}from"./vendor-katex-DIwNa_gX.js";function T(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function H(o){const t=new TextEncoder().encode(o);let u="";for(let r=0;r<t.length;r++)u+=String.fromCharCode(t[r]);return`data:image/svg+xml;base64,${btoa(u)}`}const ve=[{id:"lines",vi:"Đường kẻ (10)",en:"Lines (10)"},{id:"rectangles",vi:"Hình chữ nhật (10)",en:"Rectangles (10)"},{id:"basic",vi:"Hình cơ bản (14)",en:"Basic Shapes (14)"},{id:"arrows",vi:"Mũi tên khối (10)",en:"Block Arrows (10)"},{id:"flowchart",vi:"Lưu đồ (10)",en:"Flowchart (10)"},{id:"stars",vi:"Sao & Băng rôn (10)",en:"Stars & Banners (10)"},{id:"callouts",vi:"Chú thích (10)",en:"Callouts (10)"},{id:"equations",vi:"Phương trình (10)",en:"Equations (10)"}];function P(o,t,u,r,c){const p=[];for(let m=0;m<u*2;m++){const y=m%2===0?r:c,i=Math.PI*m/u-Math.PI/2;p.push(`${(o+Math.cos(i)*y).toFixed(1)},${(t+Math.sin(i)*y).toFixed(1)}`)}return`<polygon points="${p.join(" ")}" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>`}function K(o,t,u,r,c,p=-90){const m=[],y=p*Math.PI/180;for(let i=0;i<u;i++){const d=y+2*Math.PI*i/u;m.push(`${(o+Math.cos(d)*r).toFixed(1)},${(t+Math.sin(d)*c).toFixed(1)}`)}return`<polygon points="${m.join(" ")}" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>`}const M=[{id:"ln-straight",cat:"lines",vi:"Đường thẳng",en:"Straight Line",isLine:!0,markup:'<line x1="12" y1="60" x2="188" y2="60" stroke="STROKE" stroke-width="SW" stroke-linecap="round"/>'},{id:"ln-arrow",cat:"lines",vi:"Mũi tên đơn",en:"Line Arrow",isLine:!0,markup:'<line x1="12" y1="60" x2="176" y2="60" stroke="STROKE" stroke-width="SW" stroke-linecap="round"/><polygon points="188,60 168,48 168,72" fill="STROKE"/>'},{id:"ln-biarrow",cat:"lines",vi:"Mũi tên 2 đầu",en:"Double Line Arrow",isLine:!0,markup:'<line x1="24" y1="60" x2="176" y2="60" stroke="STROKE" stroke-width="SW"/><polygon points="12,60 30,49 30,71" fill="STROKE"/><polygon points="188,60 170,49 170,71" fill="STROKE"/>'},{id:"ln-dashed",cat:"lines",vi:"Đường nét đứt",en:"Dashed Line",isLine:!0,markup:'<line x1="12" y1="60" x2="188" y2="60" stroke="STROKE" stroke-width="SW" stroke-dasharray="10 7" stroke-linecap="round"/>'},{id:"ln-dotted",cat:"lines",vi:"Đường chấm tròn",en:"Dotted Line",isLine:!0,markup:'<line x1="12" y1="60" x2="188" y2="60" stroke="STROKE" stroke-width="SW" stroke-dasharray="2 8" stroke-linecap="round"/>'},{id:"ln-elbow",cat:"lines",vi:"Đường gấp khúc L",en:"Elbow Connector",isLine:!0,markup:'<polyline points="16,24 100,24 100,96 184,96" fill="none" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ln-curve",cat:"lines",vi:"Đường cong S",en:"Curved Connector",isLine:!0,markup:'<path d="M16,90 C60,15 140,105 184,30" fill="none" stroke="STROKE" stroke-width="SW" stroke-linecap="round"/>'},{id:"ln-double",cat:"lines",vi:"Gạch đôi trang trí",en:"Double Rule",isLine:!0,markup:'<line x1="12" y1="54" x2="188" y2="54" stroke="STROKE" stroke-width="SW"/><line x1="12" y1="66" x2="188" y2="66" stroke="STROKE" stroke-width="SW"/>'},{id:"ln-centerdot",cat:"lines",vi:"Đường chấm giữa",en:"Center Dot Divider",isLine:!0,markup:'<line x1="12" y1="60" x2="188" y2="60" stroke="STROKE" stroke-width="SW" stroke-linecap="round"/><circle cx="100" cy="60" r="8" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"ln-barbell",cat:"lines",vi:"Đường 2 đầu tròn",en:"Dot-End Line",isLine:!0,markup:'<line x1="20" y1="60" x2="180" y2="60" stroke="STROKE" stroke-width="SW"/><circle cx="18" cy="60" r="7" fill="STROKE"/><circle cx="182" cy="60" r="7" fill="STROKE"/>'},{id:"rc-plain",cat:"rectangles",vi:"Chữ nhật chuẩn",en:"Rectangle",markup:'<rect x="12" y="14" width="176" height="92" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"rc-round",cat:"rectangles",vi:"Bo góc mềm",en:"Rounded Rectangle",markup:'<rect x="12" y="14" width="176" height="92" rx="16" ry="16" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"rc-pill",cat:"rectangles",vi:"Viên thuốc (Pill)",en:"Pill Shape",markup:'<rect x="12" y="22" width="176" height="76" rx="38" ry="38" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"rc-snip1",cat:"rectangles",vi:"Cắt 1 góc phải",en:"Snip Single Corner",markup:'<polygon points="12,14 162,14 188,40 188,106 12,106" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"rc-snip2top",cat:"rectangles",vi:"Cắt 2 góc trên",en:"Snip Top Corners",markup:'<polygon points="36,14 164,14 188,38 188,106 12,106 12,38" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"rc-snipdiag",cat:"rectangles",vi:"Cắt 2 góc chéo",en:"Snip Diagonal Corners",markup:'<polygon points="36,14 188,14 188,82 164,106 12,106 12,38" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"rc-roundtop",cat:"rectangles",vi:"Bo 2 góc trên",en:"Round Top Corners",markup:'<path d="M12,34 Q12,14 32,14 H168 Q188,14 188,34 V106 H12 Z" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"rc-double",cat:"rectangles",vi:"Khung viền đôi",en:"Double Border Box",markup:'<rect x="10" y="12" width="180" height="96" rx="8" fill="FILL" stroke="STROKE" stroke-width="SW"/><rect x="17" y="19" width="166" height="82" rx="4" fill="none" stroke="STROKE" stroke-width="1.5"/>'},{id:"rc-header",cat:"rectangles",vi:"Thẻ có thanh đầu",en:"Header Card",markup:'<rect x="12" y="12" width="176" height="96" rx="10" fill="FILL" stroke="STROKE" stroke-width="SW"/><path d="M12,22 Q12,12 22,12 H178 Q188,12 188,22 V36 H12 Z" fill="STROKE" opacity="0.22"/>'},{id:"rc-accentleft",cat:"rectangles",vi:"Khung vạch trái",en:"Left-Accent Box",markup:'<rect x="12" y="14" width="176" height="92" rx="8" fill="FILL" stroke="STROKE" stroke-width="SW"/><rect x="12" y="14" width="12" height="92" rx="4" fill="STROKE"/>'},{id:"bs-oval",cat:"basic",vi:"Hình tròn / Elip",en:"Oval / Circle",markup:'<ellipse cx="100" cy="60" rx="82" ry="48" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"bs-circle",cat:"basic",vi:"Tròn đều",en:"Perfect Circle",markup:'<circle cx="100" cy="60" r="48" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"bs-tri",cat:"basic",vi:"Tam giác cân",en:"Isosceles Triangle",markup:'<polygon points="100,10 184,108 16,108" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-rtri",cat:"basic",vi:"Tam giác vuông",en:"Right Triangle",markup:'<polygon points="20,14 20,106 184,106" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-diamond",cat:"basic",vi:"Hình thoi",en:"Diamond",markup:'<polygon points="100,10 186,60 100,110 14,60" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-pent",cat:"basic",vi:"Ngũ giác đều",en:"Pentagon",markup:K(100,63,5,56,52)},{id:"bs-hex",cat:"basic",vi:"Lục giác đều",en:"Hexagon",markup:K(100,60,6,74,50,0)},{id:"bs-oct",cat:"basic",vi:"Bát giác đều",en:"Octagon",markup:K(100,60,8,66,50,22.5)},{id:"bs-trap",cat:"basic",vi:"Hình thang",en:"Trapezoid",markup:'<polygon points="44,16 156,16 186,106 14,106" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-para",cat:"basic",vi:"Hình bình hành",en:"Parallelogram",markup:'<polygon points="42,16 186,16 158,106 14,106" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-heart",cat:"basic",vi:"Trái tim",en:"Heart",markup:'<path d="M100,106 C60,78 28,58 28,36 C28,20 42,12 56,12 C72,12 86,22 100,36 C114,22 128,12 144,12 C158,12 172,20 172,36 C172,58 140,78 100,106 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-bolt",cat:"basic",vi:"Tia chớp",en:"Lightning Bolt",markup:'<polygon points="116,8 52,66 94,66 78,112 148,50 106,50" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-cloud",cat:"basic",vi:"Đám mây",en:"Cloud",markup:'<path d="M52,96 H154 A24,24 0 0,0 158,48 A34,34 0 0,0 94,26 A28,28 0 0,0 44,44 A26,26 0 0,0 52,96 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"bs-donut",cat:"basic",vi:"Vành khuyên",en:"Donut Ring",markup:'<path d="M100,12 A48,48 0 1,0 100,108 A48,48 0 1,0 100,12 Z M100,34 A26,26 0 1,1 100,86 A26,26 0 1,1 100,34 Z" fill="FILL" fill-rule="evenodd" stroke="STROKE" stroke-width="SW"/>'},{id:"ar-right",cat:"arrows",vi:"Mũi tên phải",en:"Right Arrow",markup:'<polygon points="14,38 128,38 128,16 188,60 128,104 128,82 14,82" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-left",cat:"arrows",vi:"Mũi tên trái",en:"Left Arrow",markup:'<polygon points="186,38 72,38 72,16 12,60 72,104 72,82 186,82" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-up",cat:"arrows",vi:"Mũi tên lên",en:"Up Arrow",markup:'<polygon points="100,10 154,54 124,54 124,110 76,110 76,54 46,54" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-down",cat:"arrows",vi:"Mũi tên xuống",en:"Down Arrow",markup:'<polygon points="100,110 154,66 124,66 124,10 76,10 76,66 46,66" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-leftright",cat:"arrows",vi:"Mũi tên 2 chiều ngang",en:"Left-Right Arrow",markup:'<polygon points="12,60 56,20 56,42 144,42 144,20 188,60 144,100 144,78 56,78 56,100" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-updown",cat:"arrows",vi:"Mũi tên 2 chiều dọc",en:"Up-Down Arrow",markup:'<polygon points="100,10 142,42 118,42 118,78 142,78 100,110 58,78 82,78 82,42 58,42" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-quad",cat:"arrows",vi:"Mũi tên 4 chiều",en:"Quad Arrow",markup:'<polygon points="100,8 122,30 110,30 110,50 144,50 144,38 176,60 144,82 144,70 110,70 110,90 122,90 100,112 78,90 90,90 90,70 56,70 56,82 24,60 56,38 56,50 90,50 90,30 78,30" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-chevron",cat:"arrows",vi:"Mũi tên tiến trình",en:"Chevron Process",markup:'<polygon points="14,18 146,18 186,60 146,102 14,102 52,60" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-pentagon",cat:"arrows",vi:"Mũi tên khối ngũ giác",en:"Home Plate Arrow",markup:'<polygon points="14,18 148,18 188,60 148,102 14,102" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"ar-uturn",cat:"arrows",vi:"Mũi tên quay đầu",en:"U-Turn Arrow",markup:'<path d="M44,104 V46 A42,32 0 0,1 128,46 V68 H152 L114,106 L76,68 H100 V46 A16,12 0 0,0 72,46 V104 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"fc-process",cat:"flowchart",vi:"Tiến trình (Process)",en:"Process",markup:'<rect x="14" y="18" width="172" height="84" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"fc-decision",cat:"flowchart",vi:"Quyết định (Decision)",en:"Decision",markup:'<polygon points="100,10 186,60 100,110 14,60" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"fc-data",cat:"flowchart",vi:"Dữ liệu (Input/Output)",en:"Data I/O",markup:'<polygon points="40,18 186,18 160,102 14,102" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"fc-term",cat:"flowchart",vi:"Bắt đầu / Kết thúc",en:"Terminator",markup:'<rect x="14" y="24" width="172" height="72" rx="36" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"fc-doc",cat:"flowchart",vi:"Tài liệu (Document)",en:"Document",markup:'<path d="M16,16 H184 V92 Q142,76 100,96 Q58,114 16,96 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"fc-db",cat:"flowchart",vi:"Cơ sở dữ liệu (DB)",en:"Database Cylinder",markup:'<path d="M30,28 A70,16 0 0,1 170,28 V92 A70,16 0 0,1 30,92 Z" fill="FILL" stroke="STROKE" stroke-width="SW"/><ellipse cx="100" cy="28" rx="70" ry="16" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"fc-predef",cat:"flowchart",vi:"Tiến trình con",en:"Predefined Process",markup:'<rect x="14" y="18" width="172" height="84" fill="FILL" stroke="STROKE" stroke-width="SW"/><line x1="34" y1="18" x2="34" y2="102" stroke="STROKE" stroke-width="SW"/><line x1="166" y1="18" x2="166" y2="102" stroke="STROKE" stroke-width="SW"/>'},{id:"fc-delay",cat:"flowchart",vi:"Chờ xử lý (Delay)",en:"Delay",markup:'<path d="M20,18 H130 A48,42 0 0,1 130,102 H20 Z" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"fc-manual",cat:"flowchart",vi:"Nhập thủ công",en:"Manual Input",markup:'<polygon points="16,36 184,14 184,104 16,104" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"fc-store",cat:"flowchart",vi:"Lưu trữ nội bộ",en:"Internal Storage",markup:'<rect x="14" y="18" width="172" height="84" fill="FILL" stroke="STROKE" stroke-width="SW"/><line x1="38" y1="18" x2="38" y2="102" stroke="STROKE" stroke-width="SW"/><line x1="14" y1="40" x2="186" y2="40" stroke="STROKE" stroke-width="SW"/>'},{id:"st-4",cat:"stars",vi:"Sao 4 cánh",en:"4-Point Star",markup:P(100,60,4,50,18)},{id:"st-5",cat:"stars",vi:"Sao 5 cánh",en:"5-Point Star",markup:P(100,62,5,52,22)},{id:"st-6",cat:"stars",vi:"Sao 6 cánh",en:"6-Point Star",markup:P(100,60,6,52,26)},{id:"st-8",cat:"stars",vi:"Sao 8 cánh",en:"8-Point Star",markup:P(100,60,8,52,28)},{id:"st-12",cat:"stars",vi:"Sao 12 cánh",en:"12-Point Seal",markup:P(100,60,12,52,36)},{id:"st-16",cat:"stars",vi:"Huy hiệu 16 tia",en:"16-Point Badge",markup:P(100,60,16,52,40)},{id:"st-ribbon",cat:"stars",vi:"Dải ruy-băng",en:"Ribbon Banner",markup:'<polygon points="10,24 190,24 172,60 190,96 10,96 28,60" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"st-scroll",cat:"stars",vi:"Cuộn giấy ngang",en:"Horizontal Scroll",markup:'<path d="M24,20 H176 A14,14 0 0,1 190,34 V86 A14,14 0 0,1 176,100 H24 A14,14 0 0,1 10,86 V34 A14,14 0 0,1 24,20 Z" fill="FILL" stroke="STROKE" stroke-width="SW"/><line x1="28" y1="20" x2="28" y2="100" stroke="STROKE" stroke-width="1.5"/><line x1="172" y1="20" x2="172" y2="100" stroke="STROKE" stroke-width="1.5"/>'},{id:"st-shield",cat:"stars",vi:"Khiên bảo vệ",en:"Shield Badge",markup:'<path d="M100,10 L172,26 V64 C172,92 138,108 100,114 C62,108 28,92 28,64 V26 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"st-bookmark",cat:"stars",vi:"Thẻ đánh dấu",en:"Bookmark Tag",markup:'<polygon points="44,10 156,10 156,110 100,84 44,110" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-rect-l",cat:"callouts",vi:"Chú thích vuông trái",en:"Rect Callout Left",markup:'<path d="M14,12 H186 V84 H80 L46,112 L54,84 H14 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-rect-r",cat:"callouts",vi:"Chú thích vuông phải",en:"Rect Callout Right",markup:'<path d="M14,12 H186 V84 H146 L154,112 L120,84 H14 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-round",cat:"callouts",vi:"Chú thích bo góc",en:"Rounded Callout",markup:'<path d="M24,12 H176 Q186,12 186,22 V74 Q186,84 176,84 H82 L50,110 L58,84 H24 Q14,84 14,74 V22 Q14,12 24,12 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-oval",cat:"callouts",vi:"Bong bóng bầu dục",en:"Oval Speech Bubble",markup:'<path d="M100,12 C148,12 186,30 186,52 C186,74 148,92 100,92 C90,92 80,91 70,89 L42,110 L52,84 C28,77 14,65 14,52 C14,30 52,12 100,12 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-thought",cat:"callouts",vi:"Bong bóng suy nghĩ",en:"Thought Cloud",markup:'<ellipse cx="105" cy="48" rx="74" ry="34" fill="FILL" stroke="STROKE" stroke-width="SW"/><circle cx="54" cy="92" r="8" fill="FILL" stroke="STROKE" stroke-width="SW"/><circle cx="36" cy="106" r="5" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"co-top",cat:"callouts",vi:"Chú thích mũi tên trên",en:"Top Pointer Callout",markup:'<path d="M14,32 H84 L100,10 L116,32 H186 V108 H14 Z" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-note",cat:"callouts",vi:"Giấy nhớ gấp góc",en:"Folded Corner Note",markup:'<polygon points="16,12 184,12 184,82 154,108 16,108" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/><polyline points="154,108 154,82 184,82" fill="none" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"co-tag",cat:"callouts",vi:"Nhãn giá / Thẻ treo",en:"Hanging Tag",markup:'<polygon points="14,60 44,18 186,18 186,102 44,102" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/><circle cx="44" cy="60" r="7" fill="#ffffff" stroke="STROKE" stroke-width="SW"/>'},{id:"co-warn",cat:"callouts",vi:"Biển cảnh báo",en:"Warning Triangle",markup:'<polygon points="100,12 182,106 18,106" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/><line x1="100" y1="42" x2="100" y2="76" stroke="STROKE" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="91" r="4" fill="STROKE"/>'},{id:"co-quote",cat:"callouts",vi:"Khung trích dẫn",en:"Quote Frame",markup:'<rect x="14" y="14" width="172" height="92" rx="12" fill="FILL" stroke="STROKE" stroke-width="SW"/><text x="26" y="48" font-size="36" font-family="Georgia,serif" font-weight="900" fill="STROKE" opacity="0.45">“</text>'},{id:"eq-plus",cat:"equations",vi:"Dấu cộng (+)",en:"Plus (+)",markup:'<polygon points="82,16 118,16 118,42 144,42 144,78 118,78 118,104 82,104 82,78 56,78 56,42 82,42" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/>'},{id:"eq-minus",cat:"equations",vi:"Dấu trừ (−)",en:"Minus (−)",markup:'<rect x="44" y="44" width="112" height="32" rx="4" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"eq-mult",cat:"equations",vi:"Dấu nhân (×)",en:"Multiply (×)",markup:'<g transform="rotate(45 100 60)"><polygon points="84,16 116,16 116,44 144,44 144,76 116,76 116,104 84,104 84,76 56,76 56,44 84,44" fill="FILL" stroke="STROKE" stroke-width="SW" stroke-linejoin="round"/></g>'},{id:"eq-div",cat:"equations",vi:"Dấu chia (÷)",en:"Divide (÷)",markup:'<rect x="46" y="47" width="108" height="26" rx="4" fill="FILL" stroke="STROKE" stroke-width="SW"/><circle cx="100" cy="24" r="13" fill="FILL" stroke="STROKE" stroke-width="SW"/><circle cx="100" cy="96" r="13" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"eq-eq",cat:"equations",vi:"Dấu bằng (=)",en:"Equal (=)",markup:'<rect x="46" y="30" width="108" height="22" rx="4" fill="FILL" stroke="STROKE" stroke-width="SW"/><rect x="46" y="68" width="108" height="22" rx="4" fill="FILL" stroke="STROKE" stroke-width="SW"/>'},{id:"eq-neq",cat:"equations",vi:"Dấu khác (≠)",en:"Not Equal (≠)",markup:'<rect x="46" y="32" width="108" height="20" rx="3" fill="FILL" stroke="STROKE" stroke-width="SW"/><rect x="46" y="68" width="108" height="20" rx="3" fill="FILL" stroke="STROKE" stroke-width="SW"/><line x1="128" y1="12" x2="72" y2="108" stroke="STROKE" stroke-width="8" stroke-linecap="round"/>'},{id:"eq-approx",cat:"equations",vi:"Dấu xấp xỉ (≈)",en:"Approximately (≈)",markup:'<path d="M44,46 Q72,24 100,46 T156,46" fill="none" stroke="STROKE" stroke-width="10" stroke-linecap="round"/><path d="M44,76 Q72,54 100,76 T156,76" fill="none" stroke="STROKE" stroke-width="10" stroke-linecap="round"/>'},{id:"eq-ge",cat:"equations",vi:"Lớn hơn hoặc bằng (≥)",en:"Greater or Equal (≥)",markup:'<polyline points="56,22 142,52 56,82" fill="none" stroke="STROKE" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><line x1="56" y1="100" x2="142" y2="100" stroke="STROKE" stroke-width="10" stroke-linecap="round"/>'},{id:"eq-le",cat:"equations",vi:"Nhỏ hơn hoặc bằng (≤)",en:"Less or Equal (≤)",markup:'<polyline points="142,22 56,52 142,82" fill="none" stroke="STROKE" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><line x1="56" y1="100" x2="142" y2="100" stroke="STROKE" stroke-width="10" stroke-linecap="round"/>'},{id:"eq-brace",cat:"equations",vi:"Ngoặc nhọn { }",en:"Curly Braces { }",markup:'<path d="M68,14 Q48,14 48,34 V46 Q48,60 32,60 Q48,60 48,74 V86 Q48,106 68,106" fill="none" stroke="STROKE" stroke-width="6" stroke-linecap="round"/><path d="M132,14 Q152,14 152,34 V46 Q152,60 168,60 Q152,60 152,74 V86 Q152,106 132,106" fill="none" stroke="STROKE" stroke-width="6" stroke-linecap="round"/>'}];function _e(o){return M.find(t=>t.id===o)??M[11]}function Fe(o){if(!o||!o.trim())return null;try{const t=JSON.parse(o);return!t||typeof t.shapeId!="string"?null:{shapeId:t.shapeId,fill:typeof t.fill=="string"?t.fill:"#dbeafe",stroke:typeof t.stroke=="string"?t.stroke:"#2563eb",strokeWidth:typeof t.strokeWidth=="number"&&Number.isFinite(t.strokeWidth)?t.strokeWidth:3,shadow:!!t.shadow,text:typeof t.text=="string"?t.text:"",textColor:typeof t.textColor=="string"?t.textColor:"#1e3a8a",fontSize:typeof t.fontSize=="number"&&Number.isFinite(t.fontSize)?t.fontSize:16}}catch{return null}}const we=/^(#[0-9a-fA-F]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|hsla?\(\s*\d{1,3}\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|transparent|none|currentColor|[a-zA-Z]{3,20})$/;function G(o,t){if(typeof o!="string")return t;const u=o.trim();return we.test(u)?u:t}function Te(o){return String(o||"sh").replace(/[^a-zA-Z0-9_-]/g,"")||"sh"}function je(o,t,u="sh"){const r=G(t.fill,"#dbeafe"),c=G(t.stroke,"#2563eb"),p=typeof t.strokeWidth=="number"&&Number.isFinite(t.strokeWidth)?Math.max(0,Math.min(40,t.strokeWidth)):3,m=Te(u),y=o.markup.replace(/FILL/g,r).replace(/STROKE/g,c).replace(/SW/g,String(p)).replace(/stroke-width="/g,'vector-effect="non-scaling-stroke" stroke-width="');return`${t.shadow?`<defs><filter id="${m}" x="-15%" y="-15%" width="130%" height="140%"><feDropShadow dx="2" dy="4" stdDeviation="3.5" flood-color="rgba(15,23,42,0.28)"/></filter></defs>`:""}<g${t.shadow?` filter="url(#${m})"`:""}>${y}</g>`}function X(o,t){const u=je(o,t,"sh"),r=typeof t.fontSize=="number"&&Number.isFinite(t.fontSize)&&t.fontSize>0?Math.min(200,t.fontSize):16,c=G(t.textColor,"#1e3a8a"),m=t.includeText!==!1&&t.text.trim()&&!o.isLine?`<text x="100" y="60" dominant-baseline="central" text-anchor="middle" font-family="Arial, sans-serif" font-size="${r}" font-weight="700" fill="${c}">${T(t.text.trim())}</text>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="156" viewBox="0 0 200 120" preserveAspectRatio="none">${u}${m}</svg>`}function We({open:o,onClose:t,onInsert:u,initial:r}){const[c]=F(),p=W(),[m,y]=S.useState("rectangles"),[i,d]=S.useState(""),[f,h]=S.useState(M[11]),[s,n]=S.useState("#dbeafe"),[a,x]=S.useState("#2563eb"),[g,l]=S.useState(3),[v,_]=S.useState(!0),[b,w]=S.useState(""),[j,L]=S.useState("#1e3a8a"),[O,R]=S.useState(16);S.useEffect(()=>{if(o)if(r){const k=_e(r.shapeId);h(k),y(k.cat),d(""),n(r.fill||"#dbeafe"),x(r.stroke||"#2563eb"),l(r.strokeWidth??3),_(!!r.shadow),w(r.text||""),L(r.textColor||"#1e3a8a"),R(r.fontSize||16)}else h(M[11]),y("rectangles"),d(""),n("#dbeafe"),x("#2563eb"),l(3),_(!0),w(""),L("#1e3a8a"),R(16)},[o,r]);const $=S.useMemo(()=>{const k=i.trim().toLowerCase();return k?M.filter(C=>C.vi.toLowerCase().includes(k)||C.en.toLowerCase().includes(k)):M.filter(C=>C.cat===m)},[m,i]);if(!o)return null;const N=!!r,I={shapeId:f.id,fill:s,stroke:a,strokeWidth:g,shadow:v,text:b,textColor:j,fontSize:O},A=X(f,I);return e.jsx("div",{className:"modal-backdrop no-print",onClick:t,children:e.jsxs("div",{className:"modal-card",style:{width:"min(820px, 95vw)",maxHeight:"88vh"},onClick:k=>k.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(oe,{size:15,color:"var(--accent)"})," ",N?p("Sửa hình khối","Edit Shape"):p(`Thư viện Hình khối (${M.length} hình)`,`Shape Gallery (${M.length} shapes)`)]}),e.jsx("button",{type:"button",className:"btn btn-icon",onClick:t,children:e.jsx(D,{size:15})})]}),e.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx(U,{size:13,style:{position:"absolute",left:8,color:"var(--text-muted)"}}),e.jsx("input",{className:"input-field",style:{paddingLeft:26,width:190,height:28,fontSize:12},placeholder:p("Tìm tên hình khối...","Search shapes..."),value:i,onChange:k=>d(k.target.value)})]}),e.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap",flex:1},children:ve.map(k=>e.jsx("button",{type:"button",className:`btn ${!i&&m===k.id?"btn-primary":""}`,style:{height:26,padding:"0 8px",fontSize:11.5},onClick:()=>{d(""),y(k.id)},children:c==="en"?k.en:k.vi},k.id))})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1.45fr 1fr",gap:12,minHeight:300},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(84px, 1fr))",gap:6,maxHeight:340,overflowY:"auto",padding:4,alignContent:"start"},children:$.map(k=>{const C=X(k,{fill:"#e0f2fe",stroke:"#2563eb",strokeWidth:3.5,shadow:!1,text:"",textColor:"#0f172a",fontSize:16}),E=k.id===f.id;return e.jsxs("button",{type:"button",className:`btn ${E?"active":""}`,style:{flexDirection:"column",padding:"6px 4px",height:76,gap:3,borderColor:E?"var(--accent)":void 0},onClick:()=>h(k),title:c==="en"?k.en:k.vi,children:[e.jsx("img",{src:H(C),alt:"",style:{width:54,height:34,objectFit:"contain"}}),e.jsx("span",{style:{fontSize:10,color:"var(--text-secondary)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",width:"100%",textAlign:"center"},children:c==="en"?k.en:k.vi})]},k.id)})}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,padding:10,borderRadius:10,background:"var(--bg-surface-2)",border:"1px solid var(--border)"},children:[e.jsx("div",{style:{fontWeight:700,fontSize:13},children:c==="en"?f.en:f.vi}),e.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:130,borderRadius:8,background:"var(--bg-surface)",border:"1px dashed var(--border)"},children:e.jsx("img",{src:H(A),alt:"preview",style:{maxWidth:"92%",maxHeight:115}})}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:12},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4},children:[e.jsx("span",{children:p("Màu nền","Fill")}),e.jsx("input",{type:"color","aria-label":p("Màu nền","Fill"),value:s,onChange:k=>n(k.target.value),style:{width:32,height:24}})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4},children:[e.jsx("span",{children:p("Màu viền","Stroke")}),e.jsx("input",{type:"color","aria-label":p("Màu viền","Stroke"),value:a,onChange:k=>x(k.target.value),style:{width:32,height:24}})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4},children:[e.jsxs("span",{children:[p("Độ dày","Width")," (",g,")"]}),e.jsx("input",{type:"range",min:1,max:10,value:g,onChange:k=>l(Number(k.target.value)),style:{width:68}})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4},children:[e.jsx("span",{children:p("Màu chữ","Text")}),e.jsx("input",{type:"color","aria-label":p("Màu chữ","Text"),value:j,onChange:k=>L(k.target.value),style:{width:32,height:24}})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4},children:[e.jsx("span",{children:p("Cỡ chữ","Font size")}),e.jsx("input",{type:"number",min:8,max:72,className:"input-field","aria-label":p("Cỡ chữ","Font size"),value:O,onChange:k=>R(Math.max(8,Math.min(72,Number(k.target.value)||16))),style:{width:58,height:24,fontSize:12,padding:"0 4px"}})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:v,onChange:k=>_(k.target.checked)}),e.jsx("span",{children:p("Đổ bóng","Shadow")})]})]}),!f.isLine&&e.jsx("input",{className:"input-field",style:{fontSize:12},placeholder:p("Chữ bên trong hình (tùy chọn)...","Label inside shape (optional)..."),value:b,onChange:k=>w(k.target.value)}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6,marginTop:"auto"},children:[e.jsx("button",{type:"button",className:"btn",onClick:t,children:p("Hủy","Cancel")}),e.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>{u({svg:A,dataUrl:H(A),widthPx:f.isLine?420:260,label:c==="en"?f.en:f.vi,shapeSpec:I}),t()},children:N?p("Cập nhật","Update"):p("Chèn Hình khối","Insert Shape")})]})]})]})]})]})})}const z=[{id:"list",vi:"Danh sách",en:"List",variants:["Thẻ ngang","Cột đứng","Lưới 2 cột"]},{id:"process",vi:"Quy trình",en:"Process",variants:["Mũi tên Chevron","Hộp nối mũi tên","Bậc thang"]},{id:"cycle",vi:"Chu trình",en:"Cycle",variants:["Vòng tròn mũi tên","Vòng tâm lõi","Bánh răng khối"]},{id:"hierarchy",vi:"Phân cấp",en:"Hierarchy",variants:["Sơ đồ tổ chức","Cây ngang trái→phải","Phân cấp khung bo"]},{id:"venn",vi:"Quan hệ (Venn)",en:"Relationship",variants:["Venn giao nhau","Vòng đồng tâm","Đối xứng 2 cực"]},{id:"matrix",vi:"Ma trận 2×2",en:"Matrix",variants:["4 Ô vuông","Ma trận có tâm","Khối bo góc"]},{id:"pyramid",vi:"Kim tự tháp",en:"Pyramid",variants:["Tháp chuẩn","Tháp đảo ngược","Tháp tách lớp"]},{id:"timeline",vi:"Dòng thời gian",en:"Timeline",variants:["Trục ngang","Mốc xen kẽ trên/dưới","Trục dọc"]}],J=[{name:"Xanh Chuyên nghiệp",colors:["#2563eb","#0284c7","#0d9488","#4f46e5","#0369a1"]},{name:"Giáo dục Tươi sáng",colors:["#ea580c","#16a34a","#2563eb","#9333ea","#d97706"]},{name:"Ngọc Lục Bảo",colors:["#059669","#10b981","#0d9488","#15803d","#047857"]},{name:"Ấm áp Đỏ Cam",colors:["#dc2626","#ea580c","#d97706","#b91c1c","#c2410c"]}];function Oe(o){let t=0;for(const r of o)if(r==="	")t+=2;else if(r===" ")t+=1;else break;const u=o.slice(o.search(/\S/)===-1?o.length:o.search(/\S/));return/^[-•*]\s+/.test(u)&&t===0&&(t=2),t}function Ce(o){const t=o.split(/\r?\n/).filter(c=>c.trim().length>0),u=[],r=[];for(const c of t){const p=Oe(c),m=c.replace(/^\s*[-•*]?\s*/,"").trim();if(!m)continue;const y={label:m,children:[],subNodes:[]};for(;r.length>0&&r[r.length-1].indent>=p;)r.pop();if(r.length===0)u.push(y);else{const i=r[r.length-1].node;i.subNodes.push(y),i.children.push(m)}r.push({indent:p,node:y})}return u.length>0?u:[{label:"Mục 1",children:[],subNodes:[]},{label:"Mục 2",children:[],subNodes:[]},{label:"Mục 3",children:[],subNodes:[]}]}function ne(o){const t=[];for(const u of o.subNodes){t.push(u.label);for(const r of ne(u))t.push(r)}return t}function Le(o,t,u,r){const m=u.slice(0,6),y=Math.max(1,m.length);let i="";if(o==="list")if(t===0){const f=Math.floor((640-12*(y-1))/y);m.forEach((h,s)=>{const n=20+s*(f+12),a=r[s%r.length];i+=`<rect x="${n}" y="30" width="${f}" height="250" rx="14" fill="${a}18" stroke="${a}" stroke-width="2.5"/>`,i+=`<rect x="${n}" y="30" width="${f}" height="46" rx="12" fill="${a}"/>`,i+=`<text x="${n+f/2}" y="59" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="14" font-weight="700">${T(h.label.slice(0,22))}</text>`,h.children.slice(0,4).forEach((x,g)=>{i+=`<text x="${n+12}" y="${105+g*34}" fill="#1e293b" font-family="Arial,sans-serif" font-size="12.5">• ${T(x.slice(0,24))}</text>`})})}else if(t===1){const d=Math.min(54,Math.floor(284/y)-8);m.forEach((f,h)=>{const s=18+h*(d+10),n=r[h%r.length];i+=`<rect x="24" y="${s}" width="44" height="${d}" rx="10" fill="${n}"/>`,i+=`<text x="46" y="${s+d/2+5}" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="15" font-weight="800">${h+1}</text>`,i+=`<rect x="78" y="${s}" width="578" height="${d}" rx="10" fill="${n}14" stroke="${n}" stroke-width="2"/>`,i+=`<text x="94" y="${s+d/2+5}" fill="#0f172a" font-family="Arial,sans-serif" font-size="14" font-weight="700">${T(f.label)}${f.children.length?" — "+T(f.children.join(", ")):""}</text>`})}else m.forEach((s,n)=>{const a=24+n%2*326,x=20+Math.floor(n/2)*100,g=r[n%r.length];i+=`<rect x="${a}" y="${x}" width="306" height="86" rx="12" fill="${g}15" stroke="${g}" stroke-width="2.5"/>`,i+=`<rect x="${a}" y="${x}" width="10" height="86" rx="4" fill="${g}"/>`,i+=`<text x="${a+22}" y="${x+34}" fill="${g}" font-family="Arial,sans-serif" font-size="14.5" font-weight="800">${T(s.label.slice(0,28))}</text>`,s.children[0]&&(i+=`<text x="${a+22}" y="${x+60}" fill="#334155" font-family="Arial,sans-serif" font-size="12">${T(s.children.join(" • ").slice(0,42))}</text>`)});else if(o==="process"){const d=Math.floor((636-(y-1)*14)/y);m.forEach((f,h)=>{const s=22+h*(d+14),n=t===2?210-h*Math.floor(140/Math.max(1,y-1)):95,a=r[h%r.length],x=ne(f);if(t===0){const g=x.length>0,l=g?36:95,v=g?86:155,_=g?136:215;i+=`<polygon points="${s},${l} ${s+d-16},${l} ${s+d+4},${v} ${s+d-16},${_} ${s},${_} ${h===0?s:s+16},${v}" fill="${a}" stroke="#fff" stroke-width="2"/>`,i+=`<text x="${s+d/2+2}" y="${v+4}" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="13" font-weight="700">${T(f.label.slice(0,18))}</text>`,g&&(i+=`<rect x="${s+4}" y="${_+10}" width="${d-8}" height="${Math.min(148,22+x.slice(0,4).length*28)}" rx="10" fill="#ffffff" stroke="${a}" stroke-width="1.5"/>`,x.slice(0,4).forEach((b,w)=>{i+=`<text x="${s+12}" y="${_+34+w*28}" fill="#1e293b" font-family="Arial,sans-serif" font-size="11.5">• ${T(b.slice(0,20))}</text>`}))}else i+=`<rect x="${s}" y="${n}" width="${d}" height="90" rx="12" fill="${a}" stroke="#fff" stroke-width="2"/>`,i+=`<text x="${s+d/2}" y="${n+42}" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="13.5" font-weight="700">${T(f.label.slice(0,20))}</text>`,x[0]&&(i+=`<text x="${s+d/2}" y="${n+66}" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-family="Arial,sans-serif" font-size="11">${T(x.slice(0,2).join(" • ").slice(0,24))}</text>`),h<y-1&&t===1&&(i+=`<polygon points="${s+d+2},${n+38} ${s+d+12},${n+45} ${s+d+2},${n+52}" fill="#64748b"/>`)})}else if(o==="cycle")i+=`<circle cx="340" cy="160" r="104" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="${t===2?"8 5":"none"}"/>`,t===1&&(i+=`<circle cx="340" cy="160" r="42" fill="${r[0]}22" stroke="${r[0]}" stroke-width="2.5"/><text x="340" y="165" text-anchor="middle" fill="${r[0]}" font-family="Arial,sans-serif" font-size="13" font-weight="800">CHU TRÌNH</text>`),m.forEach((s,n)=>{const a=2*Math.PI*n/y-Math.PI/2,x=340+Math.cos(a)*104,g=160+Math.sin(a)*104,l=r[n%r.length];i+=`<rect x="${x-62}" y="${g-24}" width="124" height="48" rx="${t===0?24:10}" fill="${l}" stroke="#fff" stroke-width="2.5"/>`,i+=`<text x="${x}" y="${g+5}" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="12.5" font-weight="700">${T(s.label.slice(0,17))}</text>`});else if(o==="hierarchy"){const d=u.length===1||u[0].subNodes.length>0?u[0]:{label:u[0].label,children:u.slice(1).map(a=>a.label),subNodes:u.slice(1)},f=a=>a.subNodes.length===0?1:1+Math.max(...a.subNodes.map(f)),h=a=>a.subNodes.length===0?1:a.subNodes.reduce((x,g)=>x+h(g),0),s=Math.min(4,Math.max(1,f(d))),n=Math.max(1,h(d));if(t===1){const a=Math.floor((640-(s-1)*32)/s),x=Math.min(46,Math.max(28,Math.floor((292-(n-1)*8)/n))),g=(l,v,_,b)=>{const w=20+v*(a+32),j=(_+b)/2,L=j-x/2,O=r[v%r.length],R=v===0;if(i+=`<rect x="${w}" y="${L}" width="${a}" height="${x}" rx="10" fill="${R?O:O+"18"}" stroke="${O}" stroke-width="2"/>`,i+=`<text x="${w+a/2}" y="${j+4}" text-anchor="middle" fill="${R?"#fff":O}" font-family="Arial,sans-serif" font-size="12" font-weight="700">${T(l.label.slice(0,20))}</text>`,l.subNodes.length>0&&v+1<s){const $=h(l);let N=_;const I=w+a+16,A=[];for(const k of l.subNodes){const C=(b-_)*h(k)/$,E=g(k,v+1,N,N+C);A.push(E.y),i+=`<line x1="${I}" y1="${E.y}" x2="${E.x}" y2="${E.y}" stroke="#64748b" stroke-width="2"/>`,N+=C}i+=`<line x1="${w+a}" y1="${j}" x2="${I}" y2="${j}" stroke="#64748b" stroke-width="2"/>`,A.length>1&&(i+=`<line x1="${I}" y1="${A[0]}" x2="${I}" y2="${A[A.length-1]}" stroke="#64748b" stroke-width="2"/>`)}return{x:w,y:j}};g(d,0,14,306)}else{const a=t===2?20:8,x=s>=3?28:38,g=Math.min(52,Math.floor((292-(s-1)*x)/s)),l=(v,_,b,w)=>{const j=(b+w)/2,L=w-b-10,O=Math.min(180,Math.max(78,L)),R=j-O/2,$=14+_*(g+x),N=r[_%r.length],I=_===0;if(i+=`<rect x="${R}" y="${$}" width="${O}" height="${g}" rx="${a}" fill="${I?N:N+"18"}" stroke="${N}" stroke-width="2.2"/>`,i+=`<text x="${j}" y="${$+g/2+4}" text-anchor="middle" fill="${I?"#fff":N}" font-family="Arial,sans-serif" font-size="${O<110?11:12.5}" font-weight="700">${T(v.label.slice(0,O<110?14:20))}</text>`,v.subNodes.length>0&&_+1<s){const A=h(v);let k=b;const C=$+g+x/2,E=[];for(const V of v.subNodes){const q=(w-b)*h(V)/A,B=l(V,_+1,k,k+q);E.push(B.cx),i+=`<line x1="${B.cx}" y1="${C}" x2="${B.cx}" y2="${B.topY}" stroke="#64748b" stroke-width="2"/>`,k+=q}i+=`<line x1="${j}" y1="${$+g}" x2="${j}" y2="${C}" stroke="#64748b" stroke-width="2"/>`,E.length>1&&(i+=`<line x1="${E[0]}" y1="${C}" x2="${E[E.length-1]}" y2="${C}" stroke="#64748b" stroke-width="2"/>`)}return{cx:j,topY:$}};l(d,0,14,666)}}else if(o==="venn"){const d=m.slice(0,3);if(t===1)d.forEach((f,h)=>{const s=132-h*36,n=r[h%r.length];i+=`<circle cx="${680/2}" cy="${320/2}" r="${s}" fill="${n}30" stroke="${n}" stroke-width="2.5"/>`,i+=`<text x="${680/2}" y="${320/2-s+24}" text-anchor="middle" fill="${n}" font-family="Arial,sans-serif" font-size="13" font-weight="800">${T(f.label.slice(0,20))}</text>`});else{const f=d.length===2?[[255,160],[425,160]]:[[260,185],[420,185],[340,112]];d.forEach((h,s)=>{const[n,a]=f[s],x=r[s%r.length];i+=`<circle cx="${n}" cy="${a}" r="94" fill="${x}36" stroke="${x}" stroke-width="2.5"/>`,i+=`<text x="${n}" y="${a+5}" text-anchor="middle" fill="#0f172a" font-family="Arial,sans-serif" font-size="13.5" font-weight="800">${T(h.label.slice(0,18))}</text>`})}}else if(o==="matrix"){const d=[0,1,2,3].map(h=>m[h]??{label:`Ô ${h+1}`,children:[]}),f=t===2?20:8;d.forEach((h,s)=>{const n=110+s%2*236,a=26+Math.floor(s/2)*138,x=r[s%r.length];i+=`<rect x="${n}" y="${a}" width="222" height="126" rx="${f}" fill="${x}1a" stroke="${x}" stroke-width="2.5"/>`,i+=`<text x="${n+111}" y="${a+58}" text-anchor="middle" fill="${x}" font-family="Arial,sans-serif" font-size="15" font-weight="800">${T(h.label.slice(0,22))}</text>`,h.children[0]&&(i+=`<text x="${n+111}" y="${a+84}" text-anchor="middle" fill="#334155" font-family="Arial,sans-serif" font-size="12">${T(h.children[0].slice(0,28))}</text>`)}),t===1&&(i+=`<circle cx="${680/2}" cy="${320/2}" r="34" fill="#ffffff" stroke="${r[0]}" stroke-width="3"/><text x="${680/2}" y="${320/2+5}" text-anchor="middle" fill="${r[0]}" font-family="Arial,sans-serif" font-size="12" font-weight="800">TÂM</text>`)}else if(o==="pyramid"){const d=m.slice(0,5),f=d.length,h=Math.floor(256/f);d.forEach((s,n)=>{const a=t===1?f-1-n:n,x=90+a*420/f,g=90+(a+1)*420/f,l=26+n*h+(t===2?3:0),v=l+h-(t===2?6:2),_=r[n%r.length];i+=`<polygon points="${680/2-x/2},${l} ${680/2+x/2},${l} ${680/2+g/2},${v} ${680/2-g/2},${v}" fill="${_}" stroke="#fff" stroke-width="2"/>`,i+=`<text x="${680/2}" y="${(l+v)/2+5}" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="13.5" font-weight="700">${T(s.label.slice(0,26))}</text>`})}else o==="timeline"&&(t===2?(i+=`<line x1="160" y1="24" x2="160" y2="296" stroke="${r[0]}" stroke-width="4" stroke-linecap="round"/>`,m.forEach((d,f)=>{const h=42+f*Math.floor(240/Math.max(1,y-1)),s=r[f%r.length];i+=`<circle cx="160" cy="${h}" r="10" fill="${s}" stroke="#fff" stroke-width="3"/>`,i+=`<rect x="190" y="${h-20}" width="440" height="40" rx="8" fill="${s}16" stroke="${s}" stroke-width="2"/>`,i+=`<text x="206" y="${h+5}" fill="#0f172a" font-family="Arial,sans-serif" font-size="13.5" font-weight="700">${T(d.label)}</text>`})):(i+=`<line x1="36" y1="160" x2="644" y2="160" stroke="${r[0]}" stroke-width="4" stroke-linecap="round"/>`,m.forEach((d,f)=>{const h=y===1?340:76+f*528/(y-1),s=r[f%r.length],n=t===1?f%2===0:!0;i+=`<circle cx="${h}" cy="160" r="11" fill="${s}" stroke="#fff" stroke-width="3"/>`;const a=n?66:196;i+=`<line x1="${h}" y1="${n?149:171}" x2="${h}" y2="${n?120:196}" stroke="${s}" stroke-width="2"/>`,i+=`<rect x="${h-66}" y="${a}" width="132" height="54" rx="10" fill="${s}16" stroke="${s}" stroke-width="2"/>`,i+=`<text x="${h}" y="${a+31}" text-anchor="middle" fill="#0f172a" font-family="Arial,sans-serif" font-size="12.5" font-weight="700">${T(d.label.slice(0,17))}</text>`})));return`<svg xmlns="http://www.w3.org/2000/svg" width="680" height="320" viewBox="0 0 680 320">${i}</svg>`}function He({open:o,onClose:t,onInsert:u}){const[r]=F(),c=W(),[p,m]=S.useState("process"),[y,i]=S.useState(0),[d,f]=S.useState(0),[h,s]=S.useState(`Bước 1: Chuẩn bị
  Thu thập dữ liệu
Bước 2: Triển khai
  Thực hiện kế hoạch
Bước 3: Đánh giá
  Tổng kết kết quả`),n=S.useMemo(()=>Ce(h),[h]),a=z.find(g=>g.id===p)??z[0],x=S.useMemo(()=>Le(p,y,n,J[d].colors),[p,y,n,d]);return S.useEffect(()=>{if(!o)return;const g=l=>{l.key==="Escape"&&t()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[o,t]),o?e.jsx("div",{className:"modal-backdrop no-print",onClick:t,children:e.jsxs("div",{className:"modal-card",style:{width:"min(900px, 96vw)",maxHeight:"90vh"},onClick:g=>g.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(le,{size:15,color:"var(--accent)"})," ",c("Sơ đồ thông minh (8 nhóm • 24 biến thể)","Smart Diagrams (8 types • 24 variants)")]}),e.jsx("button",{type:"button",className:"btn btn-icon",onClick:t,children:e.jsx(D,{size:15})})]}),e.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:z.map(g=>e.jsx("button",{type:"button",className:`btn ${p===g.id?"btn-primary":""}`,style:{height:27,padding:"0 10px",fontSize:12},onClick:()=>{m(g.id),i(0)},children:r==="en"?g.en:g.vi},g.id))}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[e.jsxs("div",{style:{display:"flex",gap:5,alignItems:"center"},children:[e.jsx("span",{style:{fontSize:12,color:"var(--text-muted)"},children:c("Biến thể:","Variant:")}),a.variants.map((g,l)=>e.jsx("button",{type:"button",className:`btn ${y===l?"active":""}`,style:{height:25,fontSize:11.5,padding:"0 8px"},onClick:()=>i(l),children:g},g))]}),e.jsxs("div",{style:{display:"flex",gap:5,alignItems:"center"},children:[e.jsx("span",{style:{fontSize:12,color:"var(--text-muted)"},children:c("Bảng màu:","Palette:")}),J.map((g,l)=>e.jsx("button",{type:"button",className:`btn ${d===l?"btn-primary":""}`,style:{height:25,fontSize:11,padding:"0 7px"},onClick:()=>f(l),children:g.name},g.name))]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"260px 1fr",gap:12},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[e.jsx("span",{style:{fontSize:12,fontWeight:700},children:c("Nội dung (mỗi dòng = 1 ô, thụt 2 dấu cách = cấp con):","Outline (1 line = 1 box, 2-space indent = child):")}),e.jsx("textarea",{className:"input-field",style:{flex:1,minHeight:260,resize:"vertical",fontFamily:"Consolas, monospace",fontSize:12,lineHeight:1.5},value:h,onChange:g=>s(g.target.value)})]}),e.jsx("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:12,borderRadius:10,background:"var(--bg-surface-2)",border:"1px dashed var(--border)",minHeight:280},children:e.jsx("img",{src:H(x),alt:"Smart Diagram Preview",style:{maxWidth:"100%",maxHeight:300}})})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[e.jsx("button",{type:"button",className:"btn",onClick:t,children:c("Hủy","Cancel")}),e.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>{u({svg:x,dataUrl:H(x),widthPx:560,label:`${c("Sơ đồ","Diagram")}: ${r==="en"?a.en:a.vi}`}),t()},children:c("Chèn Sơ đồ thông minh","Insert Smart Diagram")})]})]})]})}):null}const Re=[{id:"math",vi:"Toán học",en:"Math"},{id:"greek",vi:"Hy Lạp",en:"Greek"},{id:"arrows",vi:"Mũi tên",en:"Arrows"},{id:"currency",vi:"Tiền tệ",en:"Currency"},{id:"checks",vi:"Đánh dấu",en:"Check & Marks"},{id:"scripts",vi:"Chỉ số trên/dưới",en:"Super/Subscript"},{id:"fractions",vi:"Phân số",en:"Fractions"},{id:"legal",vi:"Bản quyền & TM",en:"Copyright & Legal"}],ee=[{char:"±",cat:"math",vi:"cộng trừ",en:"plus-minus"},{char:"×",cat:"math",vi:"dấu nhân",en:"multiply"},{char:"÷",cat:"math",vi:"dấu chia",en:"divide"},{char:"≠",cat:"math",vi:"khác nhau",en:"not equal"},{char:"≈",cat:"math",vi:"xấp xỉ",en:"approx"},{char:"≤",cat:"math",vi:"nhỏ hơn hoặc bằng",en:"less or equal"},{char:"≥",cat:"math",vi:"lớn hơn hoặc bằng",en:"greater or equal"},{char:"∞",cat:"math",vi:"vô cực",en:"infinity"},{char:"√",cat:"math",vi:"căn bậc hai",en:"square root"},{char:"∑",cat:"math",vi:"tổng sigma",en:"summation"},{char:"∏",cat:"math",vi:"tích pi",en:"product"},{char:"∫",cat:"math",vi:"tích phân",en:"integral"},{char:"∂",cat:"math",vi:"đạo hàm riêng",en:"partial derivative"},{char:"∆",cat:"math",vi:"delta biến thiên",en:"increment delta"},{char:"∈",cat:"math",vi:"thuộc tập hợp",en:"element of"},{char:"∉",cat:"math",vi:"không thuộc",en:"not element of"},{char:"⊂",cat:"math",vi:"tập con",en:"subset"},{char:"∪",cat:"math",vi:"hợp tập hợp",en:"union"},{char:"∩",cat:"math",vi:"giao tập hợp",en:"intersection"},{char:"∀",cat:"math",vi:"với mọi",en:"for all"},{char:"∃",cat:"math",vi:"tồn tại",en:"exists"},{char:"⊥",cat:"math",vi:"vuông góc",en:"perpendicular"},{char:"∥",cat:"math",vi:"song song",en:"parallel"},{char:"∠",cat:"math",vi:"góc",en:"angle"},{char:"°",cat:"math",vi:"độ",en:"degree"},{char:"‰",cat:"math",vi:"phần nghìn",en:"per mille"},{char:"α",cat:"greek",vi:"alpha nhỏ",en:"alpha"},{char:"β",cat:"greek",vi:"beta nhỏ",en:"beta"},{char:"γ",cat:"greek",vi:"gamma nhỏ",en:"gamma"},{char:"δ",cat:"greek",vi:"delta nhỏ",en:"delta"},{char:"ε",cat:"greek",vi:"epsilon",en:"epsilon"},{char:"θ",cat:"greek",vi:"theta góc",en:"theta"},{char:"λ",cat:"greek",vi:"lambda bước sóng",en:"lambda"},{char:"μ",cat:"greek",vi:"muy micro",en:"mu"},{char:"π",cat:"greek",vi:"số pi",en:"pi"},{char:"ρ",cat:"greek",vi:"rho khối lượng riêng",en:"rho"},{char:"σ",cat:"greek",vi:"sigma độ lệch",en:"sigma"},{char:"τ",cat:"greek",vi:"tau",en:"tau"},{char:"φ",cat:"greek",vi:"phi pha",en:"phi"},{char:"ω",cat:"greek",vi:"omega tần số góc",en:"omega"},{char:"Ω",cat:"greek",vi:"Ohm điện trở",en:"Ohm Omega"},{char:"Δ",cat:"greek",vi:"Delta hoa",en:"Delta"},{char:"Σ",cat:"greek",vi:"Sigma hoa",en:"Sigma"},{char:"Φ",cat:"greek",vi:"Phi hoa từ thông",en:"Phi"},{char:"→",cat:"arrows",vi:"mũi tên phải",en:"right arrow"},{char:"←",cat:"arrows",vi:"mũi tên trái",en:"left arrow"},{char:"↑",cat:"arrows",vi:"mũi tên lên",en:"up arrow"},{char:"↓",cat:"arrows",vi:"mũi tên xuống",en:"down arrow"},{char:"↔",cat:"arrows",vi:"mũi tên 2 chiều",en:"left right arrow"},{char:"↕",cat:"arrows",vi:"mũi tên lên xuống",en:"up down arrow"},{char:"⇒",cat:"arrows",vi:"suy ra",en:"implies"},{char:"⇔",cat:"arrows",vi:"tương đương",en:"if and only if"},{char:"⇌",cat:"arrows",vi:"cân bằng hóa học",en:"equilibrium"},{char:"↗",cat:"arrows",vi:"tăng chéo lên",en:"north east"},{char:"↘",cat:"arrows",vi:"giảm chéo xuống",en:"south east"},{char:"↺",cat:"arrows",vi:"xoay ngược chiều",en:"counterclockwise"},{char:"₫",cat:"currency",vi:"đồng Việt Nam VND",en:"Vietnam Dong"},{char:"$",cat:"currency",vi:"đô la Mỹ USD",en:"Dollar"},{char:"€",cat:"currency",vi:"Euro châu Âu",en:"Euro"},{char:"£",cat:"currency",vi:"Bảng Anh GBP",en:"Pound"},{char:"¥",cat:"currency",vi:"Yên Nhật / Nhân dân tệ",en:"Yen Yuan"},{char:"₩",cat:"currency",vi:"Won Hàn Quốc",en:"Won"},{char:"฿",cat:"currency",vi:"Baht Thái",en:"Baht"},{char:"₹",cat:"currency",vi:"Rupee Ấn Độ",en:"Rupee"},{char:"¢",cat:"currency",vi:"xu cent",en:"cent"},{char:"✓",cat:"checks",vi:"dấu tích đạt",en:"check mark"},{char:"✔",cat:"checks",vi:"dấu tích đậm",en:"heavy check"},{char:"✗",cat:"checks",vi:"dấu gạch sai",en:"ballot x"},{char:"✘",cat:"checks",vi:"dấu x đậm",en:"heavy x"},{char:"☐",cat:"checks",vi:"ô vuông trống",en:"empty checkbox"},{char:"☑",cat:"checks",vi:"ô vuông đã chọn",en:"checked box"},{char:"★",cat:"checks",vi:"ngôi sao đầy",en:"filled star"},{char:"☆",cat:"checks",vi:"ngôi sao rỗng",en:"outline star"},{char:"●",cat:"checks",vi:"chấm tròn đen",en:"black circle"},{char:"○",cat:"checks",vi:"chấm tròn rỗng",en:"white circle"},{char:"■",cat:"checks",vi:"ô vuông đen",en:"black square"},{char:"◆",cat:"checks",vi:"hình thoi đen",en:"diamond"},{char:"▪",cat:"checks",vi:"đầu dòng vuông nhỏ",en:"small square"},{char:"▸",cat:"checks",vi:"tam giác nhỏ",en:"small triangle"},{char:"⁰",cat:"scripts",vi:"mũ 0",en:"superscript 0"},{char:"¹",cat:"scripts",vi:"mũ 1",en:"superscript 1"},{char:"²",cat:"scripts",vi:"bình phương mũ 2",en:"squared"},{char:"³",cat:"scripts",vi:"lập phương mũ 3",en:"cubed"},{char:"⁴",cat:"scripts",vi:"mũ 4",en:"superscript 4"},{char:"ⁿ",cat:"scripts",vi:"mũ n",en:"superscript n"},{char:"⁺",cat:"scripts",vi:"ion dương cộng trên",en:"superscript plus"},{char:"⁻",cat:"scripts",vi:"ion âm trừ trên",en:"superscript minus"},{char:"₀",cat:"scripts",vi:"chỉ số dưới 0",en:"subscript 0"},{char:"₁",cat:"scripts",vi:"chỉ số dưới 1",en:"subscript 1"},{char:"₂",cat:"scripts",vi:"chỉ số dưới 2 (H2O)",en:"subscript 2"},{char:"₃",cat:"scripts",vi:"chỉ số dưới 3",en:"subscript 3"},{char:"₄",cat:"scripts",vi:"chỉ số dưới 4 (SO4)",en:"subscript 4"},{char:"½",cat:"fractions",vi:"một phần hai 1/2",en:"one half"},{char:"⅓",cat:"fractions",vi:"một phần ba 1/3",en:"one third"},{char:"⅔",cat:"fractions",vi:"hai phần ba 2/3",en:"two thirds"},{char:"¼",cat:"fractions",vi:"một phần tư 1/4",en:"one quarter"},{char:"¾",cat:"fractions",vi:"ba phần tư 3/4",en:"three quarters"},{char:"⅕",cat:"fractions",vi:"một phần năm 1/5",en:"one fifth"},{char:"⅛",cat:"fractions",vi:"một phần tám 1/8",en:"one eighth"},{char:"⅜",cat:"fractions",vi:"ba phần tám 3/8",en:"three eighths"},{char:"©",cat:"legal",vi:"bản quyền copyright",en:"copyright"},{char:"®",cat:"legal",vi:"nhãn hiệu đã đăng ký",en:"registered"},{char:"™",cat:"legal",vi:"thương hiệu trademark",en:"trademark"},{char:"§",cat:"legal",vi:"điều khoản mục",en:"section sign"},{char:"¶",cat:"legal",vi:"ký hiệu đoạn văn",en:"pilcrow"},{char:"†",cat:"legal",vi:"chú thích dấu thập",en:"dagger"},{char:"№",cat:"legal",vi:"số hiệu văn bản",en:"numero sign"},{char:"℃",cat:"legal",vi:"độ C Celsius",en:"degree Celsius"},{char:"℉",cat:"legal",vi:"độ F Fahrenheit",en:"degree Fahrenheit"}],re="mroffice_recent_symbols_v1";function se(){try{const o=localStorage.getItem(re);if(o){const t=JSON.parse(o);if(Array.isArray(t))return t.slice(0,16)}}catch{}return["±","×","÷","≤","≥","✓","→","₫","©","°"]}function Ee(o){const t=[o,...se().filter(u=>u!==o)].slice(0,16);try{localStorage.setItem(re,JSON.stringify(t))}catch{}return t}function Be({open:o,onClose:t,onInsertSymbol:u}){const[r]=F(),c=W(),[p,m]=S.useState("math"),[y,i]=S.useState(""),[d,f]=S.useState(()=>se()),h=S.useMemo(()=>{const n=y.trim().toLowerCase();return n?ee.filter(a=>a.char.includes(n)||a.vi.toLowerCase().includes(n)||a.en.toLowerCase().includes(n)):ee.filter(a=>a.cat===p)},[p,y]);if(S.useEffect(()=>{if(!o)return;const n=a=>{a.key==="Escape"&&t()};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[o,t]),!o)return null;const s=n=>{f(Ee(n)),u(n)};return e.jsx("div",{className:"modal-backdrop no-print",onClick:t,children:e.jsxs("div",{className:"modal-card",style:{width:"min(640px, 94vw)",maxHeight:"86vh"},onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("span",{children:["Ω ",c("Ký tự đặc biệt (Special Symbols)","Special Symbols")]}),e.jsx("button",{type:"button",className:"btn btn-icon",onClick:t,children:e.jsx(D,{size:15})})]}),e.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center"},children:[e.jsx(U,{size:14,style:{position:"absolute",left:10,color:"var(--text-muted)"}}),e.jsx("input",{className:"input-field",style:{width:"100%",paddingLeft:30},placeholder:c("Tìm theo tên tiếng Việt (vd: căn, alpha, mũi tên, đồng, tích...)","Search by name (e.g. root, alpha, arrow, check)..."),value:y,onChange:n=>i(n.target.value)})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:11.5,fontWeight:700,color:"var(--text-muted)",marginBottom:4},children:c("Dùng gần đây:","Recently used:")}),e.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap"},children:d.map(n=>e.jsx("button",{type:"button",className:"btn",style:{width:34,height:34,fontSize:16,padding:0},onClick:()=>s(n),children:n},n))})]}),e.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap"},children:Re.map(n=>{const a=!y&&p===n.id;return e.jsx("button",{type:"button",className:`btn ${a?"btn-primary":""}`,style:{height:26,padding:"0 9px",fontSize:11.5,color:a?"#ffffff":"var(--text-primary)"},onClick:()=>{i(""),m(n.id)},children:r==="en"?n.en:n.vi},n.id)})}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(78px, 1fr))",gap:6,maxHeight:280,overflowY:"auto",padding:2},children:h.map(n=>e.jsxs("button",{type:"button",className:"btn",style:{flexDirection:"column",height:60,padding:"4px 2px",gap:2},onClick:()=>s(n.char),title:r==="en"?n.en:n.vi,children:[e.jsx("span",{style:{fontSize:20,lineHeight:1.1},children:n.char}),e.jsx("span",{style:{fontSize:9.5,color:"var(--text-muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",width:"92%",textAlign:"center"},children:r==="en"?n.en:n.vi})]},`${n.cat}-${n.char}`))})]})]})})}async function te(o){const t=await fetch(o);if(!t.ok)throw new Error(`HTTP ${t.status}`);const u=await t.blob();return await new Promise((r,c)=>{const p=new FileReader;p.onload=()=>r(String(p.result)),p.onerror=()=>c(new Error("Failed to read image blob")),p.readAsDataURL(u)})}function Ke({open:o,onClose:t,onInsert:u}){const r=W(),[c,p]=S.useState(""),[m,y]=S.useState("all"),[i,d]=S.useState(!0),[f,h]=S.useState([]),[s,n]=S.useState(!1),[a,x]=S.useState(null),[g,l]=S.useState("");if(!o)return null;const v=async()=>{const b=c.trim();if(b){n(!0),l("");try{const w=m==="cc0"?"&license=cc0,pdm":m==="commercial"?"&license_type=commercial":"&license_type=all",j=`https://api.openverse.org/v1/images/?q=${encodeURIComponent(b)}&page_size=20${w}`,L=await fetch(j);if(!L.ok)throw new Error(`Openverse HTTP ${L.status}`);const O=await L.json(),R=Array.isArray(O.results)?O.results:[];h(R),R.length===0&&l(r("Không tìm thấy ảnh phù hợp. Hãy thử từ khóa tiếng Anh (vd: nature, cat, office, science).","No images found. Try another keyword (e.g. cat, nature, science)."))}catch(w){h([]),l(r(`Không thể kết nối Openverse (cần có mạng Internet). Chi tiết: ${String(w)}`,`Unable to reach Openverse (check Internet connection). Details: ${String(w)}`))}finally{n(!1)}}},_=async b=>{x(b.id),l("");try{let w="";try{w=await te(b.url)}catch{if(b.thumbnail)w=await te(b.thumbnail);else throw new Error("CORS blocked original image download")}const j=b.creator||"Unknown",L=`${(b.license||"CC").toUpperCase()}${b.license_version?" "+b.license_version:""}`,O=b.foreign_landing_url||b.url,R=i?`${r("Nguồn ảnh","Image credit")}: ${j} (${L}) — ${O}`:void 0;u({dataUrl:w,widthPx:420,label:b.title||"Openverse Image",attribution:R}),t()}catch(w){l(r(`Không thể tải ảnh này để lưu offline (${String(w)}). Vui lòng chọn ảnh khác.`,`Could not download this image for offline embedding (${String(w)}). Try another image.`))}finally{x(null)}};return e.jsx("div",{className:"modal-backdrop no-print",onClick:t,children:e.jsxs("div",{className:"modal-card",style:{width:"min(820px, 95vw)",maxHeight:"88vh"},onClick:b=>b.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ce,{size:15,color:"var(--accent)"})," ",r("Ảnh trực tuyến miễn phí bản quyền (Openverse CC/CC0)","Free Open-License Online Images (Openverse)")]}),e.jsx("button",{type:"button",className:"btn btn-icon",onClick:t,children:e.jsx(D,{size:15})})]}),e.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("input",{className:"input-field",style:{flex:1,minWidth:200},placeholder:r("Nhập từ khóa tìm ảnh (vd: cat, classroom, mountain, finance)...","Search open-licensed images (e.g. cat, science, office)..."),value:c,onChange:b=>p(b.target.value),onKeyDown:b=>{b.key==="Enter"&&v()}}),e.jsxs("select",{className:"input-field",style:{width:145},value:m,onChange:b=>y(b.target.value),children:[e.jsx("option",{value:"all",children:r("Tất cả CC/CC0","All CC / CC0")}),e.jsx("option",{value:"cc0",children:r("Miền công cộng (CC0)","Public Domain (CC0)")}),e.jsx("option",{value:"commercial",children:r("Dùng thương mại","Commercial use")})]}),e.jsxs("button",{type:"button",className:"btn btn-primary",disabled:s,onClick:v,children:[s?e.jsx(de,{size:14,className:"spin"}):e.jsx(U,{size:14})," ",r("Tìm ảnh","Search")]})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,color:"var(--text-secondary)",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:i,onChange:b=>d(b.target.checked)}),e.jsx("span",{children:r("Tự động chèn dòng ghi nguồn (Tác giả, giấy phép CC, liên kết) dưới ảnh","Automatically include attribution caption (Author, CC license, link)")})]}),g&&e.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--warn-bg)",color:"var(--warn-text)",fontSize:12.5},children:g}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(150px, 1fr))",gap:8,maxHeight:380,overflowY:"auto",padding:2},children:f.map(b=>e.jsxs("div",{style:{border:"1px solid var(--border)",borderRadius:8,overflow:"hidden",background:"var(--bg-surface-2)",display:"flex",flexDirection:"column"},children:[e.jsx("div",{style:{height:105,background:"#0f172a12",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"},children:e.jsx("img",{src:b.thumbnail||b.url,alt:b.title||"",style:{width:"100%",height:"100%",objectFit:"cover"},loading:"lazy"})}),e.jsxs("div",{style:{padding:6,display:"flex",flexDirection:"column",gap:4,flex:1},children:[e.jsx("div",{style:{fontSize:11,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:b.title,children:b.title||"Untitled"}),e.jsxs("div",{style:{fontSize:10,color:"var(--text-muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[(b.license||"CC").toUpperCase()," • ",b.creator||"Openverse"]}),e.jsx("button",{type:"button",className:"btn btn-primary",style:{fontSize:11,padding:"3px 6px",marginTop:"auto"},disabled:a===b.id,onClick:()=>_(b),children:a===b.id?r("Đang tải...","Loading..."):r("Chèn ảnh","Insert")})]})]},b.id))})]})]})})}const Ne=[{vi:"Phân số",en:"Fraction",snippet:"\\frac{a}{b}"},{vi:"Căn bậc",en:"Radical",snippet:"\\sqrt[n]{x}"},{vi:"Số mũ",en:"Power",snippet:"x^{n}"},{vi:"Chỉ số dưới",en:"Subscript",snippet:"x_{i}"},{vi:"Tích phân",en:"Integral",snippet:"\\int_{a}^{b} f(x)\\,dx"},{vi:"Tổng Σ",en:"Sum Σ",snippet:"\\sum_{i=1}^{n} a_i"},{vi:"Giới hạn lim",en:"Limit",snippet:"\\lim_{x \\to \\infty} f(x)"},{vi:"Ma trận 2×2",en:"2×2 Matrix",snippet:"\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}"},{vi:"Hệ phương trình",en:"System",snippet:"\\begin{cases} x + y = 5 \\\\ 2x - y = 1 \\end{cases}"},{vi:"Vectơ",en:"Vector",snippet:"\\vec{v} = (x, y, z)"}];function ze({open:o,onClose:t,onInsert:u,initialLatex:r,initialDisplay:c}){const[p]=F(),m=W(),[y,i]=S.useState("x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"),[d,f]=S.useState(!0),h=r!==void 0;if(S.useEffect(()=>{o&&r!==void 0&&(i(r),f(!!c))},[o,r,c]),!o)return null;let s="";try{s=Se.renderToString(y||"\\text{ }",{throwOnError:!1,displayMode:d})}catch{s=y}return e.jsx("div",{className:"modal-backdrop no-print",onClick:t,children:e.jsxs("div",{className:"modal-card",style:{width:"min(680px, 94vw)"},onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(he,{size:15,color:"var(--accent)"})," ",m("Trình soạn Công thức Toán học (KaTeX)","Equation Editor (KaTeX)")]}),e.jsx("button",{type:"button",className:"btn btn-icon",onClick:t,children:e.jsx(D,{size:15})})]}),e.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsx("div",{style:{fontSize:12,fontWeight:700,color:"var(--text-muted)"},children:m("Mẫu dựng sẵn (bấm để chèn nhanh):","Built-in templates (click to append):")}),e.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:Ne.map(n=>e.jsx("button",{type:"button",className:"btn",style:{height:27,fontSize:12,padding:"0 9px"},onClick:()=>i(a=>a?`${a} ${n.snippet}`:n.snippet),children:p==="en"?n.en:n.vi},n.en))}),e.jsx("textarea",{className:"input-field",rows:3,style:{width:"100%",fontFamily:"Consolas, monospace",fontSize:13},value:y,onChange:n=>i(n.target.value),placeholder:m("Nhập mã LaTeX...","Enter LaTeX...")}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:d,onChange:n=>f(n.target.checked)}),e.jsx("span",{children:m("Hiển thị công thức căn giữa cả dòng (Display Mode)","Centered display block mode")})]}),e.jsx("div",{style:{minHeight:72,padding:12,borderRadius:10,background:"var(--bg-surface-2)",border:"1px dashed var(--border)",display:"flex",alignItems:"center",justifyContent:"center",overflowX:"auto"},dangerouslySetInnerHTML:{__html:s}}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[e.jsx("button",{type:"button",className:"btn",onClick:t,children:m("Hủy","Cancel")}),e.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>{u({latex:y,displayMode:d,label:m("Công thức","Equation")}),t()},children:h?m("Cập nhật Công thức","Update Equation"):m("Chèn Công thức","Insert Equation")})]})]})]})})}function Ge({module:o,compact:t=!1}){const[u]=F(),{addons:r,addonIcons:c,activePanel:p,launchAddonCommand:m,setManagerOpen:y}=ie(),[i,d]=S.useState(!1),[f,h]=S.useState({top:120,left:120}),s=S.useRef(null),n=S.useRef(null);S.useEffect(()=>{if(!i)return;const l=_=>{s.current&&!s.current.contains(_.target)&&d(!1)},v=_=>{_.key==="Escape"&&d(!1)};return window.addEventListener("mousedown",l),window.addEventListener("keydown",v),()=>{window.removeEventListener("mousedown",l),window.removeEventListener("keydown",v)}},[i]);const a=[];for(const l of r){if(!l.enabled)continue;const v=l.manifest.contributes.ribbon.filter(_=>_.module===o);for(const _ of v){const b=l.manifest.contributes.commands.find(j=>j.id===_.command),w=b?Q(b.title,u):Q(l.manifest.name,u);a.push({key:`${l.manifest.id}::${_.command}`,addonId:l.manifest.id,commandId:_.command,title:w,iconUrl:c[l.manifest.id]})}}const x=t||a.length>4,g=l=>l?e.jsx("img",{src:l,alt:"",style:{width:14,height:14,borderRadius:3,objectFit:"contain",flexShrink:0}}):e.jsx(Z,{size:13,style:{flexShrink:0}});return e.jsxs("div",{className:"ribbon-group","data-testid":`addon-ribbon-group-${o}`,children:[e.jsxs("div",{className:"ribbon-group-content",children:[e.jsxs("div",{className:"ribbon-row",style:{flexWrap:"nowrap",gap:4},children:[!x&&a.length>0&&e.jsx(e.Fragment,{children:a.slice(0,2).map(l=>{const v=p?.addon.manifest.id===l.addonId;return e.jsxs("button",{type:"button",className:`btn ribbon-btn-sm ${v?"btn-primary":""}`,onClick:()=>void m(l.addonId,l.commandId),title:l.title,children:[g(l.iconUrl),e.jsx("span",{style:{maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:l.title})]},l.key)})}),x&&e.jsxs("div",{ref:s,style:{position:"relative"},children:[e.jsxs("button",{ref:n,type:"button",className:`btn ribbon-btn-sm ${i?"btn-primary":""}`,onClick:()=>{if(!i&&n.current){const l=n.current.getBoundingClientRect();h({top:Math.min(l.bottom+4,window.innerHeight-260),left:Math.max(8,Math.min(l.left,window.innerWidth-260))})}d(l=>!l)},"data-testid":`addon-dropdown-btn-${o}`,children:[e.jsx(Z,{size:13}),e.jsx("span",{children:u==="en"?`Add-ons (${a.length})`:`Tiện ích (${a.length})`}),e.jsx(pe,{size:12})]}),i&&e.jsxs("div",{style:{position:"fixed",top:f.top,left:f.left,minWidth:235,maxWidth:290,maxHeight:"min(360px, calc(100dvh - 140px))",overflowY:"auto",background:"var(--bg-surface)",border:"1px solid var(--border)",borderRadius:8,padding:6,zIndex:1300,boxShadow:"0 14px 32px rgba(0,0,0,0.24)",display:"flex",flexDirection:"column",gap:4},children:[e.jsxs("div",{className:"menu-popover-header",children:[e.jsx("span",{children:u==="en"?`Add-ons (${a.length})`:`Tiện ích (${a.length})`}),e.jsx("button",{type:"button",className:"menu-close-btn",onClick:()=>d(!1),"aria-label":u==="en"?"Close menu":"Đóng menu",children:e.jsx(D,{size:13})})]}),a.length===0?e.jsx("div",{style:{padding:"8px 10px",fontSize:12,color:"var(--text-muted)"},children:u==="en"?"No add-ons enabled for this module.":"Chưa có tiện ích nào bật cho phân hệ này."}):a.map(l=>{const v=p?.addon.manifest.id===l.addonId;return e.jsxs("button",{type:"button",className:`btn ${v?"btn-primary":""}`,style:{justifyContent:"flex-start",fontSize:12,padding:"6px 8px",gap:8},onClick:()=>{d(!1),m(l.addonId,l.commandId)},children:[g(l.iconUrl),e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:l.title})]},l.key)})]})]}),!x&&e.jsxs("button",{type:"button",className:"btn ribbon-btn-sm",onClick:()=>y(!0),"data-testid":`addon-manage-btn-${o}`,children:[e.jsx(Y,{size:13}),e.jsx("span",{children:u==="en"?"Manage add-ons":"Quản lý tiện ích"})]})]}),x&&e.jsx("div",{className:"ribbon-row",style:{flexWrap:"nowrap",gap:4},children:e.jsxs("button",{type:"button",className:"btn ribbon-btn-sm",onClick:()=>y(!0),"data-testid":`addon-manage-btn-${o}`,children:[e.jsx(Y,{size:13}),e.jsx("span",{children:u==="en"?"Manage add-ons":"Quản lý tiện ích"})]})}),!x&&a.length>2&&e.jsx("div",{className:"ribbon-row",style:{flexWrap:"nowrap",gap:4},children:a.slice(2,4).map(l=>{const v=p?.addon.manifest.id===l.addonId;return e.jsxs("button",{type:"button",className:`btn ribbon-btn-sm ${v?"btn-primary":""}`,onClick:()=>void m(l.addonId,l.commandId),title:l.title,children:[g(l.iconUrl),e.jsx("span",{style:{maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:l.title})]},l.key)})})]}),e.jsx("div",{className:"ribbon-group-label",children:u==="en"?"My add-ons":"Tiện ích của tôi"})]})}function Ae(o){const t=[],u=/(?:^|\n)\s*(?:async\s+)?function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/g;let r;for(;(r=u.exec(o))!==null;)t.push(r[1]);return t.length===0?null:t.find(p=>/^(myFunction|main|run|onOpen)$/i.test(p))??t[0]}function Ue(o,t,u,r,c=4e3){return new Promise(p=>{const m=JSON.stringify(t),y=JSON.stringify(u),i=Ae(r),d=i?`
    if (__ops.length === 0 && __logs.length === 0 && typeof ${i} === "function") { ${i}(); }`:"",h=`"use strict";
const __ops = [];
const __logs = [];
const __readonly = ${y};
const __api = {};
for (const __m of ${m}) {
  __api[__m] = function (...args) {
    if (__m === "log") {
      __logs.push(args.map((a) => String(a)).join(" "));
      return;
    }
    if (Object.prototype.hasOwnProperty.call(__readonly, "__get_" + __m)) {
      return __readonly["__get_" + __m];
    }
    __ops.push({ method: __m, args });
  };
}
for (const [__k, __v] of Object.entries(__readonly)) {
  if (!__k.startsWith("__get_") && !__k.startsWith("__")) {
    __api[__k] = __v;
  }
}

const Logger = {
  log: function (...args) {
    __logs.push(args.map((a) => (typeof a === "object" && a !== null ? JSON.stringify(a) : String(a))).join(" "));
  },
  clear: function () { __logs.length = 0; },
  getLog: function () { return __logs.join("\\n"); }
};
const console = {
  log: Logger.log,
  info: Logger.log,
  warn: function (...args) { Logger.log("[WARN]", ...args); },
  error: function (...args) { Logger.log("[ERROR]", ...args); }
};
const Utilities = {
  formatDate: function (date, _tz, fmt) {
    const d = date instanceof Date ? date : new Date(date);
    const pad = (n) => String(n).padStart(2, "0");
    return String(fmt || "dd/MM/yyyy")
      .replace(/yyyy/g, String(d.getFullYear()))
      .replace(/MM/g, pad(d.getMonth() + 1))
      .replace(/dd/g, pad(d.getDate()))
      .replace(/HH/g, pad(d.getHours()))
      .replace(/mm/g, pad(d.getMinutes()))
      .replace(/ss/g, pad(d.getSeconds()));
  },
  sleep: function () {}
};

// --- Google Docs Apps Script Compatibility (DocumentApp) ---
let __docTextState = String(__readonly.__get_getText || "");
const __escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const __textToHtml = (txt) =>
  String(txt)
    .split(/\\r?\\n/)
    .map((line) => (line.trim() ? "<p>" + __escapeHtml(line) + "</p>" : "<p><br></p>"))
    .join("");

const __docMargins = { top: 56.7, bottom: 56.7, left: 85.0, right: 42.5, width: 595.3, height: 841.9 };
const __docAttrs = {};
const __docTables = [];

const __wrapGasProxy = (obj) =>
  new Proxy(obj, {
    get(target, prop, receiver) {
      if (prop in target) return Reflect.get(target, prop, receiver);
      if (typeof prop === "symbol" || prop === "then" || prop === "toJSON") return undefined;
      const name = String(prop);
      if (/^(set|add|apply|merge|clear|remove|reset|update)[A-Z]/.test(name)) {
        return function () { return receiver; };
      }
      if (/^as[A-Z]/.test(name)) {
        return function () { return receiver; };
      }
      if (/^is[A-Z]/.test(name)) {
        return function () { return false; };
      }
      if (/^get[A-Z]/.test(name)) {
        return function () { return null; };
      }
      return undefined;
    }
  });

const __applyAttrMap = (st, attrs) => {
  if (!attrs || typeof attrs !== "object") return;
  if (attrs.FONT_FAMILY || attrs.fontFamily) st.fontFamily = attrs.FONT_FAMILY || attrs.fontFamily;
  if (attrs.FONT_SIZE || attrs.fontSize) st.fontSize = Number(attrs.FONT_SIZE || attrs.fontSize);
  if (attrs.BOLD !== undefined) st.bold = Boolean(attrs.BOLD);
  if (attrs.ITALIC !== undefined) st.italic = Boolean(attrs.ITALIC);
  if (attrs.UNDERLINE !== undefined) st.underline = Boolean(attrs.UNDERLINE);
  if (attrs.FOREGROUND_COLOR) st.color = String(attrs.FOREGROUND_COLOR);
  if (attrs.BACKGROUND_COLOR) st.bg = String(attrs.BACKGROUND_COLOR);
  if (attrs.HORIZONTAL_ALIGNMENT) st.align = String(attrs.HORIZONTAL_ALIGNMENT).toLowerCase();
  if (attrs.LINE_SPACING) st.lineHeight = Number(attrs.LINE_SPACING);
  if (attrs.SPACING_BEFORE !== undefined) st.marginTop = Number(attrs.SPACING_BEFORE);
  if (attrs.SPACING_AFTER !== undefined) st.marginBottom = Number(attrs.SPACING_AFTER);
  if (attrs.INDENT_FIRST_LINE !== undefined) st.textIndent = Number(attrs.INDENT_FIRST_LINE);
  if (attrs.INDENT_START !== undefined) st.marginLeft = Number(attrs.INDENT_START);
};

const __styleObjToCss = (st) => {
  const parts = [];
  if (st.align && st.align !== "left") parts.push("text-align:" + (st.align === "justify" ? "justify" : st.align));
  if (st.fontFamily) parts.push("font-family:'" + String(st.fontFamily).replace(/'/g, "") + "',serif");
  if (st.fontSize) parts.push("font-size:" + st.fontSize + "pt");
  if (st.bold) parts.push("font-weight:bold");
  if (st.italic) parts.push("font-style:italic");
  if (st.underline) parts.push("text-decoration:underline");
  if (st.strike) parts.push("text-decoration:line-through");
  if (st.color) parts.push("color:" + st.color);
  if (st.bg) parts.push("background-color:" + st.bg);
  if (st.lineHeight) parts.push("line-height:" + st.lineHeight);
  if (st.marginTop !== undefined) parts.push("margin-top:" + st.marginTop + "pt");
  if (st.marginBottom !== undefined) parts.push("margin-bottom:" + st.marginBottom + "pt");
  if (st.textIndent) parts.push("text-indent:" + st.textIndent + "pt");
  if (st.marginLeft) parts.push("margin-left:" + st.marginLeft + "pt");
  return parts.join(";");
};

const __makeGasTextObj = (getStr, setStr, stRef, onChange) => {
  const st = stRef || {};
  const notify = () => { if (typeof onChange === "function") onChange(); };
  const txtObj = __wrapGasProxy({
    getText: () => getStr(),
    setText: (s) => { setStr(String(s ?? "")); notify(); return txtObj; },
    appendText: (s) => { setStr(getStr() + String(s ?? "")); notify(); return txtObj; },
    insertText: (offset, s) => {
      const cur = getStr();
      const idx = Math.max(0, Math.min(cur.length, Number(offset) || 0));
      setStr(cur.slice(0, idx) + String(s ?? "") + cur.slice(idx));
      notify();
      return txtObj;
    },
    deleteText: (start, end) => {
      const cur = getStr();
      setStr(cur.slice(0, Number(start) || 0) + cur.slice((Number(end) || 0) + 1));
      notify();
      return txtObj;
    },
    replaceText: (pat, rep) => { __gasDocBody.replaceText(pat, rep); return txtObj; },
    setFontFamily: (...args) => { st.fontFamily = args[args.length - 1]; notify(); return txtObj; },
    setFontSize: (...args) => { st.fontSize = Number(args[args.length - 1]) || 13; notify(); return txtObj; },
    setBold: (...args) => { st.bold = Boolean(args[args.length - 1]); notify(); return txtObj; },
    setItalic: (...args) => { st.italic = Boolean(args[args.length - 1]); notify(); return txtObj; },
    setUnderline: (...args) => { st.underline = Boolean(args[args.length - 1]); notify(); return txtObj; },
    setStrikethrough: (...args) => { st.strike = Boolean(args[args.length - 1]); notify(); return txtObj; },
    setForegroundColor: (...args) => { st.color = String(args[args.length - 1]); notify(); return txtObj; },
    setBackgroundColor: (...args) => { st.bg = String(args[args.length - 1]); notify(); return txtObj; },
    setAttributes: (...args) => { __applyAttrMap(st, args[args.length - 1]); notify(); return txtObj; },
    getAttributes: () => Object.assign({}, __docAttrs, st),
    asText: () => txtObj,
    getType: () => "TEXT",
  });
  return txtObj;
};

const __makeGasParagraph = (lineText, liveOp, onChangeParent) => {
  let curLine = String(lineText ?? "");
  let heading = "NORMAL";
  const st = {};
  const renderHtml = () => {
    const tag =
      heading === "HEADING1" || heading === "TITLE" ? "h1" :
      heading === "HEADING2" || heading === "SUBTITLE" ? "h2" :
      heading === "HEADING3" ? "h3" : "p";
    const css = __styleObjToCss(st);
    const body = curLine ? __escapeHtml(curLine).replace(/\\n/g, "<br/>") : "<br/>";
    return "<" + tag + (css ? ' style="' + css + '"' : "") + ">" + body + "</" + tag + ">";
  };
  const sync = () => {
    if (liveOp) liveOp.args[0] = renderHtml();
    if (typeof onChangeParent === "function") onChangeParent();
  };
  const pObj = __wrapGasProxy({
    __renderHtml: renderHtml,
    getText: () => curLine,
    setText: (next) => {
      const n = String(next ?? "");
      if (!liveOp && !onChangeParent && curLine) __gasDocBody.replaceText(curLine, n);
      curLine = n;
      sync();
      return pObj;
    },
    appendText: (s) => {
      curLine = curLine + String(s ?? "");
      sync();
      return __makeGasTextObj(() => curLine, (v) => pObj.setText(v), st, sync);
    },
    editAsText: () => __makeGasTextObj(() => curLine, (v) => pObj.setText(v), st, sync),
    asText: () => __makeGasTextObj(() => curLine, (v) => pObj.setText(v), st, sync),
    asParagraph: () => pObj,
    asListItem: () => pObj,
    getType: () => "PARAGRAPH",
    getNumChildren: () => 1,
    getChild: () => __makeGasTextObj(() => curLine, (v) => pObj.setText(v), st, sync),
    setHeading: (h) => { heading = String(h || "NORMAL").toUpperCase(); sync(); return pObj; },
    getHeading: () => heading,
    setAlignment: (a) => { st.align = String(a || "left").toLowerCase(); sync(); return pObj; },
    getAlignment: () => (st.align || "left").toUpperCase(),
    setFontFamily: (f) => { st.fontFamily = f; sync(); return pObj; },
    setFontSize: (sz) => { st.fontSize = Number(sz) || 13; sync(); return pObj; },
    setBold: (b) => { st.bold = Boolean(b); sync(); return pObj; },
    setItalic: (i) => { st.italic = Boolean(i); sync(); return pObj; },
    setUnderline: (u) => { st.underline = Boolean(u); sync(); return pObj; },
    setStrikethrough: (s) => { st.strike = Boolean(s); sync(); return pObj; },
    setForegroundColor: (c) => { st.color = String(c); sync(); return pObj; },
    setBackgroundColor: (c) => { st.bg = String(c); sync(); return pObj; },
    setLineSpacing: (v) => { st.lineHeight = Number(v); sync(); return pObj; },
    setSpacingBefore: (v) => { st.marginTop = Number(v); sync(); return pObj; },
    setSpacingAfter: (v) => { st.marginBottom = Number(v); sync(); return pObj; },
    setIndentFirstLine: (v) => { st.textIndent = Number(v); sync(); return pObj; },
    setIndentStart: (v) => { st.marginLeft = Number(v); sync(); return pObj; },
    setIndentEnd: () => pObj,
    setAttributes: (attrs) => { __applyAttrMap(st, attrs); sync(); return pObj; },
    getAttributes: () => Object.assign({}, __docAttrs, st),
    removeFromParent: () => { curLine = ""; sync(); return pObj; },
  });
  return pObj;
};

const __makeGasTable = (cells) => {
  const op = { method: "insertText", args: [""] };
  __ops.push(op);
  const state = {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    colWidths: {},
    rows: [],
  };

  const renderTable = () => {
    const borderless = state.borderWidth === 0 || /^#?fff(fff)?$/i.test(String(state.borderColor || "")) || String(state.borderColor || "").toLowerCase() === "transparent";
    const borderCss = borderless ? "none" : (state.borderWidth + "px solid " + (state.borderColor || "#cbd5e1"));
    const rowsHtml = state.rows
      .map((row) => {
        const trStyle = row.minHeight ? ' style="height:' + row.minHeight + 'pt"' : "";
        const tds = row.cells
          .map((cell, ci) => {
            const tdParts = ["border:" + borderCss, "padding:" + cell.padTop + "pt " + cell.padRight + "pt " + cell.padBottom + "pt " + cell.padLeft + "pt"];
            const w = cell.width || state.colWidths[ci];
            if (w) tdParts.push("width:" + w + "pt");
            if (cell.bg) tdParts.push("background-color:" + cell.bg);
            if (cell.vAlign) tdParts.push("vertical-align:" + cell.vAlign);
            const inner = cell.paragraphs.map((p) => p.__renderHtml()).join("");
            return '<td style="' + tdParts.join(";") + '">' + (inner || "<p><br/></p>") + "</td>";
          })
          .join("");
        return "<tr" + trStyle + ">" + tds + "</tr>";
      })
      .join("");
    op.args[0] = '<table style="border-collapse:collapse;width:100%;' + (borderless ? "border:none;" : "") + '"><tbody>' + rowsHtml + "</tbody></table>";
  };

  const makeCell = (text) => {
    const cellState = {
      width: null,
      bg: null,
      vAlign: "top",
      padTop: 4,
      padBottom: 4,
      padLeft: 6,
      padRight: 6,
      paragraphs: [],
    };
    const firstP = __makeGasParagraph(String(text ?? ""), null, renderTable);
    cellState.paragraphs.push(firstP);

    const cellObj = __wrapGasProxy({
      __state: cellState,
      getText: () => cellState.paragraphs.map((p) => p.getText()).join("\\n"),
      setText: (s) => {
        cellState.paragraphs.length = 0;
        cellState.paragraphs.push(__makeGasParagraph(String(s ?? ""), null, renderTable));
        renderTable();
        return cellObj;
      },
      appendParagraph: (s) => {
        const p = __makeGasParagraph(String(s ?? ""), null, renderTable);
        cellState.paragraphs.push(p);
        renderTable();
        return p;
      },
      insertParagraph: (idx, s) => {
        const p = __makeGasParagraph(String(s ?? ""), null, renderTable);
        cellState.paragraphs.splice(Math.max(0, Number(idx) || 0), 0, p);
        renderTable();
        return p;
      },
      getNumChildren: () => cellState.paragraphs.length,
      getChild: (idx) => cellState.paragraphs[idx] || cellState.paragraphs[0],
      editAsText: () => cellState.paragraphs[0].editAsText(),
      asText: () => cellState.paragraphs[0].editAsText(),
      asTableCell: () => cellObj,
      getType: () => "TABLE_CELL",
      setWidth: (w) => { cellState.width = Number(w) || null; renderTable(); return cellObj; },
      getWidth: () => cellState.width,
      setBackgroundColor: (c) => { cellState.bg = c ? String(c) : null; renderTable(); return cellObj; },
      getBackgroundColor: () => cellState.bg,
      setVerticalAlignment: (v) => { cellState.vAlign = String(v || "top").toLowerCase(); renderTable(); return cellObj; },
      getVerticalAlignment: () => cellState.vAlign.toUpperCase(),
      setPaddingTop: (v) => { cellState.padTop = Number(v) || 0; renderTable(); return cellObj; },
      setPaddingBottom: (v) => { cellState.padBottom = Number(v) || 0; renderTable(); return cellObj; },
      setPaddingLeft: (v) => { cellState.padLeft = Number(v) || 0; renderTable(); return cellObj; },
      setPaddingRight: (v) => { cellState.padRight = Number(v) || 0; renderTable(); return cellObj; },
      getPaddingTop: () => cellState.padTop,
      getPaddingBottom: () => cellState.padBottom,
      getPaddingLeft: () => cellState.padLeft,
      getPaddingRight: () => cellState.padRight,
      setBold: (b) => { cellState.paragraphs.forEach((p) => p.setBold(b)); return cellObj; },
      setItalic: (i) => { cellState.paragraphs.forEach((p) => p.setItalic(i)); return cellObj; },
      setUnderline: (u) => { cellState.paragraphs.forEach((p) => p.setUnderline(u)); return cellObj; },
      setFontSize: (sz) => { cellState.paragraphs.forEach((p) => p.setFontSize(sz)); return cellObj; },
      setFontFamily: (f) => { cellState.paragraphs.forEach((p) => p.setFontFamily(f)); return cellObj; },
      setForegroundColor: (c) => { cellState.paragraphs.forEach((p) => p.setForegroundColor(c)); return cellObj; },
      setAttributes: (attrs) => { cellState.paragraphs.forEach((p) => p.setAttributes(attrs)); return cellObj; },
      clear: () => cellObj.setText(""),
      merge: () => cellObj,
    });
    return cellObj;
  };

  const makeRow = (rowCells) => {
    const rowState = {
      minHeight: null,
      cells: [],
      cellObjs: [],
    };
    const arr = Array.isArray(rowCells) ? rowCells : [];
    for (const c of arr) {
      const co = makeCell(c);
      rowState.cells.push(co.__state);
      rowState.cellObjs.push(co);
    }
    const rowObj = __wrapGasProxy({
      __state: rowState,
      getNumCells: () => rowState.cellObjs.length,
      getNumChildren: () => rowState.cellObjs.length,
      getCell: (ci) => rowState.cellObjs[ci] || makeCell(""),
      getChild: (ci) => rowState.cellObjs[ci] || makeCell(""),
      appendTableCell: (txt) => {
        const co = makeCell(txt);
        rowState.cells.push(co.__state);
        rowState.cellObjs.push(co);
        renderTable();
        return co;
      },
      insertTableCell: (ci, txt) => {
        const co = makeCell(txt);
        const idx = Math.max(0, Number(ci) || 0);
        rowState.cells.splice(idx, 0, co.__state);
        rowState.cellObjs.splice(idx, 0, co);
        renderTable();
        return co;
      },
      removeCell: (ci) => {
        rowState.cells.splice(ci, 1);
        const [removed] = rowState.cellObjs.splice(ci, 1);
        renderTable();
        return removed || null;
      },
      setMinimumHeight: (h) => { rowState.minHeight = Number(h) || null; renderTable(); return rowObj; },
      getMinimumHeight: () => rowState.minHeight,
      setAttributes: (attrs) => { rowState.cellObjs.forEach((c) => c.setAttributes(attrs)); return rowObj; },
      asTableRow: () => rowObj,
      getType: () => "TABLE_ROW",
      getText: () => rowState.cellObjs.map((c) => c.getText()).join("\\t"),
    });
    return rowObj;
  };

  const rowObjs = [];
  if (Array.isArray(cells)) {
    for (const r of cells) {
      const ro = makeRow(r);
      state.rows.push(ro.__state);
      rowObjs.push(ro);
    }
  }
  renderTable();

  const tableObj = __wrapGasProxy({
    getNumRows: () => rowObjs.length,
    getNumChildren: () => rowObjs.length,
    getRow: (ri) => rowObjs[ri] || makeRow([]),
    getChild: (ri) => rowObjs[ri] || makeRow([]),
    getCell: (ri, ci) => (rowObjs[ri] ? rowObjs[ri].getCell(ci) : makeCell("")),
    appendTableRow: (rowCells) => {
      const ro = makeRow(rowCells || []);
      state.rows.push(ro.__state);
      rowObjs.push(ro);
      renderTable();
      return ro;
    },
    insertTableRow: (ri, rowCells) => {
      const ro = makeRow(rowCells || []);
      const idx = Math.max(0, Number(ri) || 0);
      state.rows.splice(idx, 0, ro.__state);
      rowObjs.splice(idx, 0, ro);
      renderTable();
      return ro;
    },
    removeRow: (ri) => {
      state.rows.splice(ri, 1);
      const [removed] = rowObjs.splice(ri, 1);
      renderTable();
      return removed || null;
    },
    setBorderWidth: (w) => { state.borderWidth = Number(w) || 0; renderTable(); return tableObj; },
    getBorderWidth: () => state.borderWidth,
    setBorderColor: (c) => { state.borderColor = String(c ?? "#cbd5e1"); renderTable(); return tableObj; },
    getBorderColor: () => state.borderColor,
    setColumnWidth: (ci, w) => { state.colWidths[Number(ci) || 0] = Number(w) || 0; renderTable(); return tableObj; },
    getColumnWidth: (ci) => state.colWidths[Number(ci) || 0] || null,
    setAttributes: (attrs) => { rowObjs.forEach((r) => r.setAttributes(attrs)); return tableObj; },
    getAttributes: () => Object.assign({}, __docAttrs),
    asTable: () => tableObj,
    getType: () => "TABLE",
    getText: () => rowObjs.map((r) => r.getText()).join("\\n"),
    removeFromParent: () => { op.args[0] = ""; return tableObj; },
  });
  __docTables.push(tableObj);
  return tableObj;
};

const __gasDocBody = __wrapGasProxy({
  getText: function () { return __docTextState; },
  setText: function (txt) {
    __docTextState = String(txt ?? "");
    __ops.push({ method: "setHtml", args: [__textToHtml(__docTextState)] });
    return __gasDocBody;
  },
  clear: function () {
    __docTextState = "";
    __docTables.length = 0;
    __ops.push({ method: "setHtml", args: ["<p></p>"] });
    return __gasDocBody;
  },
  editAsText: function () {
    return __makeGasTextObj(() => __docTextState, (v) => __gasDocBody.setText(v));
  },
  asText: function () {
    return __gasDocBody.editAsText();
  },
  setMarginTop: function (pt) { __docMargins.top = Number(pt) || 0; return __gasDocBody; },
  setMarginBottom: function (pt) { __docMargins.bottom = Number(pt) || 0; return __gasDocBody; },
  setMarginLeft: function (pt) { __docMargins.left = Number(pt) || 0; return __gasDocBody; },
  setMarginRight: function (pt) { __docMargins.right = Number(pt) || 0; return __gasDocBody; },
  getMarginTop: function () { return __docMargins.top; },
  getMarginBottom: function () { return __docMargins.bottom; },
  getMarginLeft: function () { return __docMargins.left; },
  getMarginRight: function () { return __docMargins.right; },
  setPageWidth: function (pt) { __docMargins.width = Number(pt) || 595.3; return __gasDocBody; },
  setPageHeight: function (pt) { __docMargins.height = Number(pt) || 841.9; return __gasDocBody; },
  getPageWidth: function () { return __docMargins.width; },
  getPageHeight: function () { return __docMargins.height; },
  setAttributes: function (attrs) { if (attrs && typeof attrs === "object") Object.assign(__docAttrs, attrs); return __gasDocBody; },
  getAttributes: function () { return Object.assign({}, __docAttrs); },
  appendParagraph: function (txt) {
    const s = String(txt ?? "");
    __docTextState = __docTextState ? __docTextState + "\\n" + s : s;
    const op = { method: "insertText", args: ["<p>" + __escapeHtml(s) + "</p>"] };
    __ops.push(op);
    return __makeGasParagraph(s, op);
  },
  insertParagraph: function (_idx, txt) {
    return __gasDocBody.appendParagraph(txt);
  },
  appendListItem: function (txt) {
    return __gasDocBody.appendParagraph("• " + String(txt ?? ""));
  },
  insertListItem: function (_idx, txt) {
    return __gasDocBody.appendListItem(txt);
  },
  appendHorizontalRule: function () {
    __ops.push({ method: "insertText", args: ["<hr />"] });
    return __gasDocBody;
  },
  insertHorizontalRule: function () {
    return __gasDocBody.appendHorizontalRule();
  },
  appendPageBreak: function () {
    __ops.push({ method: "insertText", args: ['<div data-page-break="true" class="doc-page-break"></div>'] });
    return __gasDocBody;
  },
  insertPageBreak: function () {
    return __gasDocBody.appendPageBreak();
  },
  appendTable: function (cells) {
    return __makeGasTable(cells);
  },
  insertTable: function (_idx, cells) {
    return __makeGasTable(cells);
  },
  getTables: function () { return __docTables.slice(); },
  getListItems: function () { return []; },
  replaceText: function (searchPattern, replacement) {
    const rep = String(replacement ?? "");
    try {
      const re = searchPattern instanceof RegExp ? searchPattern : new RegExp(String(searchPattern), "g");
      const nextText = __docTextState.replace(re, rep);
      if (nextText !== __docTextState) {
        __docTextState = nextText;
        if (typeof searchPattern === "string" && !/[.*+?^\${}()|[\\]\\\\]/.test(searchPattern)) {
          __ops.push({ method: "replaceAll", args: [searchPattern, rep] });
        } else {
          __ops.push({ method: "setHtml", args: [__textToHtml(__docTextState)] });
        }
      }
    } catch (_e) {
      __docTextState = __docTextState.split(String(searchPattern)).join(rep);
      __ops.push({ method: "replaceAll", args: [String(searchPattern), rep] });
    }
    return __gasDocBody;
  },
  findText: function (pattern) {
    try {
      const re = pattern instanceof RegExp ? pattern : new RegExp(String(pattern));
      const m = __docTextState.match(re);
      return m ? { getElement: () => __makeGasTextObj(() => m[0], () => {}) } : null;
    } catch (_e) {
      return __docTextState.includes(String(pattern)) ? { getElement: () => __makeGasTextObj(() => String(pattern), () => {}) } : null;
    }
  },
  getParagraphs: function () {
    return __docTextState.split(/\\r?\\n/).map((line) => __makeGasParagraph(line));
  },
  getNumChildren: function () {
    return __docTextState ? __docTextState.split(/\\r?\\n/).length : 0;
  },
  getChild: function (idx) {
    const lines = __docTextState.split(/\\r?\\n/);
    return __makeGasParagraph(lines[idx] ?? "");
  }
});

const __gasDoc = __wrapGasProxy({
  getName: function () { return String(__readonly.__docTitle || "Document"); },
  getBody: function () { return __gasDocBody; },
  getHeader: function () { return __gasDocBody; },
  getFooter: function () { return __gasDocBody; },
  addHeader: function () { return __gasDocBody; },
  addFooter: function () { return __gasDocBody; },
  getSelection: function () {
    const sel = String(__readonly.__get_getSelectedText || __readonly.__get_getSelection || "");
    if (!sel) return null;
    return {
      getSelectedText: () => sel,
      getRangeElements: () => [{ getElement: () => __makeGasTextObj(() => sel, () => {}) }]
    };
  },
  saveAndClose: function () {}
});

const DocumentApp = {
  getActiveDocument: function () { return __gasDoc; },
  create: function () { return __gasDoc; },
  openById: function () { return __gasDoc; },
  openByUrl: function () { return __gasDoc; },
  getUi: function () {
    return {
      alert: (msg) => Logger.log("[Alert] " + String(msg)),
      ButtonSet: { OK: "OK", OK_CANCEL: "OK_CANCEL", YES_NO: "YES_NO" }
    };
  },
  ParagraphHeading: { NORMAL: "NORMAL", HEADING1: "HEADING1", HEADING2: "HEADING2", HEADING3: "HEADING3", HEADING4: "HEADING4", TITLE: "TITLE", SUBTITLE: "SUBTITLE" },
  HorizontalAlignment: { LEFT: "LEFT", CENTER: "CENTER", RIGHT: "RIGHT", JUSTIFY: "JUSTIFY" },
  VerticalAlignment: { TOP: "TOP", CENTER: "CENTER", BOTTOM: "BOTTOM" },
  GlyphType: { BULLET: "BULLET", HOLLOW_BULLET: "HOLLOW_BULLET", SQUARE_BULLET: "SQUARE_BULLET", NUMBER: "NUMBER", LATIN_UPPER: "LATIN_UPPER", LATIN_LOWER: "LATIN_LOWER", ROMAN_UPPER: "ROMAN_UPPER", ROMAN_LOWER: "ROMAN_LOWER" },
  ElementType: { PARAGRAPH: "PARAGRAPH", TABLE: "TABLE", TABLE_ROW: "TABLE_ROW", TABLE_CELL: "TABLE_CELL", LIST_ITEM: "LIST_ITEM", TEXT: "TEXT", BODY_SECTION: "BODY_SECTION", HORIZONTAL_RULE: "HORIZONTAL_RULE", PAGE_BREAK: "PAGE_BREAK" },
  Attribute: {
    FONT_FAMILY: "FONT_FAMILY",
    FONT_SIZE: "FONT_SIZE",
    BOLD: "BOLD",
    ITALIC: "ITALIC",
    UNDERLINE: "UNDERLINE",
    STRIKETHROUGH: "STRIKETHROUGH",
    FOREGROUND_COLOR: "FOREGROUND_COLOR",
    BACKGROUND_COLOR: "BACKGROUND_COLOR",
    LINE_SPACING: "LINE_SPACING",
    SPACING_BEFORE: "SPACING_BEFORE",
    SPACING_AFTER: "SPACING_AFTER",
    INDENT_FIRST_LINE: "INDENT_FIRST_LINE",
    INDENT_START: "INDENT_START",
    INDENT_END: "INDENT_END",
    HORIZONTAL_ALIGNMENT: "HORIZONTAL_ALIGNMENT",
    VERTICAL_ALIGNMENT: "VERTICAL_ALIGNMENT",
    WIDTH: "WIDTH",
    HEIGHT: "HEIGHT",
    BORDER_COLOR: "BORDER_COLOR",
    BORDER_WIDTH: "BORDER_WIDTH",
    PADDING_TOP: "PADDING_TOP",
    PADDING_BOTTOM: "PADDING_BOTTOM",
    PADDING_LEFT: "PADDING_LEFT",
    PADDING_RIGHT: "PADDING_RIGHT",
    MARGIN_TOP: "MARGIN_TOP",
    MARGIN_BOTTOM: "MARGIN_BOTTOM",
    MARGIN_LEFT: "MARGIN_LEFT",
    MARGIN_RIGHT: "MARGIN_RIGHT",
  }
};

// --- Google Sheets Apps Script Compatibility (SpreadsheetApp) ---
const __cellsMirror = Object.assign({}, __readonly.__cellsSnapshot || {});
const __colToLetters = (col0) => {
  let s = "";
  let n = col0;
  while (true) {
    s = String.fromCharCode(65 + (n % 26)) + s;
    if (n < 26) break;
    n = Math.floor(n / 26) - 1;
  }
  return s;
};
const __lettersToCol = (letters) => {
  let c = 0;
  const up = letters.toUpperCase();
  for (let i = 0; i < up.length; i++) c = c * 26 + (up.charCodeAt(i) - 64);
  return c - 1;
};
const __parseA1Cell = (ref) => {
  const m = String(ref).trim().match(/^\\$?([A-Za-z]+)\\$?(\\d+)$/);
  if (!m) return null;
  return { r: parseInt(m[2], 10) - 1, c: __lettersToCol(m[1]) };
};
const __cellKey0 = (r, c) => __colToLetters(c) + String(r + 1);
const __getMirrorVal = (r, c) => {
  const raw = __cellsMirror[__cellKey0(r, c)];
  if (raw === undefined || raw === null) return "";
  return raw;
};
const __setMirrorVal = (r, c, val) => {
  const s = val === undefined || val === null ? "" : String(val);
  __cellsMirror[__cellKey0(r, c)] = s;
  __ops.push({ method: "set", args: [r, c, s] });
};
const __computeLastRow1 = () => {
  let maxR = 0;
  for (const k of Object.keys(__cellsMirror)) {
    const v = __cellsMirror[k];
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      const p = __parseA1Cell(k);
      if (p) maxR = Math.max(maxR, p.r + 1);
    }
  }
  return maxR;
};
const __computeLastCol1 = () => {
  let maxC = 0;
  for (const k of Object.keys(__cellsMirror)) {
    const v = __cellsMirror[k];
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      const p = __parseA1Cell(k);
      if (p) maxC = Math.max(maxC, p.c + 1);
    }
  }
  return maxC;
};

const __makeGasRange = (r0, c0, numRows, numCols) => {
  const rows = Math.max(1, numRows || 1);
  const cols = Math.max(1, numCols || 1);
  const rangeObj = __wrapGasProxy({
    getRow: () => r0 + 1,
    getColumn: () => c0 + 1,
    getNumRows: () => rows,
    getNumColumns: () => cols,
    getA1Notation: () =>
      rows === 1 && cols === 1
        ? __cellKey0(r0, c0)
        : __cellKey0(r0, c0) + ":" + __cellKey0(r0 + rows - 1, c0 + cols - 1),
    getValue: () => {
      const s = __getMirrorVal(r0, c0);
      if (s !== "" && !isNaN(Number(s)) && !/^0\\d+/.test(s)) return Number(s);
      return s;
    },
    getDisplayValue: () => String(__getMirrorVal(r0, c0)),
    setValue: (val) => {
      __setMirrorVal(r0, c0, val);
      return rangeObj;
    },
    setFormula: (f) => {
      const str = String(f ?? "");
      __setMirrorVal(r0, c0, str.startsWith("=") ? str : "=" + str);
      return rangeObj;
    },
    getValues: () => {
      const out = [];
      for (let dr = 0; dr < rows; dr++) {
        const rowArr = [];
        for (let dc = 0; dc < cols; dc++) {
          const s = __getMirrorVal(r0 + dr, c0 + dc);
          rowArr.push(s !== "" && !isNaN(Number(s)) && !/^0\\d+/.test(s) ? Number(s) : s);
        }
        out.push(rowArr);
      }
      return out;
    },
    getDisplayValues: () => {
      const out = [];
      for (let dr = 0; dr < rows; dr++) {
        const rowArr = [];
        for (let dc = 0; dc < cols; dc++) rowArr.push(String(__getMirrorVal(r0 + dr, c0 + dc)));
        out.push(rowArr);
      }
      return out;
    },
    setValues: (matrix) => {
      if (!Array.isArray(matrix)) return rangeObj;
      for (let dr = 0; dr < matrix.length; dr++) {
        const rowArr = matrix[dr];
        if (!Array.isArray(rowArr)) continue;
        for (let dc = 0; dc < rowArr.length; dc++) {
          __setMirrorVal(r0 + dr, c0 + dc, rowArr[dc]);
        }
      }
      return rangeObj;
    },
    setFormulas: (matrix) => rangeObj.setValues(matrix),
    clearContent: () => {
      for (let dr = 0; dr < rows; dr++) {
        for (let dc = 0; dc < cols; dc++) {
          delete __cellsMirror[__cellKey0(r0 + dr, c0 + dc)];
          __ops.push({ method: "clear", args: [r0 + dr, c0 + dc] });
        }
      }
      return rangeObj;
    },
    clear: () => rangeObj.clearContent(),
    setFontWeight: (w) => {
      const bold = String(w).toLowerCase() === "bold";
      __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { bold }] });
      return rangeObj;
    },
    setFontStyle: (st) => {
      const italic = String(st).toLowerCase() === "italic";
      __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { italic }] });
      return rangeObj;
    },
    setBackground: (bg) => {
      __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { bg: String(bg) }] });
      return rangeObj;
    },
    setFontColor: (color) => {
      __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { color: String(color) }] });
      return rangeObj;
    },
    setFontSize: (sz) => {
      __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { font_size: Number(sz) || 12 }] });
      return rangeObj;
    },
    setHorizontalAlignment: (al) => {
      const align = String(al).toLowerCase();
      if (align === "left" || align === "center" || align === "right") {
        __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { align }] });
      }
      return rangeObj;
    },
    setNumberFormat: (fmt) => {
      const s = String(fmt || "");
      let nf = "number";
      if (s.includes("%")) nf = "percent";
      else if (s.includes("₫") || s.toLowerCase().includes("vnd")) nf = "currency_vnd";
      else if (s.includes("$")) nf = "currency_usd";
      else if (s.includes("dd") || s.includes("yyyy")) nf = "date_vn";
      __ops.push({ method: "styleRange", args: [r0, c0, r0 + rows - 1, c0 + cols - 1, { num_format: nf }] });
      return rangeObj;
    }
  });
  return rangeObj;
};

const __gasSheet = __wrapGasProxy({
  getName: () => String(__readonly.__sheetName || "Sheet1"),
  getLastRow: () => __computeLastRow1(),
  getLastColumn: () => __computeLastCol1(),
  getDataRange: () => __makeGasRange(0, 0, Math.max(1, __computeLastRow1()), Math.max(1, __computeLastCol1())),
  getRange: (a1OrRow, col, numRows, numCols) => {
    if (typeof a1OrRow === "string") {
      const parts = a1OrRow.split(":");
      const p1 = __parseA1Cell(parts[0]) || { r: 0, c: 0 };
      const p2 = parts[1] ? (__parseA1Cell(parts[1]) || p1) : p1;
      const r0 = Math.min(p1.r, p2.r);
      const c0 = Math.min(p1.c, p2.c);
      return __makeGasRange(r0, c0, Math.abs(p2.r - p1.r) + 1, Math.abs(p2.c - p1.c) + 1);
    }
    const r0 = Math.max(0, (Number(a1OrRow) || 1) - 1);
    const c0 = Math.max(0, (Number(col) || 1) - 1);
    return __makeGasRange(r0, c0, Number(numRows) || 1, Number(numCols) || 1);
  },
  appendRow: (arr) => {
    if (!Array.isArray(arr)) return __gasSheet;
    const targetR = __computeLastRow1();
    for (let c = 0; c < arr.length; c++) __setMirrorVal(targetR, c, arr[c]);
    return __gasSheet;
  },
  clear: () => {
    const lr = Math.max(1, __computeLastRow1());
    const lc = Math.max(1, __computeLastCol1());
    for (const k of Object.keys(__cellsMirror)) delete __cellsMirror[k];
    __ops.push({ method: "clearRange", args: [0, 0, lr - 1, lc - 1] });
    return __gasSheet;
  },
  setColumnWidth: (col1, px) => {
    __ops.push({ method: "setColWidth", args: [Math.max(0, (Number(col1) || 1) - 1), Number(px) || 120] });
    return __gasSheet;
  }
});

const __gasSpreadsheet = __wrapGasProxy({
  getName: () => String(__readonly.__sheetName || "Spreadsheet"),
  getActiveSheet: () => __gasSheet,
  getSheets: () => [__gasSheet],
  getSheetByName: () => __gasSheet,
  getRange: (a1) => __gasSheet.getRange(a1),
  toast: (msg) => Logger.log("[Toast] " + String(msg))
});

const SpreadsheetApp = {
  getActiveSpreadsheet: () => __gasSpreadsheet,
  getActive: () => __gasSpreadsheet,
  getActiveSheet: () => __gasSheet,
  flush: () => {},
  getUi: () => ({
    alert: (msg) => Logger.log("[Alert] " + String(msg)),
    ButtonSet: { OK: "OK", OK_CANCEL: "OK_CANCEL", YES_NO: "YES_NO" }
  })
};

try {
  (function (${o}) {
    ${r}${d}
  })(__api);
  self.postMessage({ ok: true, ops: __ops, logs: __logs });
} catch (err) {
  self.postMessage({ ok: false, ops: __ops, logs: __logs, error: String(err) });
}
`;if(typeof Worker>"u"||typeof URL?.createObjectURL!="function"){p({ok:!1,ops:[],logs:[],error:"Môi trường hiện tại không hỗ trợ Web Worker sandbox."});return}const s=new Blob([h],{type:"application/javascript"}),n=URL.createObjectURL(s);let a=!1;const x=new Worker(n),g=()=>{URL.revokeObjectURL(n),x.terminate()},l=window.setTimeout(()=>{a||(a=!0,g(),p({ok:!1,ops:[],logs:[],error:`Macro vượt quá thời gian cho phép (${c}ms) và đã bị dừng an toàn.`}))},c);x.onmessage=v=>{a||(a=!0,window.clearTimeout(l),g(),p(v.data))},x.onerror=v=>{a||(a=!0,window.clearTimeout(l),g(),p({ok:!1,ops:[],logs:[],error:v.message||"Lỗi cú pháp hoặc thực thi trong Macro sandbox."}))}})}const Ie=[{keys:"Ctrl + S",vi:"Lưu tệp hiện tại",en:"Save current file",scope:"Chung"},{keys:"Ctrl + Z / Ctrl + Y",vi:"Hoàn tác / Phục hồi (Làm lại)",en:"Undo / Redo",scope:"Chung"},{keys:"Ctrl + C / X / V",vi:"Sao chép / Cắt / Dán",en:"Copy / Cut / Paste",scope:"Chung"},{keys:"Ctrl + Shift + V",vi:"Dán chỉ giá trị (bỏ công thức / định dạng)",en:"Paste values / plain text",scope:"Chung"},{keys:"Ctrl + F / Ctrl + H",vi:"Tìm kiếm / Tìm & Thay thế",en:"Find / Find & Replace",scope:"Chung"},{keys:"Ctrl + K",vi:"Bảng lệnh nhanh (Command Palette)",en:"Command Palette",scope:"Chung"},{keys:"Ctrl + B / I / U",vi:"In đậm / In nghiêng / Gạch chân",en:"Bold / Italic / Underline",scope:"Văn bản & Bảng"},{keys:"Tab / Shift + Tab",vi:"Chèn Tab / Thụt đầu dòng / Giảm thụt lề",en:"Insert Tab / Indent / Outdent",scope:"Văn bản"},{keys:"Ctrl + Alt + H",vi:"Mở Lịch sử chỉnh sửa & Phiên bản",en:"Open Edit History & Versions",scope:"Văn bản"},{keys:"Ctrl + Shift + S",vi:"Bật / Tắt Nhập liệu giọng nói AI",en:"Toggle Voice Dictation",scope:"Văn bản"},{keys:"F11 / Esc",vi:"Chế độ Tập trung toàn màn hình / Thoát",en:"Focus Mode / Exit",scope:"Văn bản"},{keys:"Alt + =",vi:"AutoSum tính tổng nhanh cột / dòng",en:"AutoSum above/left cells",scope:"Bảng tính"},{keys:"Ctrl + ; / Ctrl + Shift + ;",vi:"Chèn ngày hôm nay / giờ hiện tại",en:"Insert today / current time",scope:"Bảng tính"},{keys:"F4 (khi gõ công thức)",vi:"Khóa địa chỉ tuyệt đối ($A$1)",en:"Toggle absolute reference ($A$1)",scope:"Bảng tính"},{keys:"Ctrl + D / Ctrl + R",vi:"Điền công thức xuống dưới / sang phải",en:"Fill Down / Fill Right",scope:"Bảng tính"},{keys:"Ctrl + ~",vi:"Hiện / Ẩn toàn bộ công thức trên bảng tính",en:"Show / Hide all formulas",scope:"Bảng tính"},{keys:"F5 / Shift + F5",vi:"Trình chiếu từ đầu / từ trang hiện tại",en:"Present from start / current slide",scope:"Trình chiếu"},{keys:"L / P / C (khi chiếu)",vi:"Bật Laser đỏ / Bút vẽ giảng bài / Xóa nét vẽ",en:"Red Laser / Drawing Pen / Clear ink",scope:"Trình chiếu"}];function Ve({open:o,initialTab:t="guide",onClose:u}){const[r]=F(),c=W(),[p,m]=S.useState(t),[y,i]=S.useState(""),[d,f]=S.useState(!1);if(S.useEffect(()=>{o&&(m(t),i(""))},[o,t]),!o)return null;const h=async()=>{f(!0),i("");try{const s=await ae.appCheckUpdate();s.has_update?i(c(`Có bản mới ${s.latest_version} (hiện tại: ${s.current_version})! Tải tại: ${s.html_url}`,`New version ${s.latest_version} available (current: ${s.current_version})! Download: ${s.html_url}`)):i(c(`Bạn đang sử dụng phiên bản mới nhất (${s.current_version}).`,`You are running the latest version (${s.current_version}).`))}catch(s){i(c(`Không kiểm tra được cập nhật: ${String(s)}`,`Update check failed: ${String(s)}`))}finally{f(!1)}};return e.jsx("div",{className:"modal-backdrop no-print",onClick:u,children:e.jsxs("div",{className:"modal-card",style:{width:"min(760px, 95vw)",maxHeight:"88vh",display:"flex",flexDirection:"column"},onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ge,{size:16,color:"var(--accent)"}),c("Trung tâm Trợ giúp & Hướng dẫn — MrOffice Pro","Help & User Guide — MrOffice Pro")]}),e.jsx("button",{type:"button",className:"btn btn-icon",onClick:u,children:e.jsx(D,{size:16})})]}),e.jsx("div",{style:{display:"flex",gap:6,padding:"10px 14px",borderBottom:"1px solid var(--border)",flexWrap:"wrap",background:"var(--bg-surface-2)"},children:[["guide",e.jsx(ue,{size:13},"g"),c("Hướng dẫn nhanh","Quick Guide")],["nd30",e.jsx(fe,{size:13},"n"),c("Cẩm nang NĐ 30/2020","VN Decree 30 Guide")],["shortcuts",e.jsx(me,{size:13},"k"),c("Bảng phím tắt","Shortcuts")],["about",e.jsx(xe,{size:13},"a"),c("Giới thiệu & Cập nhật","About & Updates")]].map(([s,n,a])=>e.jsxs("button",{type:"button",className:`btn ${p===s?"btn-primary":""}`,style:{fontSize:12,padding:"4px 10px"},onClick:()=>m(s),children:[n," ",a]},s))}),e.jsxs("div",{className:"modal-body",style:{overflowY:"auto",display:"flex",flexDirection:"column",gap:12,fontSize:13,lineHeight:1.55},children:[p==="guide"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{padding:12,borderRadius:8,background:"var(--bg-surface-2)",border:"1px solid var(--border)"},children:[e.jsxs("div",{style:{fontWeight:700,marginBottom:4,color:"var(--accent)"},children:["1. ",c("Soạn thảo Văn bản (Docs) — 48 Mẫu & Chuẩn .docx","Documents — 48 Templates & .docx")]}),e.jsxs("ul",{style:{margin:"4px 0 0 18px",padding:0},children:[e.jsx("li",{children:c("Mở nhanh 48 mẫu (gồm 8 mẫu Công chức & Nhà nước chuẩn NĐ30) tại Tệp → Tạo từ mẫu.","Open 48 templates (including VN civil-service templates) via File → Templates.")}),e.jsx("li",{children:c("Chèn ảnh hoặc chữ ký: tự chọn kích thước (px) và vị trí (Nổi trên chữ để kéo thả tự do) ngay khi chèn.","Insert images & signatures: choose exact width (px) and free-drag placement before inserting.")}),e.jsx("li",{children:c("Dùng menu Chỉnh sửa ▾ hoặc Thanh truy cập nhanh trên cùng để Hoàn tác (Ctrl+Z), Phục hồi (Ctrl+Y) và xem Lịch sử chỉnh sửa.","Use Edit ▾ menu or Quick Access bar for Undo, Redo, and Edit History.")})]})]}),e.jsxs("div",{style:{padding:12,borderRadius:8,background:"var(--bg-surface-2)",border:"1px solid var(--border)"},children:[e.jsxs("div",{style:{fontWeight:700,marginBottom:4,color:"#16a34a"},children:["2. ",c("Bảng tính (Sheets) — 97 Hàm Kế toán & Chuẩn .xlsx","Spreadsheets — 97 Accounting Functions & .xlsx")]}),e.jsxs("ul",{style:{margin:"4px 0 0 18px",padding:0},children:[e.jsx("li",{children:c("Gõ dấu = để hiện gợi ý 97 hàm (SUMIFS, COUNTIFS, VLOOKUP, XLOOKUP, NETWORKDAYS, TEXT, MROUND...) kèm hướng dẫn tham số.","Type = for live autocomplete across 97 functions with parameter guides.")}),e.jsx("li",{children:c("Hỗ trợ số kiểu Việt (4.500.000 ₫), phần trăm (15%), kẻ viền gạch đôi kế toán, AutoSum (Alt+=), Dán chỉ giá trị (Ctrl+Shift+V) và Lọc trùng.","Supports VND numbers, %, double-bottom accounting borders, AutoSum (Alt+=), Paste Values, and Dedup.")})]})]}),e.jsxs("div",{style:{padding:12,borderRadius:8,background:"var(--bg-surface-2)",border:"1px solid var(--border)"},children:[e.jsxs("div",{style:{fontWeight:700,marginBottom:4,color:"#9333ea"},children:[e.jsx(be,{size:13,style:{verticalAlign:-2,marginRight:4}}),"3. ",c("Trợ lý AI, Tiện ích mở rộng (Add-ons) & PDF / Trình chiếu","AI Assistant, Add-ons, PDF & Slides")]}),e.jsxs("ul",{style:{margin:"4px 0 0 18px",padding:0},children:[e.jsx("li",{children:c("Vào tab Tiện ích (Add-ons) để mở Trợ lý AI (Gemini, Claude, OpenAI, Ollama), 126 Script/Macro tự động, Trộn thư CSV → hàng loạt .docx, và Khóa mật khẩu AES-256.","Open Add-ons tab for AI Assistant, 126 Scripts/Macros, Mail Merge, and AES-256 encryption.")}),e.jsx("li",{children:c("Chuyển đổi tức thì giữa Văn bản, Bảng tính, Trình chiếu (100 mẫu), PDF Pro và Hình ảnh trên thanh trên cùng.","Switch instantly between Docs, Sheets, Slides (100 templates), PDF Pro, and Image Studio from the top bar.")})]})]})]}),p==="nd30"&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{padding:12,borderRadius:8,background:"rgba(37,99,235,0.08)",border:"1px solid rgba(37,99,235,0.25)"},children:[e.jsx("strong",{children:"🇻🇳 Quy chuẩn soạn thảo theo Nghị định 30/2020/NĐ-CP trong MrOffice Pro"}),e.jsxs("p",{style:{margin:"6px 0 0"},children:["Chỉ cần bấm ",e.jsx("strong",{children:"NĐ30"})," hoặc ",e.jsx("strong",{children:"✓ Rà NĐ30"})," trên tab ",e.jsx("em",{children:"Trang chủ"})," để tự động kiểm tra và chuẩn hóa toàn bộ văn bản trong 1 giây!"]})]}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:12.5},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"var(--bg-surface-2)"},children:[e.jsx("th",{style:{border:"1px solid var(--border)",padding:"6px 8px",textAlign:"left"},children:"Thành phần"}),e.jsx("th",{style:{border:"1px solid var(--border)",padding:"6px 8px",textAlign:"left"},children:"Quy chuẩn NĐ 30/2020"}),e.jsx("th",{style:{border:"1px solid var(--border)",padding:"6px 8px",textAlign:"left"},children:"Thao tác trong MrOffice"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:e.jsx("strong",{children:"Khổ giấy & Lề"})}),e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:"A4 dọc • Trên/Dưới 20–25mm, Trái 30–35mm, Phải 15–20mm"}),e.jsxs("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:["Tab ",e.jsx("em",{children:"Bố cục"})," → Chuẩn NĐ30 hoặc nhập 4 ô mm"]})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:e.jsx("strong",{children:"Phông & Cỡ chữ"})}),e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:"Times New Roman, 13–14pt, giãn dòng 1.3–1.5, thụt dòng 1.27cm"}),e.jsxs("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:["Tab ",e.jsx("em",{children:"Trang chủ"})," → Nút ",e.jsx("code",{children:"NĐ30"})," & ",e.jsx("code",{children:"1.27cm"})]})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:e.jsx("strong",{children:"Số trang"})}),e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:"Canh giữa lề trên, 13–14pt, ẩn ở trang thứ nhất"}),e.jsxs("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:["Tab ",e.jsx("em",{children:"Bố cục"})," → Giữa lề trên (NĐ30) + ✓ Ẩn trang 1"]})]}),e.jsxs("tr",{children:[e.jsx("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:e.jsx("strong",{children:"Quốc hiệu & Ký tên"})}),e.jsxs("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:["Bảng 2 cột ",e.jsx("strong",{children:"không viền"}),", Nơi nhận 11pt, KT./TM./TL."]}),e.jsxs("td",{style:{border:"1px solid var(--border)",padding:"6px 8px"},children:["Tab ",e.jsx("em",{children:"Chèn"})," → ",e.jsx("code",{children:"Quốc hiệu NĐ30"})," & ",e.jsx("code",{children:"Nơi nhận + KT."})]})]})]})]})]}),p==="shortcuts"&&e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:12.5},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"var(--bg-surface-2)"},children:[e.jsx("th",{style:{border:"1px solid var(--border)",padding:"6px 8px",textAlign:"left",width:170},children:c("Phím tắt","Shortcut")}),e.jsx("th",{style:{border:"1px solid var(--border)",padding:"6px 8px",textAlign:"left"},children:c("Chức năng","Action")}),e.jsx("th",{style:{border:"1px solid var(--border)",padding:"6px 8px",textAlign:"left",width:110},children:c("Phạm vi","Scope")})]})}),e.jsx("tbody",{children:Ie.map(s=>e.jsxs("tr",{children:[e.jsx("td",{style:{border:"1px solid var(--border)",padding:"5px 8px"},children:e.jsx("code",{style:{fontWeight:700,color:"var(--accent)"},children:s.keys})}),e.jsx("td",{style:{border:"1px solid var(--border)",padding:"5px 8px"},children:r==="en"?s.en:s.vi}),e.jsx("td",{style:{border:"1px solid var(--border)",padding:"5px 8px",color:"var(--text-muted)"},children:s.scope})]},s.keys))})]}),p==="about"&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,padding:8},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,padding:14,borderRadius:10,background:"var(--bg-surface-2)",border:"1px solid var(--border)"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:18,fontWeight:800},children:"MrOffice Pro"}),e.jsx("div",{style:{fontSize:12.5,color:"var(--text-secondary)",marginTop:2},children:c("Bộ ứng dụng Văn phòng Toàn diện (Văn bản • Bảng tính • Trình chiếu • PDF • Hình ảnh)","All-in-One Desktop Office Suite (Docs • Sheets • Slides • PDF • Images)")}),e.jsxs("div",{style:{fontSize:12,color:"var(--text-muted)",marginTop:4},children:[c("Phát triển bởi:","Developed by:")," ",e.jsx("strong",{children:"Nguyễn Thanh"})," • GitHub:"," ",e.jsxs("a",{href:"https://github.com/nguyenthanhmrt/MrOffice",target:"_blank",rel:"noreferrer",style:{color:"var(--accent)"},children:["nguyenthanhmrt/MrOffice ",e.jsx(ye,{size:11,style:{verticalAlign:-1}})]})]})]}),e.jsxs("button",{type:"button",className:"btn btn-primary",disabled:d,onClick:h,children:[e.jsx(ke,{size:13})," ",d?c("Đang kiểm tra...","Checking..."):c("Kiểm tra cập nhật","Check Updates")]})]}),y&&e.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"rgba(37,99,235,0.08)",border:"1px solid rgba(37,99,235,0.25)",fontSize:12.5},children:y})]})]})]})})}export{Ge as A,ze as E,Ve as H,Ke as O,We as S,He as a,Be as b,je as c,X as d,T as e,_e as g,Fe as p,Ue as r,H as s};
