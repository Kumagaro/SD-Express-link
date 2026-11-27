const CVT150 = [['Motor', '150 cc, 4 tiempos, 1 cilindro'], ['Potencia', '8.7 HP @ 7500 rpm'], ['Torque', '8.5 N·m @ 6500 rpm'], ['Velocidad máxima', '85 km/h'], ['Transmisión', 'Automática CVT por correa'], ['Frenos', 'Disco delantero y trasero'], ['Suspensión', 'Hidráulica delantera y trasera'], ['Tanque', '6.5 L'], ['Peso neto', '110 kg']];
const CVT180 = [['Motor', '180 cc, 4 tiempos, 1 cilindro'], ['Potencia', '9.1 HP @ 7500 rpm'], ['Torque', '11.2 N·m @ 6000 rpm'], ['Velocidad máxima', '90 km/h'], ['Transmisión', 'Automática CVT por correa'], ['Frenos', 'Disco delantero y trasero'], ['Suspensión', 'Hidráulica delantera y trasera'], ['Tanque', '6.5 L'], ['Peso neto', '112 kg']];
const MOTOS = [
  { id: 'max-one', name: 'Max One', type: 'e', price: '1,150.00', stats: [['45', 'km/h'], ['80–90', 'km'], ['3,000', 'W']], specs: [['Motor', '3,000 W'], ['Batería', 'Iones de litio 48 V · 45 Ah'], ['Tiempo de carga', '6–8 h'], ['Entrada', '100–240 V'], ['Frenos', 'Disco / Tambor'], ['Neumáticos', '80/90-14 sin cámara'], ['Velocidad máxima', '45 km/h'], ['Autonomía', '80–90 km (100–120 km)'], ['Carga máxima', '160 kg']] },
  { id: 'volt', name: 'Volt', type: 'e', price: '1,350.00', stats: [['55', 'km/h'], ['90–100', 'km'], ['3,000', 'W']], specs: [['Motor', '3,000 W'], ['Batería', 'Iones de litio 60 V · 50 Ah'], ['Tiempo de carga', '6–8 h'], ['Entrada', '100–240 V'], ['Frenos', 'Disco / Tambor'], ['Neumáticos', '3.5-10 sin cámara'], ['Velocidad máxima', '55 km/h'], ['Autonomía', '90–100 km'], ['Carga máxima', '65 kg (sin batería)']] },
  { id: '72v', name: '72V', type: 'e', price: '1,550.00', stats: [['65', 'km/h'], ['120–150', 'km'], ['3,000', 'W']], specs: [['Motor', '3,000 W'], ['Batería', 'Iones de litio 72 V · 55 Ah'], ['Tiempo de carga', '6–8 h'], ['Entrada', '100–240 V'], ['Frenos', 'Disco / Tambor'], ['Neumáticos', '120/70-12 sin cámara'], ['Velocidad máxima', '65 km/h'], ['Autonomía', '120–150 km'], ['Carga máxima', '200 kg']] },
  { id: 'zielo', name: 'Zielo', type: 'e', soon: true, noVideo: true, price: '', stats: [['65', 'km/h'], ['120–150', 'km'], ['3,000', 'W']], specs: [['Motor', 'DC de 3,000 W sin escobillas'], ['Batería', 'Litio 72 V · 50 Ah'], ['Tiempo de carga', '6–8 h'], ['Entrada', '100–240 V'], ['Frenos', 'Disco / Disco'], ['Neumáticos', '120/70-12 sin cámara'], ['Velocidad máxima', '65 km/h'], ['Autonomía', '120–150 km'], ['Carga máxima', '200 kg']] },
  { id: 'triciclo', name: 'Triciclo', waName: 'el Triciclo Torvan', type: 'e', noVideo: true, price: '3,400.00', stats: [['42', 'km/h'], ['800', 'kg'], ['1,000', 'W']], specs: [['Motor', '72 V · 1,000 W × 50 h'], ['Batería', 'Comai 72 V · 80 Ah, litio ferrofosfato (LiFePO4)'], ['Panel solar', '600 W'], ['Extensor de autonomía', '60–72 V · 4.5 kW'], ['Velocidad máxima', '42 km/h'], ['Carga máxima', '800 kg'], ['Medidas (L × A × A)', '3,100 × 1,100 × 1,480 mm'], ['Caja de carga', '1,600 × 1,100 mm'], ['Distancia entre ejes', '2,040 mm'], ['Trocha trasera', '860 mm'], ['Llanta delantera', '3.75-12'], ['Llanta trasera', '4.00-12 (incluye repuesto)'], ['Freno delantero', 'Tambor de 130 mm'], ['Freno trasero', 'Tambor de 160 mm'], ['Color', 'Negro'], ['Envío', 'Semiarmado (SKD), protegido con fieltro grueso']] },
  { id: 'trn-250', name: 'TRN 250 CC', type: 'c', price: '2,450.00', stats: [['250', 'cc'], ['15.4', 'HP'], ['6', 'cambios']], specs: [['Motor', 'LIFAN CBB25, monocilíndrico con balanceador, 6 cambios, enfriado por aceite'], ['Cilindrada', '250 cc'], ['Diámetro × carrera', '65.5 × 66.2 mm'], ['Relación de compresión', '9.34:1'], ['Potencia máxima', '11.5 kW @ 7500 rpm (15.42 HP)'], ['Par máximo', '16.5 N·m @ 6500 rpm'], ['Arranque', 'Eléctrico'], ['Ignición', 'CDI'], ['Llanta delantera', '110/70-17'], ['Llanta trasera', '140/70-17'], ['Freno delantero', 'Disco'], ['Freno trasero', 'Disco'], ['Suspensión delantera', 'Barras telescópicas invertidas']] },
  { id: 'adv-180', name: 'ADV 180 CC', type: 'c', soon: true, noVideo: true, price: '', stats: [['180', 'cc'], ['90', 'km/h'], ['14', 'HP']], specs: [['Motor', '180 cc, enfriado por aire'], ['Cilindrada', '180.4 cc'], ['Diámetro × carrera', '63 × 57.9 mm'], ['Relación de compresión', '9.2:1'], ['Potencia máxima', '10.4 kW @ 7500 rpm'], ['Torque máximo', '14.7 N·m @ 6000 rpm'], ['Velocidad máxima', '90 km/h'], ['Ignición', 'CDI'], ['Transmisión', 'Por faja'], ['Tanque', '10 L'], ['Arranque', 'Eléctrico y pedal'], ['Freno delantero', 'Disco'], ['Freno trasero', 'Disco con trapecio de aluminio'], ['Suspensión delantera', 'Hidráulica doble'], ['Suspensión trasera', 'Hidráulica doble'], ['Llanta delantera', '110/80-14'], ['Llanta trasera', '130/70-13'], ['Distancia entre ejes', '1,390 mm'], ['Altura del asiento', '790 mm'], ['Medidas (L × A × A)', '1,900 × 765 × 1,207 mm'], ['Peso neto', '125 kg'], ['Carga útil', '150 kg']] },
  { id: 'z-max-180', name: 'Z-MAX 180 CC', type: 'c', out: true, price: '1,750.00', stats: [['180', 'cc'], ['LED', 'farol'], ['USB', 'cargador']], specs: [['Motor', 'XINBA 180 cc, transmisión por faja Gate'], ['Carburador', 'YouAll'], ['Tablero', 'Digital'], ['Farol', 'LED'], ['Freno delantero', 'Disco con placa de aluminio y protector en ambos lados'], ['Extras', 'Alarma y cargador USB']] },
  { id: 'alfa-150', name: 'Alfa 150 CC', type: 'c', price: '1,150.00', stats: [['150', 'cc'], ['85', 'km/h'], ['8.7', 'HP']], specs: CVT150 },
  { id: 'tunder-150', name: 'Tunder 150 CC', type: 'c', price: '1,550.00', stats: [['150', 'cc'], ['85', 'km/h'], ['8.7', 'HP']], specs: CVT150 },
  { id: 'tunder-180', name: 'Tunder 180 CC', type: 'c', price: '1,750.00', stats: [['180', 'cc'], ['90', 'km/h'], ['9.1', 'HP']], specs: CVT180 },
  { id: 'raptor-150', name: 'Raptor 150 CC', type: 'c', noVideo: true, price: '1,550.00', stats: [['150', 'cc'], ['85', 'km/h'], ['8.7', 'HP']], specs: CVT150 },
  { id: 'raptor-180', name: 'Raptor 180 CC', type: 'c', price: '1,690.00', stats: [['180', 'cc'], ['90', 'km/h'], ['9.1', 'HP']], specs: CVT180 },
  { id: 'raptor-limite-180', img: 'raptor-limite-180b', name: 'Raptor Límite 180 CC', type: 'c', noVideo: true, price: '1,690.00', stats: [['180', 'cc'], ['90', 'km/h'], ['9.1', 'HP']], specs: CVT180 }
];
const TYPES = { e: 'Eléctrica', c: 'Combustión' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Nombre de la moto: el número y "CC" nunca se separan
const nm = (m) => esc(m.name).replace(/(\d) CC/g, '$1 CC');
const waUrl = (m) => 'https://wa.me/50763630201?text=' + encodeURIComponent('Hola, estoy interesado en ' + (m.waName || 'la moto Torvan ' + m.name) + (m.soon ? ', que llega próximamente' : ''));
// Productos que aún no tienen precio (llegan pronto)
const price = (m, small) => { if (m.soon) return ''; const [i, d] = m.price.split('.'); return '$' + i + '<span style="font-size: ' + small + 'em; font-weight: 700">.' + (d || '00') + '</span>'; };

// Estilos compatibles con Safari de iPhone (sin aspect-ratio ni inset)
const st = document.createElement('style');
st.textContent = '.card{display:flex!important;flex-direction:column;-webkit-appearance:none;appearance:none;color:inherit;font:inherit;-webkit-user-select:none;user-select:none}' +
  '.mbox{position:relative;display:block;width:100%;height:0;padding-top:125%;overflow:hidden;background:#111612}' +
  '.vbox{position:absolute;top:0;left:0;right:0;bottom:0;display:block}' +
  '.media{position:absolute!important;top:0;left:0;width:100%!important;height:100%!important;object-fit:cover;display:block}' +
  '.vplay{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(10,13,11,.55);color:#fff;display:none;align-items:center;justify-content:center;cursor:pointer;z-index:2}' +
  '.card .vplay{width:44px;height:44px;margin:-22px 0 0 -22px;pointer-events:none}' +
  '.vbox.blocked .vplay{display:flex}' +
  '.dbox{position:relative;margin-top:-88px;width:100%;height:177.78vw;max-height:88vh;overflow:hidden;background:#0A0D0B}' +
  '@media (min-width:480px){.dbox{height:853px}}' +
  '.back{padding:0!important;-webkit-appearance:none;appearance:none;box-sizing:border-box}.back svg{flex:none;width:16px!important;height:18px!important}' +
  '.cinfo{display:flex;flex-direction:column;gap:4px;padding:10px 12px 12px;flex:1}' +
  // Precio y "Envío gratis" siempre abajo, alineados entre tarjetas aunque el nombre ocupe dos líneas
  '.cinfo .pr{margin-top:auto}' +
  // Foto de la moto (carga rápida); el video solo se descarga si el cliente lo pide
  '.mbox.ph{background:#FFFFFF}' +
  '.pimg{position:absolute;margin:auto;object-fit:contain;display:block;filter:drop-shadow(0 10px 8px rgba(0,0,0,0.14)) drop-shadow(0 2px 2px rgba(0,0,0,0.08));-webkit-box-reflect:below -1px linear-gradient(to bottom,rgba(0,0,0,0) 0%,rgba(0,0,0,0) 72%,rgba(0,0,0,0.22) 100%)}' +
  '.mbox .pimg{top:40px;left:12px;right:12px;bottom:24px;max-width:calc(100% - 24px);max-height:calc(100% - 64px)}' +
  '.dbox.ph{height:600px;max-height:78vh;background:linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 82%,#D4D9D6 88%,#6A716C 94%,#1A1F1C 98%,#0A0D0B 100%)}' +
  // Moto grande en el detalle, completa (contain: nunca se recorta)
  '.dbox.ph .pimg{top:100px;left:10px;right:10px;bottom:96px;max-width:calc(100% - 20px);max-height:calc(100% - 196px)}' +
  '.dbox:not(.ph) .pimg{display:none}' +
  '.vbtn{display:flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.08);color:#FFFFFF;font:inherit;font-size:14px;font-weight:700;line-height:1.5;white-space:nowrap;cursor:pointer}' +
  '.vbtn svg{width:12px;height:14px;flex:none}' +
  '.vbtn small{font-size:11px;font-weight:600;color:#B7C3BB}';
document.head.appendChild(st);
const PLAY = '<svg aria-hidden="true" width="18" height="20" viewBox="0 0 384 512" fill="currentColor"><path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"></path></svg>';
const video = (m, cls) => '<span class="vbox"><video class="media ' + (cls || '') + '" data-id="' + m.id + '" poster="' + MEDIA + 'posters/' + m.id + '.webp" muted autoplay loop playsinline webkit-playsinline preload="none" disablepictureinpicture aria-label="Video de la Torvan ' + esc(m.name) + '"></video><span class="vplay" role="button" aria-label="Reproducir video">' + PLAY + '</span></span>';

// La tarjeta es un div (no un <button>): Safari de iPhone no siempre pinta videos dentro de botones
function cardHtml(m) {
  return '<div role="button" tabindex="0" class="glass tap card rv" data-id="' + m.id + '" aria-label="Ver detalles de la Torvan ' + esc(m.name) + '">' +
    '<span class="mbox ph"><img class="pimg" src="' + MEDIA + 'motos/th/' + (m.img || m.id) + '.webp" loading="lazy" decoding="async" alt="Torvan ' + esc(m.name) + '">' +
    '<span style="position: absolute; top: 10px; left: 10px; padding: 3px 8px; border-radius: 999px; background: rgba(10,13,11,0.7); border: 1px solid rgba(255,255,255,0.14); font-size: 10px; font-weight: 600; letter-spacing: 0.04em; color: #DCE3DE">' + TYPES[m.type] + '</span>' + (m.out ? '<span style="position: absolute; bottom: 10px; left: 10px; padding: 3px 8px; border-radius: 999px; background: #E5484D; font-size: 10px; font-weight: 700; letter-spacing: 0.04em; color: #FFFFFF">AGOTADO</span>' : '') + (m.soon ? '<span style="position: absolute; bottom: 10px; left: 10px; padding: 3px 8px; border-radius: 999px; background: #F5A524; font-size: 10px; font-weight: 700; letter-spacing: 0.04em; color: #1A1300">PRÓXIMAMENTE</span>' : '') + '</span>' +
    '<span class="cinfo">' +
    '<span style="display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; font-weight: 700; font-size: 15px; line-height: 1.2; overflow: hidden">' + nm(m) + '</span>' +
    '<span class="pr" style="display: flex; align-items: center; justify-content: space-between; gap: 6px"><span style="font-weight: 800; font-size: 17px; line-height: 1.2; color: #6FDC8C; white-space: nowrap">' + price(m, 0.62) + '</span>' +
    '<span aria-hidden="true" style="flex: none; width: 28px; height: 28px; border-radius: 999px; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; color: #6FDC8C">' + icon('arrow', 11, 13) + '</span></span>' +
    '<span class="free" style="align-self: flex-start; margin-top: 2px; padding: 3px 9px; border-radius: 999px; font-size: 10px; font-weight: 700; letter-spacing: 0.03em">Envío gratis</span></span></div>';
}

function detailHtml(m) {
  const stats = m.stats.map((s) => '<span style="padding: 10px 6px; border-radius: 14px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; text-align: center"><span style="font-weight: 700; font-size: 17px; line-height: 1.2">' + esc(s[0]) + '</span><span style="font-size: 11px; color: #B7C3BB">' + esc(s[1]) + '</span></span>').join('');
  const specs = m.specs.map((s) => '<div style="padding: 11px 0; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; gap: 16px"><span style="flex: none; max-width: 44%; font-size: 13px; color: #B7C3BB">' + esc(s[0]) + '</span><span style="font-size: 14px; font-weight: 500; text-align: right">' + esc(s[1]) + '</span></div>').join('');
  return '<div class="page" role="dialog" aria-modal="true" aria-label="Torvan ' + esc(m.name) + '"><div style="max-width: 480px; margin: 0 auto; min-height: 100%; display: flex; flex-direction: column">' +
    '<div style="position: -webkit-sticky; position: sticky; top: 0; z-index: 3; padding: calc(22px + env(safe-area-inset-top)) 16px 10px; background: linear-gradient(180deg, rgba(10,13,11,0.85) 0%, rgba(10,13,11,0) 100%)">' +
    '<div class="glass bar"><a class="tap back" href="#" role="button" data-close="1" aria-label="Volver al catálogo"><span>' + icon('arrow', 16, 18) + '</span></a>' +
    '<span style="font-weight: 700; font-size: 16px; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Torvan ' + esc(m.name) + '</span>' +
    '<span style="margin-left: auto; flex: none">' + icon('logo', 69, 30, 'role="img" aria-label="SD EXPRESS"') + '</span></div></div>' +
    '<div class="dbox ph" data-m="' + m.id + '"><img class="pimg big-media fl" src="' + MEDIA + 'motos/' + (m.img || m.id) + '.webp" decoding="async" alt="Torvan ' + esc(m.name) + '">' +
    '</div>' +
    '<div style="position: relative; z-index: 1; margin-top: -96px; padding: 24px 20px calc(120px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 18px; flex: 1; background: linear-gradient(180deg, rgba(10,13,11,0) 0px, rgba(10,13,11,0.7) 40px, #0A0D0B 84px, #0A0D0B 100%)">' +
    '<div style="display: flex; flex-direction: column; gap: 6px"><span style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">' +
    '<span style="padding: 7px 14px; border-radius: 999px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); font-size: 14px; font-weight: 600; color: #DCE3DE">' + TYPES[m.type] + '</span>' +
    (m.out ? '<span style="padding: 7px 14px; border-radius: 999px; background: #E5484D; font-size: 14px; font-weight: 700; color: #FFFFFF">Agotado</span>' : '') +
    (m.soon ? '<span style="padding: 7px 14px; border-radius: 999px; background: #F5A524; font-size: 14px; font-weight: 700; color: #1A1300">Próximamente</span>' : '') +
    '<span class="free" style="padding: 7px 14px; border-radius: 999px; font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px">' + icon('truck', 18, 14) + 'Envío gratis</span>' +
    (m.noVideo ? '' : '<button type="button" class="vbtn tap" data-video="1" aria-label="Ver el video de la Torvan ' + esc(m.name) + '">' + PLAY + '<span>Ver video</span></button>') + '</span>' +
    '<h2 style="margin: 0; font-weight: 800; font-size: 36px; line-height: 1.05; letter-spacing: -0.02em">Torvan ' + nm(m) + '</h2>' +
    (m.soon ? '' : '<span style="font-weight: 800; font-size: 30px; line-height: 1.2; color: #6FDC8C">' + price(m, 0.55) + ' <span style="font-size: 13px; font-weight: 600; color: #B7C3BB">USD</span></span>') + '</div>' +
    '<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">' + stats + '</div>' +
    '<div class="glass" style="padding: 4px 16px; border-radius: 18px; display: flex; flex-direction: column"><h3 style="margin: 10px 0 4px; font-weight: 700; font-size: 16px">Ficha técnica</h3>' + specs + '</div>' +
    '</div></div></div>' +
    '<div style="position: fixed; right: 20px; bottom: calc(40px + env(safe-area-inset-bottom)); z-index: 21">' +
    '<span class="wa-tip" aria-hidden="true" style="position: absolute; right: 74px; top: 50%; padding: 9px 14px; border-radius: 12px; background: #FFFFFF; color: #003A26; font-size: 13px; font-weight: 700; white-space: nowrap; box-shadow: 0 10px 26px rgba(0,0,0,0.45); pointer-events: none">Comprar por WhatsApp<span style="position: absolute; right: -5px; top: 50%; width: 10px; height: 10px; background: #FFFFFF; transform: translateY(-50%) rotate(45deg); border-radius: 2px"></span></span>' +
    '<a class="tap cta float-cta" href="' + waUrl(m) + '" target="_blank" rel="noopener" aria-label="Comprar la Torvan ' + esc(m.name) + ' por WhatsApp" style="width: 62px; height: 62px; border-radius: 999px; background: #6FDC8C; color: #003A26; display: flex; align-items: center; justify-content: center; box-shadow: 0 14px 34px rgba(0,0,0,0.55), 0 4px 12px rgba(0,0,0,0.35)">' + icon('wa', 29, 33) + '</a></div>';
}

// ---- Videos (guardados en Supabase Storage) ----
const MEDIA = 'media/';
// src directo en el <video> (más fiable en iPhone que <source> añadidos después) y respaldo si falla
const load = (v) => {
  if (v.dataset.loaded) return;
  v.dataset.loaded = '1';
  const id = v.dataset.id;
  v.addEventListener('error', function alt() {
    v.removeEventListener('error', alt);
    v.src = 'media/videos/' + id + '.mp4'; v.load(); tryPlay(v);
  });
  v.preload = 'metadata';
  v.src = MEDIA + 'videos/' + id + '.mp4';
  v.load();
};
const inView = (v, extra) => { const r = v.getBoundingClientRect(); const m = extra || 0; return r.width > 0 && r.top < innerHeight + m && r.bottom > -m; };
function tryPlay(v) {
  load(v);
  v.preload = 'auto';
  v.muted = true;
  const box = v.parentNode;
  let p;
  try { p = v.play(); } catch (e) { box.classList.add('blocked'); return; }
  if (p && p.then) p.then(() => box.classList.remove('blocked')).catch(() => { if (v.paused) box.classList.add('blocked'); });
}
const play = tryPlay;
const hasIO = 'IntersectionObserver' in window;
const near = hasIO ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { load(en.target); near.unobserve(en.target); } }), { rootMargin: '400px 0px' }) : null;
const vis = hasIO ? new IntersectionObserver((es) => es.forEach((en) => {
  if (en.isIntersecting) tryPlay(en.target); else en.target.pause();
}), { threshold: 0.2 }) : null;
const prepVideos = (root, eager) => root.querySelectorAll('video').forEach((v) => {
  v.muted = true; v.defaultMuted = true; v.playsInline = true;
  v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
  v.addEventListener('playing', () => v.parentNode.classList.remove('blocked'));
  if (eager || !hasIO) tryPlay(v);
  if (hasIO) { near.observe(v); vis.observe(v); }
});
// Respaldo sin IntersectionObserver: revisa la pantalla al desplazarse
function sweep() {
  if (document.getElementById('detail').innerHTML) return;
  document.querySelectorAll('#grid video').forEach((v) => {
    if (inView(v, 400)) load(v);
    if (inView(v)) { if (v.paused && !v.parentNode.classList.contains('blocked')) tryPlay(v); }
    else if (!v.paused) v.pause();
  });
}
let sweepT = 0;
window.addEventListener('scroll', () => { clearTimeout(sweepT); sweepT = setTimeout(sweep, 150); }, { passive: true });
window.addEventListener('load', sweep);
setTimeout(sweep, 800); setTimeout(sweep, 2500);
// Si el navegador (p. ej. el de WhatsApp) bloquea la reproducción automática, el primer toque la desbloquea
function unlock() {
  const scope = document.getElementById('detail').innerHTML ? '#detail video' : '#grid video';
  document.querySelectorAll(scope).forEach((v) => { if (v.paused && inView(v)) tryPlay(v); });
}
document.addEventListener('touchend', unlock, { passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) sweep(); });
window.addEventListener('pageshow', sweep);

