/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
let state = {
  photo: null,
  colors: {
    sidebar: '#636363',
    banner:  '#8a8a8a',
    accent:  '#555555',
    photo:   '#4ab9b9'
  },
  edu: [
    { date: 'August 2023 – present',   title: "Pursuing a Bachelor's of English for Communication", sub: 'Third-Year Student, Western University, Takhmao Branch' },
    { date: 'October 2022 – present',  title: "Pursuing a Bachelor's of Law",                       sub: 'Fourth-Year Student, Royal University of Law and Economics' },
    { date: 'August 2022',             title: 'Graduated Highschool',                                sub: 'Hunsen Serey Pheap Highschool, Takhmao Town, Kandal Province' }
  ],
  skills: ['Communication', 'Do research', 'Critical thinking', 'Good teamwork'],
  langs:  ['Khmer (Mother Tongue)', 'English (Medium)'],
  refs: [
    { name: 'Mr. Kit Reahul',               detail: 'Teacher, Western University, Takhmao Branch', tel: '093 861 660' },
    { name: 'Mrs. Maria Teresa A. Enriquez', detail: 'Teacher, Western University, Takhmao Branch', tel: '012 775 234' }
  ]
};

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
function v(id) { return document.getElementById(id).value; }

/* darken a hex color by amt (0–1) for the banner */
function darken(hex, amt) {
  let r = parseInt(hex.slice(1,3),16);
  let g = parseInt(hex.slice(3,5),16);
  let b = parseInt(hex.slice(5,7),16);
  r = Math.max(0, Math.round(r * (1 - amt)));
  g = Math.max(0, Math.round(g * (1 - amt)));
  b = Math.max(0, Math.round(b * (1 - amt)));
  return '#' + [r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
}

/* ─────────────────────────────────────────
   COLOR CONTROLS
───────────────────────────────────────── */
function applyColors() {
  state.colors.sidebar = document.getElementById('c-sidebar').value;
  state.colors.banner  = document.getElementById('c-banner').value;
  state.colors.accent  = document.getElementById('c-accent').value;
  state.colors.photo   = document.getElementById('c-photo').value;
  // update sidebar photo circle bg
  const pw = document.getElementById('photo-wrap');
  if (pw && !state.photo) pw.style.background = state.colors.photo;
  render();
}

function setTheme(sidebar, banner, accent, photo) {
  state.colors = { sidebar, banner, accent, photo };
  document.getElementById('c-sidebar').value = sidebar;
  document.getElementById('c-banner').value  = banner;
  document.getElementById('c-accent').value  = accent;
  document.getElementById('c-photo').value   = photo;
  const pw = document.getElementById('photo-wrap');
  if (pw && !state.photo) pw.style.background = photo;
  render();
}

/* ─────────────────────────────────────────
   PHOTO UPLOAD
───────────────────────────────────────── */
function loadPhoto(input) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.photo = e.target.result;
    document.getElementById('photo-wrap').innerHTML = `<img src="${state.photo}" alt="Profile photo">`;
    render();
  };
  reader.readAsDataURL(input.files[0]);
}

