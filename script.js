(() => {
  const PHONE = '+84904888979';
  // Vị trí chữ và bảng màu của từng mẫu: [tệp, tên màu, màu nút, màu chữ]. Ảnh nền: images/goi-<mẫu>-<màu>.webp
  const DESIGNS = {
    ps: {"ten": "Phú Sĩ", "x": 459, "x2": 459, "y1": 290, "y2": 345, "co": 76, "rong": 540, "rong2": 560, "mau": [["xanh", "Xanh dương", "#1668b0", "#0b2c5c"], ["ngoc", "Xanh ngọc", "#1c8f6d", "#07402f"], ["tim", "Tím", "#6a4bc0", "#2c1b66"], ["hong", "Hồng", "#b8457a", "#5c1236"]]},
    hv: {"ten": "Hoa vàng", "x": 518, "x2": 518, "y1": 306, "y2": 364, "co": 80, "rong": 600, "rong2": 560, "mau": [["xanh", "Xanh lá", "#034b32", "vang"], ["navy", "Xanh navy", "#0b2450", "vang"], ["tim", "Tím than", "#3a174a", "vang"], ["den", "Đen", "#1d2023", "vang"]]},
    ad: {"ten": "Anh đào", "x": 632, "x2": 632, "y1": 250, "y2": 306, "co": 76, "rong": 450, "rong2": 450, "mau": [["xanh", "Xanh navy", "#0b3a63", "#0b2c5c"], ["reu", "Xanh rêu", "#17573f", "#0c3f2c"], ["man", "Đỏ mận", "#6e1230", "#5a0d26"], ["den", "Nâu đen", "#3a312b", "#2d2520"]]},
    sv: {"ten": "Sóng vàng", "x": 552, "x2": 552, "y1": 292, "y2": 350, "co": 80, "rong": 600, "rong2": 560, "mau": [["xanh", "Đỏ đô", "#6d0a18", "vang"], ["navy", "Xanh navy", "#0e2f6b", "vang"], ["luc", "Xanh lục", "#05502f", "vang"], ["den", "Đen", "#2b2623", "vang"]]},
    // Mẫu khác: một màu gốc, đổi màu bằng Tự chọn
    m1: {"ten": "Núi tuyết", "x": 470, "x2": 470, "y1": 308, "y2": 362, "co": 72, "co2": 34, "rong": 500, "rong2": 500, "mau": [["xanh", "Trắng, xanh dương", "#1d5aa6", "#0b2c5c"]]},
    m2: {"ten": "Biển đêm", "x": 530, "x2": 530, "y1": 300, "y2": 354, "co": 72, "co2": 34, "rong": 480, "rong2": 480, "mau": [["xanh", "Xanh navy", "#03274e", "vang"]]},
    m3: {"ten": "Trúc xanh", "x": 490, "x2": 490, "y1": 300, "y2": 354, "co": 72, "co2": 34, "rong": 420, "rong2": 420, "mau": [["xanh", "Xanh lá", "#05512f", "#ffffff"]]},
    m4: {"ten": "Chùa cổ", "x": 520, "x2": 520, "y1": 306, "y2": 360, "co": 72, "co2": 34, "rong": 440, "rong2": 440, "mau": [["xanh", "Kem, xanh navy", "#1b3558", "#0b2c5c"]]},
    m5: {"ten": "Mây đỏ", "x": 505, "x2": 505, "y1": 296, "y2": 350, "co": 72, "co2": 34, "rong": 400, "rong2": 400, "mau": [["xanh", "Đỏ đô", "#7a0a18", "vang"]]},
    m6: {"ten": "Cổng Torii", "x": 510, "x2": 510, "y1": 306, "y2": 358, "co": 72, "co2": 34, "rong": 400, "rong2": 400, "mau": [["xanh", "Trắng, xanh dương", "#1f57a4", "#0b2c5c"]]},
    m7: {"ten": "Hoa xanh", "x": 545, "x2": 545, "y1": 302, "y2": 356, "co": 72, "co2": 34, "rong": 410, "rong2": 410, "mau": [["xanh", "Xanh da trời", "#2f6db5", "#0b2c5c"]]},
    m8: {"ten": "Đêm vàng", "x": 520, "x2": 520, "y1": 296, "y2": 350, "co": 72, "co2": 34, "rong": 430, "rong2": 430, "mau": [["xanh", "Đen", "#1b1a1b", "vang"]]},
    m9: {"ten": "Núi tròn", "x": 490, "x2": 490, "y1": 344, "y2": 396, "co": 72, "co2": 34, "rong": 430, "rong2": 430, "mau": [["xanh", "Vàng kem, xanh navy", "#12304f", "#1c1c1c"]]},
    m10: {"ten": "Lá vàng", "x": 505, "x2": 505, "y1": 292, "y2": 346, "co": 72, "co2": 34, "rong": 400, "rong2": 400, "mau": [["xanh", "Xanh cổ vịt", "#04403d", "vang"]]}
  };
  const $ = (id) => document.getElementById(id);
  const form = $('tryform');
  const status = $('status'), note = status.textContent;

  // Kiểu chữ: [độ đậm, tỷ lệ cỡ chữ, viết hoa]. Chữ nghiêng, viết tay giữ nguyên hoa thường như khách gõ
  const NAME_FONTS = {
    'Montserrat': [800, 1, true], 'Playfair Display': [800, 1.04, true], 'Oswald': [700, 1.1, true], 'Paytone One': [400, 1.02, true],
    'Alfa Slab One': [400, .92, true], 'Lobster': [400, 1.2, false, 4], 'Pacifico': [400, .98, false, 8], 'Dancing Script': [700, 1.32]
  };
  const LINE_FONTS = {
    'Be Vietnam Pro': [600, 1], 'Montserrat': [600, .98], 'Lora': [600, 1.04], 'Oswald': [500, 1.06], 'Patrick Hand': [400, 1.2], 'Dancing Script': [700, 1.24]
  };

  // Thu nhỏ chữ cho vừa bề ngang gói khăn
  const fit = (el, text, size, max) => {
    el.textContent = text;
    el.style.fontSize = size + 'px';
    const w = el.getComputedTextLength();
    if (w > max) el.style.fontSize = (size * max / w) + 'px';
  };

  const design = () => DESIGNS[form.elements.kieu.value];
  const isOwn = () => form.elements.mau.value === 'tu-chon';

  // Màu tự chọn: h 0-359, s và v 0-1
  const own = () => [+$('hue').value, $('sat').value / 100, $('val').value / 100];
  const pure = (h) => [5, 3, 1].map((n) => {
    const k = (n + h / 60) % 6;
    return 1 - Math.max(0, Math.min(k, 4 - k, 1));
  });
  const toHex = (h, s, v) => '#' + pure(h).map((p) => Math.round(255 * v * (1 - s * (1 - p))).toString(16).padStart(2, '0')).join('');
  const toHsv = (r, g, b) => {
    const v = Math.max(r, g, b), c = v - Math.min(r, g, b);
    const h = !c ? 0 : v === r ? ((g - b) / c + 6) % 6 : v === g ? (b - r) / c + 2 : (r - g) / c + 4;
    return [h * 60, v ? c / v : 0, v];
  };
  // Màu nền gốc (s, v) của từng mẫu, dùng làm mốc khi đổi màu
  const BASE = { ps: [.87, .69], hv: [.96, .29], ad: [.89, .39], sv: [.91, .43],
    m1: [.82, .65], m2: [.96, .31], m3: [.94, .32], m4: [.69, .35], m5: [.92, .48], m6: [.81, .64], m7: [.74, .71], m8: [.04, .11], m9: [.77, .31], m10: [.94, .25] };
  const PALE = ['m1', 'm6', 'm7'];                      // nền sáng, chỉ đổi màu họa tiết
  const shade = (v, v0, to) => to <= v0 ? v * to / v0 : v ** (Math.log(to) / Math.log(v0));

  // Chữ phải đọc được trên màu khách chọn
  const ownInk = (kind) => {
    const [h, s, v] = own();
    const dark = toHex(h, Math.min(1, s * 1.1), Math.min(.32, v * .6));
    if (['ad', 'm4', 'm9', ...PALE].includes(kind)) return dark;
    if (kind === 'ps') return shade(.93, BASE.ps[1], v) > .62 ? dark : '#ffffff';
    const [r, g, b] = pure(h).map((p) => (v * (1 - s * (1 - p))) ** 2.2);
    return .21 * r + .72 * g + .07 * b < .13 ? 'vang' : toHex(h, Math.min(1, s * 1.1), .14);
  };
  const color = () => isOwn()
    ? ['xanh', 'tự chọn ' + toHex(...own()).toUpperCase(), toHex(...own()), ownInk(form.elements.kieu.value)]
    : design().mau[+form.elements.mau.value];

  // Tách phần nền cần đổi màu; hoa, mặt trời và nét vàng giữ nguyên
  const layers = {};
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const loadLayer = (kind) => layers[kind] ??= (async () => {
    const img = new Image();
    img.src = `images/goi-${kind}-xanh.webp`;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = 1100; c.height = 558;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0, 1100, 558);
    const src = x.getImageData(0, 0, 1100, 558), p = src.data;
    const idx = [], wt = [], sat = [], val = [];
    for (let i = 0; i < p.length; i += 4) {
      if (!p[i + 3]) continue;
      const [h, s, v] = toHsv(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255);
      let w;
      if (kind === 'm8') w = Math.max(clamp((.2 - v) / .06), clamp((.3 - s) / .1) * clamp((.6 - v) / .15));
      else if (kind === 'm3') w = clamp((h - 112) / 22) * clamp((215 - h) / 15);
      else if (kind === 'm5') {
        w = h > 330 ? 1 : clamp((17 - Math.min(h, 360 - h)) / 8);
        const n = i / 4, px = n % 1100, py = (n / 1100) | 0;
        if ((px - 556) ** 2 + (py - 182) ** 2 < 5800 && v > .52 && s > .7) w = 0;   // mặt trời
      } else if (kind === 'hv' || kind === 'm10') w = clamp((h - 75) / 25) * clamp((215 - h) / 15);
      else if (kind === 'sv') {
        w = h > 330 ? 1 : clamp((17 - Math.min(h, 360 - h)) / 8);
        const n = i / 4, px = n % 1100, py = (n / 1100) | 0;
        if (py < 188 && (px - 586) ** 2 + (py - 170) ** 2 < 5930 && v > .5 && s > .7) w = 0;
      } else w = clamp((h - 165) / 15) * clamp((262 - h) / 12);
      if (w) { idx.push(i); wt.push(w); sat.push(kind === 'm8' ? BASE.m8[0] : s); val.push(v); }
    }
    return { src, idx: Uint32Array.from(idx), wt: Float32Array.from(wt), sat: Float32Array.from(sat), val: Float32Array.from(val) };
  })();

  let drawing = false;
  const paint = async () => {
    if (drawing) return;
    drawing = true;
    try {
      const kind = form.elements.kieu.value, L = await loadLayer(kind);
      await new Promise(requestAnimationFrame);
      if (!isOwn() || kind !== form.elements.kieu.value) return;
      const [h, s, v] = own(), [s0, v0] = BASE[kind], q = pure(h).map((p) => 1 - p);
      const out = new ImageData(new Uint8ClampedArray(L.src.data), 1100, 558), o = out.data;
      const curve = Float32Array.from({ length: 256 }, (_, i) => 255 * clamp(PALE.includes(kind)
        ? 1 - (1 - i / 255) * (1 - v) / (1 - v0)       // giữ nguyên phần trắng
        : shade(i / 255, v0, v)));
      for (let n = 0; n < L.idx.length; n++) {
        const i = L.idx[n], w = L.wt[n], S = Math.min(1, L.sat[n] * s / s0), V = curve[Math.round(L.val[n] * 255)];
        for (let k = 0; k < 3; k++) o[i + k] = o[i + k] * (1 - w) + V * (1 - S * q[k]) * w;
      }
      $('pkCanvas').getContext('2d').putImageData(out, 0, 0);
      $('pkCanvas').hidden = false;
      $('pkArt').style.visibility = 'hidden';
      painted = kind + own();
      shown = kind;
    } catch {
      // Không đọc được ảnh: giữ gói màu gốc, không thử lại liên tục
      painted = form.elements.kieu.value + own();
    } finally {
      drawing = false;
      if (isOwn() && painted !== form.elements.kieu.value + own()) paint();
    }
  };
  let painted = '', shown = '';

  const fontLabel = (id) => $(id).selectedOptions[0].text.toLocaleLowerCase('vi') + ' (' + $(id).value + ')';

  const message = () => {
    const ten = $('ten').value.trim(), dong2 = $('dong2').value.trim();
    return [
      'Chào Fujisan, tôi muốn đặt in khăn lạnh.',
      ten && 'Tên in: ' + ten,
      dong2 && 'Dòng 2: ' + dong2,
      'Kiểu chữ: tên ' + fontLabel('chuTen') + ', địa chỉ ' + fontLabel('chuDong2'),
      'Kiểu bao bì: ' + design().ten + ', màu ' + color()[1].toLocaleLowerCase('vi'),
    ].filter(Boolean).join('\n');
  };

  // Dự phòng cho trình duyệt cũ hoặc trang chưa có HTTPS
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      t.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.append(t);
      t.select();
      const ok = document.execCommand('copy');
      t.remove();
      $('copy').focus();
      if (!ok) throw new Error('copy');
    }
  };

  let lastHex = '#1668b0';
  const render = () => {
    const ten = $('ten').value.trim();
    // Mẫu nền sáng không cho kéo quá tối, để giữ được cảnh núi và hoa
    const kind = form.elements.kieu.value;
    $('val').min = kind === 'ps' ? 55 : PALE.includes(kind) ? 38 : 8;
    const d = design(), [file, , , ink] = color();
    $('tuchon').hidden = !isOwn();
    if (isOwn()) {
      const [h, s, v] = own(), hex = toHex(h, s, v), box = $('tuchon').style;
      box.setProperty('--thumb', hex);
      box.setProperty('--s0', toHex(h, 0, v));
      box.setProperty('--s1', toHex(h, 1, v));
      box.setProperty('--v1', toHex(h, s, .92));
      $('ownDot').style.background = hex;
      $('hex').textContent = 'Mã màu ' + hex.toUpperCase();
      // Vừa đổi mẫu: hiện gói gốc trong lúc tô màu, không để hình mẫu cũ đọng lại
      if (shown !== form.elements.kieu.value) {
        $('pkCanvas').hidden = true;
        $('pkArt').style.visibility = '';
      }
      paint();
    } else {
      shown = '';
      $('pkCanvas').hidden = true;
      $('pkArt').style.visibility = '';
      painted = '';
    }
    const name = $('pkName'), line = $('pkLine');
    $('pkArt').setAttribute('href', `images/goi-${form.elements.kieu.value}-${file}.webp`);
    name.setAttribute('x', d.x);
    name.setAttribute('y', d.y1);
    line.setAttribute('x', d.x2);
    name.style.fill = ink === 'vang' ? 'url(#vang)' : ink;
    line.style.fill = ink === 'vang' ? '#f0cf85' : ink;
    const nameFont = $('chuTen').value, lineFont = $('chuDong2').value;
    const [nw, nk, upper, drop = 0] = NAME_FONTS[nameFont], [lw, lk] = LINE_FONTS[lineFont];
    line.setAttribute('y', d.y2 + drop);   // chữ có đuôi dài thì hạ dòng dưới xuống
    // Chưa nhập gì thì hiện mẫu của Fujisan; đã nhập một ô thì ô còn lại hiện lời nhắc
    const dong2 = $('dong2').value.trim(), blank = !ten && !dong2;
    const shownName = ten || (blank ? 'Fujisan Việt Nam' : 'Tên quán của bạn');
    const text = upper ? shownName.toLocaleUpperCase('vi') : shownName;
    const text2 = dong2 || (blank ? '50 Ngư Hải - TP Vinh' : 'Địa chỉ hoặc số điện thoại');
    const write = (el, str, font, weight, size, max) => {
      el.style.fontFamily = `"${font}", "Be Vietnam Pro", sans-serif`;
      el.style.fontWeight = weight;
      fit(el, str, size, max);
      // Phông tải xong thì đo lại bề ngang
      const spec = `${weight} 60px "${font}"`;
      if (document.fonts && !document.fonts.check(spec, str)) {
        document.fonts.load(spec, str).then(() => {
          if (el.textContent === str && el.style.fontFamily.includes(font)) fit(el, str, size, max);
        }, () => {});
      }
    };
    write(name, text, nameFont, nw, d.co * nk, d.rong);
    write(line, text2, lineFont, lw, (d.co2 || 34) * lk, d.rong2);
    $('chuTen').style.fontFamily = name.style.fontFamily;
    $('chuDong2').style.fontFamily = line.style.fontFamily;
    // Bảng màu đi theo từng thiết kế
    document.querySelectorAll('.sw:not(.sw--own)').forEach((el, i) => {
      el.hidden = !d.mau[i];
      if (el.hidden) return;
      el.querySelector('i').style.background = d.mau[i][2];
      el.querySelector('span').textContent = d.mau[i][1];
    });
    if (!isOwn()) lastHex = color()[2];
    $('packetTitle').textContent = `Gói khăn lạnh kiểu ${d.ten}, màu ${color()[1]}` + (ten ? ', in tên ' + ten : '');
    $('sms').href = 'sms:' + PHONE + '?body=' + encodeURIComponent(message());
    status.textContent = note;
  };

  let started = false, touched = false;   // touched: khách đã tự chỉnh màu
  form.addEventListener('input', (e) => {
    if (e.target.name === 'mau' || e.target.type === 'range') touched = true;
    // Màu tự chọn mặc định chỉ dành cho mẫu đầu; đổi mẫu khác thì về màu gốc của mẫu đó
    if (e.target.name === 'kieu' && !(isOwn() && touched)) form.elements.mau.value = '0';
    // Lần đầu bấm Tự chọn thì bắt đầu từ màu đang xem
    if (e.target.name === 'mau') {
      if (isOwn() && !started) {
        started = true;
        const c = lastHex.match(/\w\w/g).map((x) => parseInt(x, 16) / 255), [h, s, v] = toHsv(...c);
        $('hue').value = h; $('sat').value = s * 100; $('val').value = v * 100;
      }
    }
    render();
  });
  // Mở hoặc thu gọn các mẫu khác; khi thu gọn vẫn giữ lại mẫu đang chọn
  $('them').addEventListener('click', () => {
    const open = $('mauKhac').classList.toggle('open');
    $('them').setAttribute('aria-expanded', open);
    $('themChu').textContent = open ? 'Thu gọn' : 'Xem 10 mẫu khác';
  });
  form.addEventListener('submit', (e) => e.preventDefault());

  $('copy').addEventListener('click', async () => {
    try {
      await copyText(message());
      status.textContent = 'Đã chép. Dán vào Zalo 0904 888 979 hoặc trang Facebook.';
    } catch {
      status.textContent = 'Trình duyệt không cho chép. Vui lòng gọi 0904 888 979.';
    }
  });

  document.querySelectorAll('[data-pick]').forEach((a) =>
    a.addEventListener('click', () => {
      form.elements.kieu.value = a.dataset.pick;
      form.elements.mau.value = a.dataset.mau || '0';
      render();
    }));

  render();
  document.fonts?.ready.then(render);
})();