let filter = 'all';
function renderFilters() {
  const defs = [['all', 'Todas'], ['e', 'Eléctricas'], ['c', 'Combustión']];
  document.getElementById('filters').innerHTML = defs.map(([id, label]) =>
    '<button type="button" role="tab" class="tap pill" data-f="' + id + '" aria-selected="' + (filter === id) + '">' + label + '</button>').join('');
}
function renderGrid() {
  const grid = document.getElementById('grid');
  grid.innerHTML = MOTOS.filter((m) => filter === 'all' || m.type === filter).map(cardHtml).join('');
  if (window.observeReveal) observeReveal(grid);
  setTimeout(sweep, 300);
}
let pushed = false;
function openDetail(id, fromPop) {
  const m = MOTOS.find((x) => x.id === id); if (!m) return;
  const d = document.getElementById('detail');
  document.querySelectorAll('#grid video').forEach((v) => v.pause());
  d.innerHTML = detailHtml(m);
  document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
  if (!fromPop && location.hash !== '#' + id) { history.pushState({ id: id }, '', '#' + id); pushed = true; }
}
function closeDetail(fromPop) {
  document.getElementById('detail').innerHTML = '';
  document.documentElement.style.overflow = ''; document.body.style.overflow = '';
  document.querySelectorAll('#grid video').forEach((v) => { if (inView(v)) tryPlay(v); });
  if (!fromPop) { if (pushed) { pushed = false; history.back(); } else if (location.hash) history.replaceState(null, '', location.pathname); }
}
document.addEventListener('click', (e) => {
  const vp = e.target.closest('#detail .vplay'); if (vp) { tryPlay(vp.parentNode.querySelector('video')); return; }
  const vb = e.target.closest('#detail [data-video]');
  if (vb) {
    const box = document.querySelector('#detail .dbox'), m = MOTOS.find((x) => x.id === box.dataset.m);
    if (box.classList.contains('ph')) {
      box.classList.remove('ph');
      box.insertAdjacentHTML('afterbegin', video(m, 'big-media') + '<span class="vshade" style="position: absolute; left: -1px; right: -1px; bottom: -2px; height: 40%; background: linear-gradient(180deg, rgba(10,13,11,0) 0%, rgba(10,13,11,0.6) 45%, #0A0D0B 85%, #0A0D0B 100%); pointer-events: none"></span>');
      prepVideos(box, true);
      vb.lastChild.textContent = 'Ver foto';
    } else {
      box.querySelectorAll('.vbox,.vshade').forEach((x) => { const v = x.querySelector && x.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } x.remove(); });
      box.classList.add('ph');
      vb.lastChild.textContent = 'Ver video';
    }
    return;
  }
  const f = e.target.closest('[data-f]'); if (f) { filter = f.dataset.f; renderFilters(); renderGrid(); return; }
  const c = e.target.closest('.card[data-id]'); if (c) { openDetail(c.dataset.id); return; }
  if (e.target.closest('[data-close]')) { e.preventDefault(); closeDetail(false); }
});
window.addEventListener('popstate', () => {
  const id = location.hash.slice(1);
  if (id && MOTOS.some((m) => m.id === id)) openDetail(id, true); else { pushed = false; closeDetail(true); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.getElementById('detail').innerHTML) { closeDetail(false); return; }
  const c = e.target.closest && e.target.closest('.card[data-id]');
  if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDetail(c.dataset.id); }
});
renderFilters(); renderGrid();
if (location.hash.length > 1) openDetail(location.hash.slice(1), true);