/* ─────────────────────────────────────────
   SIDEBAR LISTS
───────────────────────────────────────── */
function renderSideLists() {
  // Education
  document.getElementById('edu-list').innerHTML = state.edu.map((e, i) => `
    <div class="entry-block">
      <button class="remove-btn" onclick="state.edu.splice(${i},1);renderSideLists();render()">✕ remove</button>
      <div class="field-group"><label>Date / Period</label>
        <input value="${e.date}" oninput="state.edu[${i}].date=this.value;render()"></div>
      <div class="field-group"><label>Degree / Title</label>
        <input value="${e.title}" oninput="state.edu[${i}].title=this.value;render()"></div>
      <div class="field-group"><label>Institution</label>
        <input value="${e.sub}" oninput="state.edu[${i}].sub=this.value;render()"></div>
    </div>`).join('');

  // Skills
  document.getElementById('skills-list').innerHTML = state.skills.map((s, i) => `
    <div class="skill-row">
      <input value="${s}" oninput="state.skills[${i}]=this.value;render()">
      <button onclick="state.skills.splice(${i},1);renderSideLists();render()">✕</button>
    </div>`).join('');

  // Languages
  document.getElementById('lang-list').innerHTML = state.langs.map((l, i) => `
    <div class="skill-row">
      <input value="${l}" oninput="state.langs[${i}]=this.value;render()">
      <button onclick="state.langs.splice(${i},1);renderSideLists();render()">✕</button>
    </div>`).join('');

  // References
  document.getElementById('ref-list').innerHTML = state.refs.map((r, i) => `
    <div class="entry-block">
      <button class="remove-btn" onclick="state.refs.splice(${i},1);renderSideLists();render()">✕ remove</button>
      <div class="field-group"><label>Name</label>
        <input value="${r.name}" oninput="state.refs[${i}].name=this.value;render()"></div>
      <div class="field-group"><label>Role / Institution</label>
        <input value="${r.detail}" oninput="state.refs[${i}].detail=this.value;render()"></div>
      <div class="field-group"><label>Tel</label>
        <input value="${r.tel}" oninput="state.refs[${i}].tel=this.value;render()"></div>
    </div>`).join('');
}

function addEdu()   { state.edu.push({date:'',title:'',sub:''}); renderSideLists(); render(); }
function addSkill() { state.skills.push(''); renderSideLists(); render(); }
function addLang()  { state.langs.push('');  renderSideLists(); render(); }
function addRef()   { state.refs.push({name:'',detail:'',tel:''}); renderSideLists(); render(); }

/* ─────────────────────────────────────────
   BUILD CV HTML (used for preview + export)
───────────────────────────────────────── */
function cvHTML(colors) {
  const c = colors || state.colors;
  const name = v('f-name') || 'YOUR NAME';

  const photoBlock = state.photo
    ? `<img src="${state.photo}" style="width:90px;height:90px;border-radius:50%;display:block;margin:0 auto 14px;border:2px solid rgba(255,255,255,.4);object-fit:cover" alt="Profile">`
    : `<div style="width:90px;height:90px;border-radius:50%;background:${c.photo};margin:0 auto 14px;border:2px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;font-size:10px;color:rgba(255,255,255,.85);text-align:center;line-height:1.4;">Photo</div>`;

  return `
  <div class="cv-wrap">
    <div class="cv-left" style="background:${c.sidebar};">
      ${photoBlock}

      <div class="cv-section">
        <div class="cv-sec-label">Education</div>
        ${state.edu.map(e => `
          <div class="cv-edu-item">
            <div class="cv-edu-date" style="background:rgba(255,255,255,.18);">${e.date}</div>
            <div class="cv-edu-title">${e.title}</div>
            <div class="cv-edu-sub">${e.sub}</div>
          </div>`).join('')}
      </div>

      <div class="cv-section">
        <div class="cv-sec-label">Skills</div>
        ${state.skills.map(s => `<div class="cv-skill">${s}</div>`).join('')}
      </div>

      <div class="cv-section">
        <div class="cv-sec-label">Languages</div>
        ${state.langs.map(l => `<div class="cv-lang">${l}</div>`).join('')}
      </div>
    </div>

    <div class="cv-right">
      <div class="cv-name" style="background:${c.banner};">${name}</div>

      <div class="cv-section">
        <div class="cv-sec-label" style="color:${c.accent};border-bottom-color:${c.accent};">Contact</div>
        <div class="cv-contact-row"><span class="cv-icon">📞</span><span>${v('f-phone')}</span></div>
        <div class="cv-contact-row"><span class="cv-icon">✉️</span><span>${v('f-email')}</span></div>
        <div class="cv-contact-row"><span class="cv-icon">📍</span><span>${v('f-address')}</span></div>
        <div class="cv-contact-row"><span class="cv-icon">🌐</span><span>${v('f-nationality')}</span></div>
      </div>

      <div class="cv-section">
        <div class="cv-sec-label" style="color:${c.accent};border-bottom-color:${c.accent};">Personal Data</div>
        <div class="cv-personal-item">Name : ${name}</div>
        <div class="cv-personal-item">Sex : ${v('f-sex')}</div>
        <div class="cv-personal-item">Marital Status : ${v('f-marital')}</div>
        <div class="cv-personal-item">Date of birth : ${v('f-dob')}</div>
        <div class="cv-personal-item">Nationality : ${v('f-nationality')}</div>
        <div class="cv-personal-item">Current Address : ${v('f-curaddr')}</div>
      </div>

      <div class="cv-section">
        <div class="cv-sec-label" style="color:${c.accent};border-bottom-color:${c.accent};">References</div>
        ${state.refs.map(r => `
          <div class="cv-ref-item">
            <strong>${r.name}</strong> : ${r.detail}<br>
            Tel: ${r.tel}
          </div>`).join('')}
      </div>
    </div>
  </div>`;
}

/* ─────────────────────────────────────────
   LIVE RENDER
───────────────────────────────────────── */
function render() {
  document.getElementById('cv-preview').innerHTML = cvHTML();
}

/* ─────────────────────────────────────────
   EXPORT — PDF (print dialog)
───────────────────────────────────────── */
function exportPDF() {
  const c = state.colors;
  const printWin = window.open('', '_blank');
  printWin.document.write(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${v('f-name')} - CV</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#222;background:#fff}
  .cv-wrap{display:grid;grid-template-columns:230px 1fr;min-height:100vh}
  .cv-left{color:#fff;padding:18px;font-size:12px}
  .cv-right{padding:0}
  .cv-name{font-size:34px;font-weight:700;letter-spacing:.03em;color:#fff;padding:22px 22px 16px;line-height:1.1;word-break:break-word}
  .cv-section{padding:16px 22px;border-bottom:1px solid #eee}
  .cv-section:last-child{border-bottom:none}
  .cv-sec-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;border-bottom:2px solid;padding-bottom:4px;margin-bottom:10px}
  .cv-left .cv-sec-label{color:#fff;border-bottom-color:#fff}
  .cv-left .cv-section{padding:14px 0;border-bottom:1px solid rgba(255,255,255,.2)}
  .cv-left .cv-section:last-child{border-bottom:none}
  .cv-edu-item{margin-bottom:12px}
  .cv-edu-date{font-size:9px;background:rgba(255,255,255,.18);display:inline-block;padding:2px 7px;border-radius:3px;margin-bottom:3px}
  .cv-edu-title{font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px;line-height:1.3}
  .cv-edu-sub{font-size:10px;opacity:.88;line-height:1.3}
  .cv-skill,.cv-lang{font-size:11px;margin-bottom:5px}
  .cv-skill::before,.cv-lang::before{content:"• ";opacity:.7}
  .cv-contact-row{display:flex;align-items:flex-start;gap:8px;margin-bottom:9px;font-size:12px;line-height:1.4}
  .cv-icon{width:20px;flex-shrink:0;font-size:14px}
  .cv-personal-item{font-size:12px;margin-bottom:5px}
  .cv-personal-item::before{content:"• ";color:#666}
  .cv-ref-item{margin-bottom:12px;font-size:12px;line-height:1.5}
  @media print{
    @page{margin:0;size:A4}
    body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  }
</style>
</head><body>
${cvHTML(c)}
<script>window.onload=function(){window.print();}<\/script>
</body></html>`);
  printWin.document.close();
}

/* ─────────────────────────────────────────
   EXPORT — WORD (.doc)
───────────────────────────────────────── */
function exportWord() {
  const name = v('f-name') || 'CV';
  const c = state.colors;

  const photoTag = state.photo
    ? `<img src="${state.photo}" width="80" height="80" style="border-radius:50%;display:block;margin:0 auto 12px;border:2px solid rgba(255,255,255,.4)">`
    : `<div style="width:80px;height:80px;border-radius:50%;background:${c.photo};margin:0 auto 12px;border:2px solid rgba(255,255,255,.4)"></div>`;

  const wordHTML = `<html xmlns:o="urn:schemas-microsoft-com:office:office"
  xmlns:w="urn:schemas-microsoft-com:office:word"
  xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${name} - CV</title>
<style>
  body{font-family:Arial,sans-serif;font-size:12pt;color:#222;margin:0;padding:0}
  table{width:100%;border-collapse:collapse}
  td{vertical-align:top}
  .left-col{width:200pt;color:#fff;padding:12pt;background-color:${c.sidebar}}
  .right-col{background-color:#fff}
  .cv-name{font-size:26pt;font-weight:bold;color:#fff;padding:14pt 16pt;line-height:1.2;background-color:${c.banner}}
  .sec-label-dark{font-size:8pt;font-weight:bold;text-transform:uppercase;border-bottom:1.5pt solid ${c.accent};padding-bottom:3pt;margin-bottom:8pt;color:${c.accent}}
  .sec-label-light{font-size:8pt;font-weight:bold;text-transform:uppercase;border-bottom:1.5pt solid #fff;padding-bottom:3pt;margin-bottom:8pt;color:#fff}
  .section-r{padding:12pt 16pt;border-bottom:1pt solid #eee}
  .section-l{padding:10pt 0;border-bottom:1pt solid rgba(255,255,255,0.3)}
  p{margin:0 0 4pt}
</style>
</head>
<body>
<table>
<tr>
  <td class="left-col">
    <div style="text-align:center">${photoTag}</div>
    <div class="section-l">
      <div class="sec-label-light">Education</div>
      ${state.edu.map(e => `
        <p style="font-size:8pt;background-color:rgba(255,255,255,0.15);padding:1pt 4pt;display:inline-block">${e.date}</p>
        <p style="font-size:9pt;font-weight:bold;text-transform:uppercase;margin-top:2pt">${e.title}</p>
        <p style="font-size:9pt;margin-bottom:8pt">${e.sub}</p>`).join('')}
    </div>
    <div class="section-l">
      <div class="sec-label-light">Skills</div>
      ${state.skills.map(s => `<p style="font-size:10pt">&#8226; ${s}</p>`).join('')}
    </div>
    <div class="section-l">
      <div class="sec-label-light">Languages</div>
      ${state.langs.map(l => `<p style="font-size:10pt">&#8226; ${l}</p>`).join('')}
    </div>
  </td>
  <td class="right-col">
    <div class="cv-name">${name}</div>
    <div class="section-r">
      <div class="sec-label-dark">Contact</div>
      <p style="font-size:11pt">&#128222; ${v('f-phone')}</p>
      <p style="font-size:11pt">&#9993; ${v('f-email')}</p>
      <p style="font-size:11pt">&#128205; ${v('f-address')}</p>
      <p style="font-size:11pt">&#127760; ${v('f-nationality')}</p>
    </div>
    <div class="section-r">
      <div class="sec-label-dark">Personal Data</div>
      <p style="font-size:11pt">&#8226; Name : ${name}</p>
      <p style="font-size:11pt">&#8226; Sex : ${v('f-sex')}</p>
      <p style="font-size:11pt">&#8226; Marital Status : ${v('f-marital')}</p>
      <p style="font-size:11pt">&#8226; Date of birth : ${v('f-dob')}</p>
      <p style="font-size:11pt">&#8226; Nationality : ${v('f-nationality')}</p>
      <p style="font-size:11pt">&#8226; Current Address : ${v('f-curaddr')}</p>
    </div>
    <div class="section-r">
      <div class="sec-label-dark">References</div>
      ${state.refs.map(r => `
        <p style="font-size:11pt"><b>${r.name}</b> : ${r.detail}</p>
        <p style="font-size:11pt;margin-bottom:10pt">Tel: ${r.tel}</p>`).join('')}
    </div>
  </td>
</tr>
</table>
</body>
</html>`;

  const blob = new Blob([wordHTML], { type: 'application/msword' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = name.replace(/\s+/g, '_') + '_CV.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
renderSideLists();
render();
