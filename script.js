/* ══════════════════════════════════════════════════
   EduHub India — script.js  |  Complete Edition
══════════════════════════════════════════════════ */
'use strict';

/* ─────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────── */
(function () {
  const ring = document.createElement('div');
  const dot  = document.createElement('div');
  ring.id = 'cursorRing'; dot.id = 'cursorDot';
  document.body.append(ring, dot);
  const s = document.createElement('style');
  s.textContent = `
    * { cursor: none !important; }
    #cursorRing {
      position:fixed;pointer-events:none;z-index:99999;
      width:34px;height:34px;border:1.5px solid rgba(0,229,184,0.65);
      border-radius:50%;transform:translate(-50%,-50%);
      transition:width .2s,height .2s,border-color .2s,background .2s;
      mix-blend-mode:difference;
    }
    #cursorDot {
      position:fixed;pointer-events:none;z-index:99999;
      width:5px;height:5px;background:#00e5b8;
      border-radius:50%;transform:translate(-50%,-50%);
    }
    #cursorRing.h{width:52px;height:52px;border-color:rgba(0,229,184,.35);background:rgba(0,229,184,.05);}
    #cursorRing.c{width:22px;height:22px;background:rgba(255,255,255,.08);}
  `;
  document.head.append(s);
  let mx=-100,my=-100,cx=-100,cy=-100;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
  document.addEventListener('mousedown',()=>ring.classList.add('c'));
  document.addEventListener('mouseup',()=>ring.classList.remove('c'));
  function reHover(){
    document.querySelectorAll('button,a,[onclick],.cat-card,.sub-card,.vid-card,.paper-card,.note-card,.link-card,.q-opt,.rtab,.sb-nav-item,.goal-tag,.ach').forEach(el=>{
      el.addEventListener('mouseenter',()=>ring.classList.add('h'),{passive:true});
      el.addEventListener('mouseleave',()=>ring.classList.remove('h'),{passive:true});
    });
  }
  function loop(){
    cx+=(mx-cx)*.13;cy+=(my-cy)*.13;
    ring.style.left=mx+'px';ring.style.top=my+'px';
    dot.style.left=cx+'px';dot.style.top=cy+'px';
    requestAnimationFrame(loop);
  }
  loop();
  setInterval(reHover,600);
})();

/* ─────────────────────────────────────────
   LOGIN CANVAS GRID
───────────────────────────────────────── */
(function(){
  const canvas = document.getElementById('loginCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize(){ canvas.width=window.innerWidth; canvas.height=window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  let t=0;
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle='rgba(0,229,184,0.07)';
    ctx.lineWidth=1;
    const gx=60,gy=60;
    for(let x=0;x<canvas.width;x+=gx){
      ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();
    }
    for(let y=0;y<canvas.height;y+=gy){
      ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();
    }
    // floating dots
    for(let i=0;i<8;i++){
      const x=(canvas.width*0.1)+(canvas.width*0.8)*(Math.sin(t*0.3+i*1.3)*0.5+0.5);
      const y=(canvas.height*0.1)+(canvas.height*0.8)*(Math.cos(t*0.2+i*0.9)*0.5+0.5);
      const r=Math.abs(Math.sin(t*0.4+i))*3+1;
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle='rgba(0,229,184,0.4)';ctx.fill();
    }
    t+=0.015;
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ─────────────────────────────────────────
   CLICK RIPPLE
───────────────────────────────────────── */
const rs = document.createElement('style');
rs.textContent=`@keyframes rOut{to{transform:translate(-50%,-50%) scale(20);opacity:0;}}`;
document.head.append(rs);
document.addEventListener('click',e=>{
  const r=document.createElement('div');
  Object.assign(r.style,{
    position:'fixed',left:e.clientX+'px',top:e.clientY+'px',
    width:'8px',height:'8px',
    background:'radial-gradient(circle,rgba(0,229,184,0.5),transparent)',
    borderRadius:'50%',transform:'translate(-50%,-50%) scale(0)',
    pointerEvents:'none',zIndex:'99998',
    animation:'rOut 0.5s ease-out forwards'
  });
  document.body.append(r);
  setTimeout(()=>r.remove(),550);
});

/* ─────────────────────────────────────────
   TOAST
───────────────────────────────────────── */
const toastWrap = document.createElement('div');
toastWrap.id='toastWrap'; document.body.append(toastWrap);
function showToast(msg,type='info',dur=2800){
  const icons={success:'✅',error:'❌',info:'ℹ️',warn:'⚠️'};
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  toastWrap.append(t);
  setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),260);},dur);
}

/* ─────────────────────────────────────────
   DATA — CATEGORIES & SUBJECTS
───────────────────────────────────────── */
const CATS = [
  {
    id:'class-10', label:'Class 10 (SSLC)', emoji:'📘', badge:'10th',
    desc:'Complete 10th board exam preparation with past papers, notes & videos.',
    acc:'#00e5b8',
    subjects:[
      {name:'Mathematics',emoji:'📐',count:52,desc:'Algebra, Geometry, Trigonometry & Statistics'},
      {name:'Science — Physics',emoji:'⚡',count:40,desc:'Motion, Light, Electricity & more'},
      {name:'Science — Chemistry',emoji:'🧪',count:38,desc:'Chemical reactions, Acids, Metals'},
      {name:'Science — Biology',emoji:'🧬',count:36,desc:'Life processes, Genetics, Ecosystem'},
      {name:'Social Science — History',emoji:'🏛️',count:28,desc:'Nationalism, World Wars & more'},
      {name:'Social Science — Geography',emoji:'🗺️',count:26,desc:'Resources, Climate, Agriculture'},
      {name:'Social Science — Civics',emoji:'⚖️',count:22,desc:'Democracy, Power sharing'},
      {name:'Social Science — Economics',emoji:'📊',count:20,desc:'Development, Money, Banking'},
      {name:'English',emoji:'📖',count:30,desc:'Grammar, Literature & Writing'},
      {name:'Tamil',emoji:'📝',count:28,desc:'Prose, Poetry & Grammar'},
    ]
  },
  {
    id:'class-12', label:'Class 12 (+2 / HSC)', emoji:'📙', badge:'+2',
    desc:'HSC board preparation — Science, Commerce & Arts streams.',
    acc:'#f59e0b',
    subjects:[
      {name:'Physics',emoji:'⚛️',count:60,desc:'Electrostatics, Optics, Modern Physics'},
      {name:'Chemistry',emoji:'🧪',count:55,desc:'Organic, Inorganic & Physical Chemistry'},
      {name:'Biology',emoji:'🧬',count:52,desc:'Genetics, Evolution, Physiology'},
      {name:'Mathematics',emoji:'∑',count:65,desc:'Calculus, Vectors, Probability'},
      {name:'Computer Science',emoji:'💻',count:44,desc:'Python, Data Structures, Networks'},
      {name:'Economics',emoji:'📊',count:40,desc:'Micro, Macro & Indian Economy'},
      {name:'Accountancy',emoji:'🧾',count:38,desc:'Journal, Ledger, Financial Statements'},
      {name:'Business Studies',emoji:'💼',count:35,desc:'Management, Finance & Marketing'},
      {name:'English',emoji:'📖',count:32,desc:'Prose, Poetry, Grammar & Writing'},
      {name:'Tamil',emoji:'📝',count:30,desc:'Classic & Modern Tamil Literature'},
    ]
  },
  {
    id:'upsc', label:'UPSC Civil Services', emoji:'🏛️', badge:'IAS/IPS',
    desc:'Complete IAS/IPS preparation — Prelims, Mains & Interview.',
    acc:'#a855f7',
    subjects:[
      {name:'Indian Polity & Governance',emoji:'🏛️',count:80,desc:'Constitution, Parliament, Judiciary'},
      {name:'Indian History',emoji:'📜',count:75,desc:'Ancient, Medieval & Modern India'},
      {name:'Geography (India & World)',emoji:'🌍',count:72,desc:'Physical, Human & Economic Geography'},
      {name:'Indian Economy',emoji:'💰',count:68,desc:'Planning, Budget, Trade & Policy'},
      {name:'Environment & Ecology',emoji:'🌿',count:60,desc:'Biodiversity, Climate, Sustainability'},
      {name:'Science & Technology',emoji:'🔬',count:65,desc:'Space, Defence, Bio-tech, AI'},
      {name:'Current Affairs',emoji:'📰',count:90,desc:'Monthly & yearly current affairs'},
      {name:'General Studies Paper-II (CSAT)',emoji:'🧮',count:55,desc:'Aptitude, Reasoning & Comprehension'},
      {name:'Ethics, Integrity & Aptitude',emoji:'⚖️',count:45,desc:'GS Paper IV — Ethics & Case Studies'},
      {name:'Essay Writing',emoji:'✍️',count:35,desc:'Essay techniques & model essays'},
    ]
  },
  {
    id:'tnpsc', label:'TNPSC Group Exams', emoji:'🏆', badge:'TNPSC',
    desc:'TNPSC Group 1, 2, 2A, 4 & VAO complete preparation.',
    acc:'#3b82f6',
    subjects:[
      {name:'Tamil Nadu History & Culture',emoji:'🎭',count:70,desc:'Sangam Age, Kingdoms, Freedom Movement'},
      {name:'Indian Polity (Tamil)',emoji:'🏛️',count:65,desc:'Constitution & Political Science'},
      {name:'Tamil Nadu Geography',emoji:'🗺️',count:55,desc:'Districts, Rivers, National Parks'},
      {name:'Tamil Nadu Economy',emoji:'💰',count:50,desc:'Agriculture, Industries, Budget'},
      {name:'General Tamil (Literature)',emoji:'📝',count:80,desc:'Thirukkural, Literature, Grammar'},
      {name:'General English',emoji:'📖',count:45,desc:'Grammar, Comprehension, Vocabulary'},
      {name:'General Science',emoji:'🔬',count:60,desc:'Physics, Chemistry, Biology basics'},
      {name:'Current Affairs — Tamil Nadu',emoji:'📰',count:75,desc:'State-level current events'},
      {name:'Aptitude & Reasoning',emoji:'🧮',count:55,desc:'Maths, Reasoning, DI'},
      {name:'TNPSC VAO Special',emoji:'📋',count:40,desc:'Revenue, Village administration'},
    ]
  },
  {
    id:'neet', label:'NEET Medical Entrance', emoji:'🏥', badge:'NEET UG',
    desc:'NEET UG complete preparation for MBBS/BDS admissions.',
    acc:'#22c55e',
    subjects:[
      {name:'Biology — Botany',emoji:'🌱',count:90,desc:'Plant Kingdom, Reproduction, Genetics'},
      {name:'Biology — Zoology',emoji:'🐾',count:88,desc:'Animal Kingdom, Human Physiology'},
      {name:'Chemistry — Physical',emoji:'⚗️',count:75,desc:'Atomic Structure, Thermodynamics, Equilibrium'},
      {name:'Chemistry — Organic',emoji:'🧪',count:80,desc:'Hydrocarbons, Biomolecules, Polymers'},
      {name:'Chemistry — Inorganic',emoji:'🔩',count:65,desc:'Periodic Table, p-block, d-block elements'},
      {name:'Physics — Mechanics',emoji:'⚙️',count:70,desc:'Laws of Motion, Work, Energy'},
      {name:'Physics — Electrodynamics',emoji:'⚡',count:68,desc:'Current, Magnetism, EMI'},
      {name:'Physics — Modern Physics',emoji:'⚛️',count:55,desc:'Dual Nature, Atoms, Nuclei'},
      {name:'NEET Biology MCQ Bank',emoji:'🧬',count:200,desc:'10,000+ NEET MCQs with solutions'},
      {name:'NEET Previous Years (2015–2024)',emoji:'📄',count:10,desc:'Full papers with detailed solutions'},
    ]
  },
  {
    id:'jee', label:'JEE Main & Advanced', emoji:'⚙️', badge:'JEE',
    desc:'IIT JEE preparation — Main & Advanced with topic-wise resources.',
    acc:'#ef4444',
    subjects:[
      {name:'Mathematics — Calculus',emoji:'∫',count:85,desc:'Limits, Derivatives, Integration'},
      {name:'Mathematics — Algebra',emoji:'📐',count:80,desc:'Matrices, Complex Numbers, Sequences'},
      {name:'Mathematics — Coordinate Geometry',emoji:'📈',count:70,desc:'Circles, Parabola, Ellipse, Hyperbola'},
      {name:'Mathematics — Trigonometry',emoji:'📐',count:60,desc:'Identities, Equations, Heights'},
      {name:'Physics — Mechanics',emoji:'⚙️',count:88,desc:'Kinematics, NLM, Rotation'},
      {name:'Physics — Waves & Optics',emoji:'🌊',count:72,desc:'SHM, Wave Optics, Ray Optics'},
      {name:'Physics — Electrodynamics',emoji:'⚡',count:78,desc:'Capacitors, AC, EMI'},
      {name:'Chemistry — Physical',emoji:'⚗️',count:75,desc:'Mole concept, Thermodynamics, Kinetics'},
      {name:'Chemistry — Organic',emoji:'🧪',count:82,desc:'Named reactions, GOC, Mechanisms'},
      {name:'Chemistry — Inorganic',emoji:'🔬',count:65,desc:'Periodic trends, Coordination compounds'},
    ]
  },
  {
    id:'ssc', label:'SSC CGL / CHSL / MTS', emoji:'📋', badge:'SSC',
    desc:'Staff Selection Commission exams — Tier 1 & Tier 2 complete prep.',
    acc:'#f59e0b',
    subjects:[
      {name:'Quantitative Aptitude',emoji:'🔢',count:85,desc:'Number System, Algebra, Geometry, DI'},
      {name:'General Intelligence & Reasoning',emoji:'🧩',count:80,desc:'Analogy, Coding, Puzzles, Series'},
      {name:'English Language',emoji:'📖',count:70,desc:'Reading, Cloze test, Error Spotting'},
      {name:'General Awareness',emoji:'🌍',count:90,desc:'History, Geography, Polity, Science'},
      {name:'SSC CGL Tier-II Maths',emoji:'∑',count:65,desc:'Advanced Maths for Tier 2'},
      {name:'SSC English Advanced',emoji:'✍️',count:55,desc:'Advanced English for Tier 2'},
      {name:'SSC Previous Papers',emoji:'📄',count:15,desc:'2018–2024 CGL, CHSL, MTS papers'},
    ]
  },
  {
    id:'rrb', label:'RRB NTPC / Group D', emoji:'🚂', badge:'Railways',
    desc:'Railway recruitment exams — RRB NTPC, Group D & ALP preparation.',
    acc:'#3b82f6',
    subjects:[
      {name:'Mathematics',emoji:'🔢',count:72,desc:'Arithmetic, Algebra, Geometry'},
      {name:'General Intelligence & Reasoning',emoji:'🧩',count:70,desc:'Verbal & Non-verbal Reasoning'},
      {name:'General Awareness',emoji:'🌍',count:85,desc:'Current Affairs, GK, Railway GK'},
      {name:'General Science',emoji:'🔬',count:68,desc:'Physics, Chemistry, Biology'},
      {name:'RRB NTPC Previous Papers',emoji:'📄',count:12,desc:'2019–2024 papers with solutions'},
      {name:'Computer & Technology',emoji:'💻',count:40,desc:'Basic Computer, MS Office, Internet'},
    ]
  },
  {
    id:'banking', label:'Banking — IBPS / SBI', emoji:'🏦', badge:'Banking',
    desc:'IBPS PO/Clerk, SBI PO/Clerk, RBI Grade B complete preparation.',
    acc:'#a855f7',
    subjects:[
      {name:'Quantitative Aptitude',emoji:'🔢',count:90,desc:'Number Series, DI, Arithmetic'},
      {name:'Reasoning Ability',emoji:'🧩',count:85,desc:'Puzzles, Seating, Syllogism, Input-Output'},
      {name:'English Language',emoji:'📖',count:75,desc:'RC, Fill-ups, Error, Para jumbles'},
      {name:'General/Financial Awareness',emoji:'💰',count:80,desc:'Banking, Economy, Current Affairs'},
      {name:'Computer Aptitude',emoji:'💻',count:45,desc:'Computer basics & MS Office'},
      {name:'Banking Awareness',emoji:'🏦',count:60,desc:'RBI, SEBI, Types of banks & policies'},
      {name:'IBPS PO Previous Papers',emoji:'📄',count:14,desc:'2019–2024 with full solutions'},
    ]
  },
  {
    id:'defence', label:'Defence — NDA / CDS / CAPF', emoji:'⭐', badge:'Defence',
    desc:'NDA, CDS, CAPF, AFCAT complete preparation for defence forces.',
    acc:'#00e5b8',
    subjects:[
      {name:'Mathematics (NDA)',emoji:'📐',count:75,desc:'Algebra, Matrices, Calculus, Probability'},
      {name:'General Ability — English',emoji:'📖',count:60,desc:'Grammar, Vocabulary, Comprehension'},
      {name:'General Ability — GK',emoji:'🌍',count:70,desc:'Physics, Chemistry, History, Geography'},
      {name:'General Studies (CDS)',emoji:'📚',count:65,desc:'English, GK for CDS exam'},
      {name:'NDA Previous Papers',emoji:'📄',count:10,desc:'2018–2024 NDA papers'},
      {name:'Physical & Mental Fitness',emoji:'💪',count:25,desc:'SSB tips, Fitness, Personality'},
    ]
  },
  {
    id:'tnet', label:'TN Teacher (TNTET / TRB / TN PG TRB)', emoji:'👨‍🏫', badge:'TNTET',
    desc:'Tamil Nadu teacher eligibility & TRB PG recruitment preparation.',
    acc:'#22c55e',
    subjects:[
      {name:'Child Development & Pedagogy',emoji:'👶',count:55,desc:'Child psychology, Learning theories'},
      {name:'Tamil Language & Pedagogy',emoji:'📝',count:65,desc:'Tamil teaching methods & grammar'},
      {name:'English Language & Pedagogy',emoji:'📖',count:50,desc:'English teaching, Grammar'},
      {name:'Mathematics Pedagogy',emoji:'📐',count:60,desc:'Maths teaching methods & content'},
      {name:'Science Pedagogy',emoji:'🔬',count:55,desc:'Teaching Natural Sciences'},
      {name:'Social Science Pedagogy',emoji:'🗺️',count:50,desc:'Teaching Social Sciences'},
      {name:'TRB PG — Subject Papers',emoji:'📋',count:70,desc:'Advanced subject content for PG TRB'},
    ]
  },
  {
    id:'other', label:'Other Exams', emoji:'📚', badge:'More',
    desc:'CLAT, CAT, GMAT, GRE, GATE, TNUSRB Police & more.',
    acc:'#f59e0b',
    subjects:[
      {name:'CLAT — Legal Aptitude',emoji:'⚖️',count:60,desc:'Legal reasoning & Constitution basics'},
      {name:'CAT — Verbal Ability',emoji:'📖',count:65,desc:'RC, VA, Para summary'},
      {name:'CAT — Quantitative Aptitude',emoji:'🔢',count:70,desc:'Arithmetic, Algebra, Geometry'},
      {name:'CAT — DILR',emoji:'🧩',count:60,desc:'Data interpretation & Logical Reasoning'},
      {name:'TNUSRB Police Exam',emoji:'👮',count:75,desc:'GK, Maths, TN History, Police Acts'},
      {name:'GATE — CSE',emoji:'💻',count:80,desc:'DS, Algorithms, DBMS, OS, Networks'},
      {name:'GRE / GMAT Verbal',emoji:'📖',count:55,desc:'Vocab, RC, Sentence correction'},
      {name:'GRE / GMAT Quant',emoji:'🔢',count:50,desc:'Maths, Data Sufficiency'},
    ]
  }
];

/* ─────────────────────────────────────────
   VIDEO THUMBNAIL COLORS PER SUBJECT
───────────────────────────────────────── */
const THUMB_PALETTES = [
  ['#0d2137','#00e5b8'],['#1a0d37','#a855f7'],['#1a0d1a','#ef4444'],
  ['#0d1a0d','#22c55e'],['#1a1a0d','#f59e0b'],['#0d1037','#3b82f6'],
  ['#1a0d2a','#e879f9'],['#0d2211','#34d399'],
];

const CHANNELS = ['EduHub Official','Study Smart India','Board Genius','Exam Cracker','Tamil Edu Pro','Scholar Hub','TopRank Academy'];
const VIDEO_VIEWS = ['12K views','45K views','88K views','230K views','1.2M views','567K views','33K views','92K views'];

function makeVideoThumbnail(subjectName, videoTitle, idx) {
  const pal = THUMB_PALETTES[idx % THUMB_PALETTES.length];
  const canvas = document.createElement('canvas');
  canvas.width  = 320; canvas.height = 180;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const g = ctx.createLinearGradient(0,0,320,180);
  g.addColorStop(0, pal[0]); g.addColorStop(1, adjustColor(pal[0], 20));
  ctx.fillStyle = g; ctx.fillRect(0,0,320,180);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  for(let x=0;x<320;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,180);ctx.stroke();}
  for(let y=0;y<180;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(320,y);ctx.stroke();}

  // Glow circle
  const glow = ctx.createRadialGradient(160,90,0,160,90,120);
  glow.addColorStop(0, pal[1]+'22'); glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow; ctx.fillRect(0,0,320,180);

  // Accent line
  ctx.strokeStyle = pal[1]; ctx.lineWidth = 2; ctx.globalAlpha = 0.4;
  ctx.beginPath(); ctx.moveTo(0,170); ctx.lineTo(320,170); ctx.stroke();
  ctx.globalAlpha = 1;

  // Subject short text
  ctx.fillStyle = pal[1]; ctx.globalAlpha = 0.15;
  ctx.font = 'bold 64px Plus Jakarta Sans, sans-serif';
  ctx.textAlign = 'center';
  const short = subjectName.split(' ')[0].substring(0,4).toUpperCase();
  ctx.fillText(short, 160, 120);
  ctx.globalAlpha = 1;

  // Video title text
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = 'bold 13px Plus Jakarta Sans, sans-serif';
  ctx.textAlign = 'left';
  const words = videoTitle.split(' ');
  let line='', y2=42, maxW=240;
  for(const w of words){
    const test = line+w+' ';
    if(ctx.measureText(test).width > maxW && line){
      ctx.fillText(line.trim(), 16, y2); line=w+' '; y2+=18;
      if(y2>80) break;
    } else line=test;
  }
  if(line.trim()) ctx.fillText(line.trim(), 16, y2);

  // EduHub watermark
  ctx.fillStyle = pal[1]; ctx.globalAlpha = 0.6;
  ctx.font = 'bold 10px JetBrains Mono, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('EDUHUB', 308, 16);
  ctx.globalAlpha = 1;

  return canvas.toDataURL();
}

function adjustColor(hex, amount) {
  const n = parseInt(hex.slice(1),16);
  const r = Math.min(255, (n>>16)+amount);
  const g = Math.min(255, ((n>>8)&0xff)+amount);
  const b = Math.min(255, (n&0xff)+amount);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

/* ─────────────────────────────────────────
   QUIZ BANK
───────────────────────────────────────── */
const QUIZ_BANK = {
  'Mathematics': [
    {q:'What is the value of sin 90°?',opts:['0','1','√2/2','1/2'],ans:1,exp:'sin 90° = 1. This is a fundamental trigonometric value.'},
    {q:'If a² + b² = 100 and a = 6, what is b?',opts:['8','6','10','4'],ans:0,exp:'b² = 100 - 36 = 64, so b = 8. Uses Pythagorean theorem.'},
    {q:'What is the sum of angles in a triangle?',opts:['90°','180°','270°','360°'],ans:1,exp:'The sum of all interior angles of any triangle is always 180°.'},
    {q:'Solve: 2x + 5 = 13',opts:['x=3','x=4','x=5','x=6'],ans:1,exp:'2x = 13-5 = 8, so x = 4.'},
    {q:'What is √144?',opts:['11','12','13','14'],ans:1,exp:'12 × 12 = 144, so √144 = 12.'},
  ],
  'Physics': [
    {q:'What is the SI unit of force?',opts:['Joule','Watt','Newton','Pascal'],ans:2,exp:'Force is measured in Newtons (N). F = ma, where mass is kg and acceleration is m/s².'},
    {q:'Speed of light in vacuum is approximately?',opts:['3×10⁶ m/s','3×10⁸ m/s','3×10¹⁰ m/s','3×10⁴ m/s'],ans:1,exp:'Speed of light c = 3 × 10⁸ m/s (300,000 km/s).'},
    {q:'Which law states F = ma?',opts:["Newton's 1st Law","Newton's 2nd Law","Newton's 3rd Law",'Law of Gravitation'],ans:1,exp:"Newton's Second Law: Force = mass × acceleration (F = ma)."},
    {q:'What type of energy does a moving object have?',opts:['Potential','Kinetic','Chemical','Thermal'],ans:1,exp:'A moving object has Kinetic Energy = ½mv².'},
    {q:'Ohm\'s Law states that V = ?',opts:['I/R','IR','I+R','I²R'],ans:1,exp:'V = IR. Voltage = Current × Resistance.'},
  ],
  'Chemistry': [
    {q:'What is the atomic number of Carbon?',opts:['4','6','8','12'],ans:1,exp:'Carbon has atomic number 6, meaning 6 protons in its nucleus.'},
    {q:'Chemical formula of Common Salt?',opts:['KCl','NaCl','CaCl₂','MgCl₂'],ans:1,exp:'Common salt (table salt) is Sodium Chloride — NaCl.'},
    {q:'pH of pure water is?',opts:['0','7','14','1'],ans:1,exp:'Pure water has pH = 7, making it neutral (neither acidic nor basic).'},
    {q:'Which gas is released during photosynthesis?',opts:['CO₂','N₂','O₂','H₂'],ans:2,exp:'Plants release Oxygen (O₂) during photosynthesis as a byproduct.'},
    {q:'What is the valency of Oxygen?',opts:['1','2','3','4'],ans:1,exp:'Oxygen has valency 2 — it needs 2 electrons to complete its outer shell.'},
  ],
  'Biology': [
    {q:'Basic unit of life is?',opts:['Atom','Molecule','Cell','Tissue'],ans:2,exp:'Cell is the basic structural and functional unit of all living organisms.'},
    {q:'Which organelle is called the powerhouse of the cell?',opts:['Nucleus','Ribosome','Mitochondria','Vacuole'],ans:2,exp:'Mitochondria produces ATP (energy) through cellular respiration — powerhouse of cell.'},
    {q:'What does DNA stand for?',opts:['Deoxyribonucleic Acid','Diribonucleic Acid','Deoxyribo Nucleotide Acid','None'],ans:0,exp:'DNA = Deoxyribonucleic Acid — carries genetic information.'},
    {q:'Which blood group is universal donor?',opts:['A','B','AB','O'],ans:3,exp:'Blood group O (O negative) is the universal donor — can donate to all blood groups.'},
    {q:'Photosynthesis occurs in which organelle?',opts:['Mitochondria','Chloroplast','Nucleus','Lysosome'],ans:1,exp:'Chloroplast contains chlorophyll and is where photosynthesis takes place.'},
  ],
  'Indian Polity & Governance': [
    {q:'Who is called the Father of Indian Constitution?',opts:['Mahatma Gandhi','Jawaharlal Nehru','B.R. Ambedkar','Sardar Patel'],ans:2,exp:'Dr. B.R. Ambedkar was the chairman of the Drafting Committee — Father of Indian Constitution.'},
    {q:'Article 370 was related to which state?',opts:['Punjab','Jammu & Kashmir','Himachal Pradesh','Uttarakhand'],ans:1,exp:'Article 370 gave special autonomous status to Jammu & Kashmir (abrogated in 2019).'},
    {q:'The Parliament of India consists of how many houses?',opts:['1','2','3','4'],ans:1,exp:'India has bicameral Parliament — Lok Sabha (Lower) and Rajya Sabha (Upper).'},
    {q:'Directive Principles of State Policy are in which Part?',opts:['Part II','Part III','Part IV','Part V'],ans:2,exp:'DPSP are in Part IV (Articles 36-51) of the Indian Constitution.'},
    {q:'How many Fundamental Rights are there in Indian Constitution?',opts:['5','6','7','8'],ans:1,exp:'There are 6 Fundamental Rights: Right to Equality, Freedom, against Exploitation, to Religion, Cultural/Education, Constitutional Remedies.'},
  ],
  'General Tamil (Literature)': [
    {q:'திருக்குறள் எழுதியவர் யார்?',opts:['கம்பர்','திருவள்ளுவர்','இளங்கோவடிகள்','சுந்தரர்'],ans:1,exp:'திருக்குறளை திருவள்ளுவர் இயற்றினார். இது 1330 குறட்பாக்களை உள்ளடக்கியது.'},
    {q:'சிலப்பதிகாரம் யாரால் இயற்றப்பட்டது?',opts:['கம்பர்','திருவள்ளுவர்','இளங்கோவடிகள்','மணிமேகலை'],ans:2,exp:'சிலப்பதிகாரம் இளங்கோவடிகளால் இயற்றப்பட்டது. இது ஐம்பெருங்காப்பியங்களில் ஒன்று.'},
    {q:'திருக்குறளில் எத்தனை அதிகாரங்கள் உள்ளன?',opts:['100','108','133','150'],ans:2,exp:'திருக்குறளில் 133 அதிகாரங்கள் உள்ளன — அறத்துப்பால், பொருட்பால், காமத்துப்பால் என மூன்று பாகங்களில்.'},
    {q:'எட்டுத்தொகை நூல்களில் எத்தனை நூல்கள் உள்ளன?',opts:['6','8','10','12'],ans:1,exp:'எட்டுத்தொகையில் 8 நூல்கள் — அகநானூறு, புறநானூறு, நற்றிணை, கலித்தொகை, குறுந்தொகை, ஐங்குறுநூறு, பதிற்றுப்பத்து, பரிபாடல்.'},
    {q:'கம்பராமாயணம் எந்த மொழியில் எழுதப்பட்டது?',opts:['Sanskrit','Telugu','Tamil','Kannada'],ans:2,exp:'கம்பராமாயணம் கம்பரால் தமிழ் மொழியில் எழுதப்பட்டது — 12th century இல்.'},
  ],
  'Quantitative Aptitude': [
    {q:'A train 150m long passes a pole in 15 seconds. Speed?',opts:['8 m/s','10 m/s','12 m/s','15 m/s'],ans:1,exp:'Speed = Distance/Time = 150/15 = 10 m/s.'},
    {q:'Simple Interest on ₹1000 at 5% per annum for 2 years?',opts:['₹50','₹100','₹150','₹200'],ans:1,exp:'SI = P×R×T/100 = 1000×5×2/100 = ₹100.'},
    {q:'If 20% of x = 40, then x = ?',opts:['150','180','200','220'],ans:2,exp:'20% of x = 40 → x = 40×100/20 = 200.'},
    {q:'LCM of 12 and 18 is?',opts:['24','36','48','72'],ans:1,exp:'LCM(12,18) = 36. 12=2²×3, 18=2×3². LCM=2²×3²=36.'},
    {q:'A can do a job in 10 days, B in 15 days. Together in?',opts:['4 days','5 days','6 days','8 days'],ans:2,exp:"A's rate = 1/10, B's rate = 1/15. Together = 1/10 + 1/15 = 5/30 = 1/6. So 6 days."},
  ],
  'General Awareness': [
    {q:'Who is the current Chief Election Commissioner of India?',opts:['Rajiv Kumar','Sunil Arora','T.N. Seshan','O.P. Rawat'],ans:0,exp:'Rajiv Kumar is the 25th Chief Election Commissioner of India.'},
    {q:'Where is the headquarters of ISRO?',opts:['Delhi','Mumbai','Bengaluru','Chennai'],ans:2,exp:'ISRO (Indian Space Research Organisation) headquarters is in Bengaluru, Karnataka.'},
    {q:'India\'s first satellite was named?',opts:['Bhaskara','Aryabhata','Rohini','INSAT'],ans:1,exp:'Aryabhata was India\'s first satellite, launched on April 19, 1975.'},
    {q:'National Animal of India is?',opts:['Elephant','Lion','Tiger','Leopard'],ans:2,exp:'The Bengal Tiger (Panthera tigris) is the National Animal of India.'},
    {q:'Which article of Constitution abolishes untouchability?',opts:['Article 14','Article 15','Article 16','Article 17'],ans:3,exp:'Article 17 of the Indian Constitution abolishes untouchability.'},
  ],
  'default': [
    {q:'What is the capital of India?',opts:['Mumbai','Delhi','Kolkata','Chennai'],ans:1,exp:'New Delhi is the capital of India since 1911.'},
    {q:'How many states are in India (2024)?',opts:['28','29','27','30'],ans:0,exp:'India has 28 states and 8 Union Territories as of 2024.'},
    {q:'Which is the largest ocean?',opts:['Atlantic','Indian','Arctic','Pacific'],ans:3,exp:'Pacific Ocean is the largest ocean, covering about 165 million km².'},
    {q:'Mount Everest is in which country?',opts:['India','China','Nepal','Bhutan'],ans:2,exp:'Mount Everest (8849m) is in Nepal, on the Nepal-China border.'},
    {q:'What does HTTP stand for?',opts:['HyperText Transfer Protocol','HyperText Transform Protocol','High Transfer Protocol','HyperText Transport'],ans:0,exp:'HTTP = HyperText Transfer Protocol — foundation of data communication on the web.'},
  ]
};

function getQuizForSubject(subjectName) {
  const keys = Object.keys(QUIZ_BANK);
  for(const k of keys){
    if(k!=='default' && subjectName.toLowerCase().includes(k.toLowerCase()))
      return QUIZ_BANK[k];
  }
  return QUIZ_BANK.default;
}

/* ─────────────────────────────────────────
   RESOURCES
───────────────────────────────────────── */
function getResources(catId, sub) {
  const n = sub.name, e = sub.emoji;
  return {
    videos: [
      {title:`${n} — Complete Chapter Overview`, channel:'EduHub Official', duration:'22 min', views:'45K views', topic:'Introduction'},
      {title:`${n} — Most Important Topics for Exam`, channel:'Scholar Hub', duration:'35 min', views:'88K views', topic:'Exam Tips'},
      {title:`${n} — Solved Examples & Practice`, channel:'Exam Cracker', duration:'28 min', views:'32K views', topic:'Practice'},
      {title:`${n} — Quick Revision in 20 Minutes`, channel:'Study Smart India', duration:'19 min', views:'120K views', topic:'Revision'},
      {title:`${n} — Top 50 MCQs Explained`, channel:'TopRank Academy', duration:'45 min', views:'67K views', topic:'MCQs'},
      {title:`${n} — Previous Year Questions Analysis`, channel:'Tamil Edu Pro', duration:'38 min', views:'55K views', topic:'PYQs'},
    ],
    papers: [
      {title:`${n} — 2024 Question Paper`, year:'2024', marks:'100', type:'Board/Official'},
      {title:`${n} — 2023 Question Paper with Solutions`, year:'2023', marks:'100', type:'Board/Official'},
      {title:`${n} — 2022 Question Paper with Solutions`, year:'2022', marks:'100', type:'Board/Official'},
      {title:`${n} — 2021 Question Paper with Solutions`, year:'2021', marks:'100', type:'Board/Official'},
      {title:`${n} — 2020 Question Paper with Solutions`, year:'2020', marks:'100', type:'Board/Official'},
      {title:`${n} — 2019 Question Paper with Solutions`, year:'2019', marks:'100', type:'Board/Official'},
    ],
    current: [
      {title:`${n} — Model Test Paper 1 (2024)`, marks:'100 marks', time:'3 hours', type:'Full Length'},
      {title:`${n} — Model Test Paper 2 (2024)`, marks:'100 marks', time:'3 hours', type:'Full Length'},
      {title:`${n} — Unit Test: Chapters 1–4`, marks:'50 marks', time:'2 hours', type:'Unit Test'},
      {title:`${n} — Unit Test: Chapters 5–8`, marks:'50 marks', time:'2 hours', type:'Unit Test'},
      {title:`${n} — Half Yearly Model Paper`, marks:'90 marks', time:'3 hours', type:'Half Yearly'},
    ],
    notes: [
      {title:`${n} — Complete Chapter-wise Notes`, pages:'60 pages', format:'PDF', icon:'📒'},
      {title:`${n} — Quick Formula & Concept Sheet`, pages:'10 pages', format:'PDF', icon:'📋'},
      {title:`${n} — Mind Maps Collection`, pages:'18 pages', format:'PDF', icon:'🧠'},
      {title:`${n} — Important Definitions & Terms`, pages:'24 pages', format:'PDF', icon:'📌'},
      {title:`${n} — Previous Year Answer Key`, pages:'32 pages', format:'PDF', icon:'🔑'},
    ],
    links: [
      {title:'Khan Academy', desc:`Free interactive lessons on ${n}`, url:'https://www.khanacademy.org', icon:'🌐'},
      {title:'NCERT Official', desc:'Download official NCERT textbooks & solutions', url:'https://ncert.nic.in', icon:'📗'},
      {title:'DIKSHA Platform', desc:'Government of India e-learning portal', url:'https://diksha.gov.in', icon:'🏛️'},
      {title:'Unacademy', desc:'Video lectures and mock tests', url:'https://unacademy.com', icon:'🎓'},
      {title:'PYQ Archive', desc:`${n} previous year questions archive`, url:'https://www.eduhub.in', icon:'📂'},
    ]
  };
}

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
let currentCat=null, currentSub=null, quizQs=[], quizIdx=0, quizScore=0, chatHistory=[];

/* ─────────────────────────────────────────
   COUNTER ANIMATION
───────────────────────────────────────── */
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const tgt=parseInt(el.dataset.count,10);
    const suffix=tgt>=1000?'+':'+';
    let cur=0; const step=Math.ceil(tgt/50);
    const iv=setInterval(()=>{
      cur=Math.min(cur+step,tgt);
      el.textContent=cur>=1000?(cur/1000).toFixed(cur%1000===0?0:1)+'K'+suffix:cur+suffix;
      if(cur>=tgt)clearInterval(iv);
    },22);
  });
}

/* ─────────────────────────────────────────
   INTERSECTION OBSERVER
───────────────────────────────────────── */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.style.animationPlayState='running';}});
},{threshold:0.1});
function observeCards(){
  document.querySelectorAll('.cat-card,.sub-card,.vid-card,.paper-card,.note-card,.link-card').forEach((el,i)=>{
    el.style.animationDelay=(i*0.05)+'s';
    el.style.animationPlayState='paused';
    io.observe(el);
  });
}

/* ─────────────────────────────────────────
   TILT
───────────────────────────────────────── */
function addTilt(sel){
  document.querySelectorAll(sel).forEach(c=>{
    c.addEventListener('mousemove',e=>{
      const r=c.getBoundingClientRect(),cx=r.width/2,cy=r.height/2;
      const rx=((e.clientY-r.top-cy)/cy)*-6;
      const ry=((e.clientX-r.left-cx)/cx)*6;
      c.style.transform=`translateY(-5px) perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
}

/* ─────────────────────────────────────────
   LOGIN
───────────────────────────────────────── */
function login(){
  const u=document.getElementById('username').value.trim();
  const p=document.getElementById('password').value.trim();
  const btn=document.getElementById('loginBtn');
  const txt=document.getElementById('loginBtnText');
  const ld=document.getElementById('loginBtnLoader');
  const err=document.getElementById('loginError');
  err.style.display='none';
  btn.disabled=true; txt.style.display='none'; ld.style.display='inline-block';
  setTimeout(()=>{
    btn.disabled=false; txt.style.display='inline'; ld.style.display='none';
    if(u==='admin'&&p==='1234'){
      const box=document.querySelector('.login-box');
      box.style.boxShadow='0 0 0 3px rgba(0,229,184,0.4), 0 32px 80px rgba(0,0,0,0.7)';
      setTimeout(()=>{
        document.getElementById('loginPage').classList.remove('active');
        document.getElementById('appShell').classList.add('active');
        document.getElementById('sbAvatar').textContent=u[0].toUpperCase();
        document.getElementById('sbUserName').textContent=u.charAt(0).toUpperCase()+u.slice(1);
        document.getElementById('topbarAvatar').textContent=u[0].toUpperCase();
        document.getElementById('profileAvatar').textContent=u[0].toUpperCase();
        document.getElementById('profileName').textContent=u.charAt(0).toUpperCase()+u.slice(1);
        document.getElementById('aiFab').style.display='flex';
        renderCategories();
        animateCounters();
        setTimeout(()=>{observeCards();addTilt('.cat-card');},100);
        initActivityChart();
      },350);
    }else{
      err.style.display='block';
      err.style.animation='none';
      requestAnimationFrame(()=>{ err.style.animation='shakeX 0.4s ease'; });
    }
  },900);
}

document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&document.getElementById('loginPage').classList.contains('active'))login();
});

function togglePassword(){
  const inp=document.getElementById('password');
  const btn=document.getElementById('eyeBtn');
  inp.type=inp.type==='password'?'text':'password';
  btn.textContent=inp.type==='password'?'👁':'🙈';
}

function logout(){
  document.getElementById('appShell').classList.remove('active');
  document.getElementById('loginPage').classList.add('active');
  document.getElementById('username').value='';
  document.getElementById('password').value='';
  document.getElementById('aiFab').style.display='none';
  closeSidebar();
}

/* ─────────────────────────────────────────
   VIEW SYSTEM
───────────────────────────────────────── */
function showView(id){
  ['viewHome','viewSubjects','viewResources','viewProfile'].forEach(v=>{
    const el=document.getElementById(v);
    if(el){el.style.display='none';el.classList.remove('vt');}
  });
  const t=document.getElementById(id);
  if(t){
    t.style.display='block';
    requestAnimationFrame(()=>t.classList.add('vt'));
  }
}
const vtStyle=document.createElement('style');
vtStyle.textContent=`.vt{animation:fadeUp .35s cubic-bezier(.22,1,.36,1) both}`;
document.head.append(vtStyle);

/* ─────────────────────────────────────────
   BREADCRUMB
───────────────────────────────────────── */
function setBc(items){
  const bc=document.getElementById('breadcrumb');
  bc.innerHTML=items.map((it,i)=>{
    const isLast=i===items.length-1;
    const sep=i>0?'<span class="sep"> › </span>':'';
    return isLast
      ?`${sep}<span class="current">${it.label}</span>`
      :`${sep}<span onclick="${it.fn||''}">${it.label}</span>`;
  }).join('');
}

/* ─────────────────────────────────────────
   RENDER CATEGORIES
───────────────────────────────────────── */
function renderCategories(){
  const grid=document.getElementById('categoryGrid');
  grid.innerHTML='';
  CATS.forEach((c,i)=>{
    const el=document.createElement('div');
    el.className='cat-card';
    el.style.cssText=`--card-acc:${c.acc};animation-delay:${i*0.06}s`;
    el.innerHTML=`
      <div class="cat-card-top">
        <span class="cat-emoji">${c.emoji}</span>
        <span class="cat-badge">${c.badge}</span>
      </div>
      <div class="cat-title">${c.label}</div>
      <div class="cat-desc">${c.desc}</div>
      <div class="cat-meta">
        <span class="cat-count">${c.subjects.length} subjects</span>
        <span class="cat-arrow">→</span>
      </div>
    `;
    el.onclick=()=>openCat(c);
    grid.append(el);
  });
  setTimeout(()=>{observeCards();addTilt('.cat-card');},50);
}

/* ─────────────────────────────────────────
   OPEN CATEGORY → SUBJECTS
───────────────────────────────────────── */
function openCat(cat){
  currentCat=cat;
  document.getElementById('levelTag').textContent=cat.label;
  document.getElementById('subjectsTitle').textContent=`Choose a Subject`;
  document.getElementById('subjectSearch').value='';
  renderSubjects(cat.subjects);
  showView('viewSubjects');
  setBc([{label:'🏠 Home',fn:'goHome()'},{label:cat.label}]);
  setTimeout(()=>{observeCards();addTilt('.sub-card');},50);
}

function renderSubjects(subs){
  const grid=document.getElementById('subjectGrid');
  grid.innerHTML='';
  if(!subs.length){
    grid.innerHTML='<div class="empty-state"><div class="empty-icon">🔍</div><p>No subjects found</p></div>';
    return;
  }
  subs.forEach((s,i)=>{
    const el=document.createElement('div');
    el.className='sub-card';
    el.style.animationDelay=i*0.05+'s';
    el.innerHTML=`
      <div class="sub-icon">${s.emoji}</div>
      <div class="sub-name">${s.name}</div>
      <div class="sub-count">${s.count} resources</div>
    `;
    el.onclick=()=>openSubject(s);
    grid.append(el);
  });
}

function filterSubjects(v){
  if(!currentCat)return;
  renderSubjects(currentCat.subjects.filter(s=>s.name.toLowerCase().includes(v.toLowerCase())));
}

/* ─────────────────────────────────────────
   OPEN SUBJECT → RESOURCES
───────────────────────────────────────── */
function openSubject(sub){
  currentSub=sub;
  document.getElementById('resourceHeroIcon').textContent=sub.emoji;
  document.getElementById('resourceTag').textContent=currentCat.label+' › '+sub.name;
  document.getElementById('resourceTitle').textContent=sub.name;
  document.getElementById('resourceSub').textContent=sub.desc||'';

  const res=getResources(currentCat.id,sub);
  renderVideos(res.videos, sub.name);
  renderPapers('papersList',res.papers);
  renderPapers('currentList',res.current,true);
  renderNotes(res.notes);
  renderLinks(res.links);
  renderQuizIntro(sub.name);

  // Reset tabs
  document.querySelectorAll('.rtab').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p=>{p.classList.remove('active');p.style.display='none';});
  document.querySelectorAll('.rtab')[0].classList.add('active');
  document.getElementById('tab-videos').classList.add('active');
  document.getElementById('tab-videos').style.display='block';

  showView('viewResources');
  setBc([{label:'🏠 Home',fn:'goHome()'},{label:currentCat.label,fn:'backToSubjects()'},{label:sub.name}]);
  setTimeout(observeCards,50);
}

function renderVideos(vids, subjectName){
  const c=document.getElementById('tab-videos');
  const grid=document.createElement('div');
  grid.className='video-grid';
  vids.forEach((v,i)=>{
    const thumb=makeVideoThumbnail(subjectName,v.title,i);
    const card=document.createElement('div');
    card.className='vid-card';
    card.style.animationDelay=i*0.06+'s';
    card.innerHTML=`
      <div class="vid-thumb">
        <div class="vid-thumb-bg" style="background-image:url(${thumb})"></div>
        <div class="vid-thumb-overlay"></div>
        <div class="vid-play-btn">▶</div>
        <div class="vid-duration">${v.duration}</div>
        <div class="vid-channel">${v.channel}</div>
      </div>
      <div class="vid-info">
        <div class="vid-title">${v.title}</div>
        <div class="vid-meta">
          <span class="vid-views">${v.views}</span>
          <span class="vid-tag">${v.topic}</span>
        </div>
      </div>
    `;
    card.onclick=()=>showToast('Opening: '+v.title.substring(0,40)+'…','info');
    grid.append(card);
  });
  c.innerHTML='';
  c.append(grid);
}

function renderPapers(tabId, papers, isCurrent=false){
  const tab=document.getElementById(tabId);
  const list=document.createElement('div');
  list.className='paper-list';
  papers.forEach((p,i)=>{
    const card=document.createElement('div');
    card.className='paper-card';
    card.style.animationDelay=i*0.05+'s';
    const badge=isCurrent?`<span class="ptag">${p.type}</span><span class="ptag">${p.time}</span>`
                         :`<span class="ptag">Year: ${p.year}</span><span class="ptag">${p.marks} marks</span>`;
    card.innerHTML=`
      <div class="paper-icon">${isCurrent?'📝':'📄'}</div>
      <div class="paper-info">
        <div class="paper-title">${p.title}</div>
        <div class="paper-desc">${isCurrent?'Model question paper for practice':'Official board examination paper with solutions'}</div>
        <div class="paper-tags">${badge}</div>
      </div>
      <button class="dl-btn" onclick="showToast('Downloading: ${p.title.substring(0,30).replace(/'/g,"\\'")}','success')">⬇ Download</button>
    `;
    list.append(card);
  });
  tab.innerHTML=''; tab.append(list);
}

function renderNotes(notes){
  const tab=document.getElementById('tab-notes');
  const grid=document.createElement('div');
  grid.className='notes-grid';
  notes.forEach((n,i)=>{
    const card=document.createElement('div');
    card.className='note-card';
    card.style.animationDelay=i*0.06+'s';
    card.innerHTML=`
      <div class="note-card-icon">${n.icon}</div>
      <div class="note-card-title">${n.title}</div>
      <div class="note-card-desc">${n.pages} · ${n.format} format</div>
      <button class="dl-btn" onclick="showToast('Opening notes: ${n.title.substring(0,25).replace(/'/g,"\\'")}','info')">View →</button>
    `;
    grid.append(card);
  });
  tab.innerHTML=''; tab.append(grid);
}

function renderLinks(links){
  const tab=document.getElementById('tab-links');
  const grid=document.createElement('div');
  grid.className='links-grid';
  links.forEach((l,i)=>{
    const card=document.createElement('div');
    card.className='link-card';
    card.style.animationDelay=i*0.05+'s';
    card.innerHTML=`
      <div class="link-icon">${l.icon}</div>
      <div>
        <div class="link-title">${l.title}</div>
        <div class="link-desc">${l.desc}</div>
      </div>
    `;
    card.onclick=()=>window.open(l.url,'_blank');
    grid.append(card);
  });
  tab.innerHTML=''; tab.append(grid);
}

function renderQuizIntro(subjectName){
  const qs=getQuizForSubject(subjectName);
  const tab=document.getElementById('tab-quiz');
  tab.innerHTML=`
    <div class="quiz-intro">
      <div class="quiz-intro-icon">🧠</div>
      <div class="quiz-intro-title">Test Your Knowledge</div>
      <div class="quiz-intro-sub">Take a quick quiz on <strong>${subjectName}</strong> and check your understanding.<br>Questions are based on exam patterns.</div>
      <div class="quiz-stats-row">
        <div class="qstat"><div class="qstat-n">${qs.length}</div><div class="qstat-l">Questions</div></div>
        <div class="qstat"><div class="qstat-n">MCQ</div><div class="qstat-l">Format</div></div>
        <div class="qstat"><div class="qstat-n">~5 min</div><div class="qstat-l">Duration</div></div>
      </div>
      <button class="btn-start-quiz" onclick="openQuiz('${subjectName.replace(/'/g,"\\'")}')">🚀 Start Quiz</button>
    </div>
  `;
}

/* ─────────────────────────────────────────
   TABS
───────────────────────────────────────── */
function switchTab(name,btn){
  document.querySelectorAll('.rtab').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p=>{p.classList.remove('active');p.style.display='none';});
  btn.classList.add('active');
  const panel=document.getElementById('tab-'+name);
  if(panel){panel.style.display='block';panel.classList.add('active');}
}

/* ─────────────────────────────────────────
   NAVIGATION
───────────────────────────────────────── */
function goHome(){
  currentCat=null; currentSub=null;
  showView('viewHome');
  setBc([{label:'🏠 Home'}]);
  setSbActive('sbnHome');
  setTimeout(()=>{addTilt('.cat-card');},50);
}
function backToSubjects(){
  if(!currentCat)return goHome();
  showView('viewSubjects');
  setBc([{label:'🏠 Home',fn:'goHome()'},{label:currentCat.label}]);
}
function openProfile(){
  showView('viewProfile');
  setBc([{label:'🏠 Home',fn:'goHome()'},{label:'Profile'}]);
  setSbActive('sbnProfile');
}
function setSbActive(id){
  document.querySelectorAll('.sb-nav-item').forEach(el=>el.classList.remove('active'));
  const el=document.getElementById(id);
  if(el)el.classList.add('active');
}

/* ─────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────── */
function toggleSidebar(){
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sbOverlay').classList.toggle('open');
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sbOverlay').classList.remove('open');
}

/* ─────────────────────────────────────────
   QUIZ MODAL
───────────────────────────────────────── */
function openQuiz(subjectName){
  const name=subjectName||(currentSub?currentSub.name:'General Knowledge');
  quizQs=shuffle([...getQuizForSubject(name)]);
  quizIdx=0; quizScore=0;
  document.getElementById('quizModalTitle').textContent=name;
  renderQuizQuestion();
  document.getElementById('quizOverlay').classList.add('open');
}
function closeQuiz(){ document.getElementById('quizOverlay').classList.remove('open'); }
function closeQuizOverlay(e){ if(e.target===document.getElementById('quizOverlay'))closeQuiz(); }

function renderQuizQuestion(){
  const q=quizQs[quizIdx];
  const pct=(quizIdx/quizQs.length)*100;
  document.getElementById('qmProgBar').style.width=pct+'%';
  document.getElementById('qmBody').innerHTML=`
    <div class="q-num">Question ${quizIdx+1} of ${quizQs.length}</div>
    <div class="q-text">${q.q}</div>
    <div class="q-options">
      ${q.opts.map((o,i)=>`
        <button class="q-opt" onclick="selectOpt(${i})">
          <div class="q-opt-letter">${String.fromCharCode(65+i)}</div>
          <span>${o}</span>
        </button>`).join('')}
    </div>
  `;
  document.getElementById('qmFooter').innerHTML=`
    <div><span class="q-score-lbl">Score: </span><span class="q-score-val">${quizScore}</span></div>
    <button class="q-next-btn" id="qNextBtn" onclick="nextQ()" style="display:none">
      ${quizIdx+1<quizQs.length?'Next →':'Finish 🎉'}
    </button>
  `;
}

function selectOpt(idx){
  const q=quizQs[quizIdx];
  document.querySelectorAll('.q-opt').forEach(o=>o.disabled=true);
  const opts=document.querySelectorAll('.q-opt');
  if(idx===q.ans){opts[idx].classList.add('correct');quizScore++;showToast('Correct! 🎉','success',1400);}
  else{opts[idx].classList.add('wrong');opts[q.ans].classList.add('correct');showToast('Incorrect 😔','error',1400);}
  const exp=document.createElement('div');
  exp.className='q-explanation';
  exp.innerHTML=`<strong>💡 Explanation:</strong> ${q.exp}`;
  document.getElementById('qmBody').append(exp);
  document.getElementById('qNextBtn').style.display='block';
}

function nextQ(){
  quizIdx++;
  if(quizIdx>=quizQs.length) showQuizResult();
  else renderQuizQuestion();
}

function showQuizResult(){
  const pct=Math.round((quizScore/quizQs.length)*100);
  const emoji=pct>=80?'🏆':pct>=60?'🌟':pct>=40?'💪':'📖';
  const title=pct>=80?'Outstanding!':pct>=60?'Good Job!':pct>=40?'Keep Going!':'Keep Studying!';
  document.getElementById('qmProgBar').style.width='100%';
  document.getElementById('qmBody').innerHTML=`
    <div class="quiz-result">
      <div class="quiz-result-emoji">${emoji}</div>
      <div class="quiz-result-title">${title}</div>
      <div class="quiz-result-sub">Quiz completed!</div>
      <div class="quiz-result-score">${pct}%</div>
      <div class="quiz-result-detail">${quizScore} / ${quizQs.length} correct</div>
    </div>
  `;
  document.getElementById('qmFooter').innerHTML=`
    <button class="quiz-retry-btn" onclick="openQuiz('${document.getElementById('quizModalTitle').textContent.replace(/'/g,"\\'")}')">🔄 Retry</button>
    <button class="q-next-btn show" onclick="closeQuiz()">Done ✓</button>
  `;
}

function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a; }

/* ─────────────────────────────────────────
   PROFILE
───────────────────────────────────────── */
function toggleEdit(id){
  // All forms always visible in this design (inline edit)
  showToast('Profile section is editable','info');
}
function toggleGoalTag(el){ el.classList.toggle('active'); }
function updateHoursLabel(v){ document.getElementById('hoursLabel').textContent=v+' hours / day'; }
function saveProfile(){ showToast('Profile saved successfully! ✅','success'); }

function initActivityChart(){
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const data=[3,5,4,6,2,7,5];
  const barsDiv=document.getElementById('actBars');
  const labDiv=document.getElementById('actLabels');
  if(!barsDiv)return;
  barsDiv.innerHTML=''; labDiv.innerHTML='';
  const maxH=80; const maxV=Math.max(...data);
  data.forEach((v,i)=>{
    const w=document.createElement('div');
    w.className='act-bar-wrap';
    const b=document.createElement('div');
    b.className='act-bar';
    const h=Math.round((v/maxV)*maxH);
    b.style.height='4px';
    b.title=v+' hours';
    w.append(b);
    barsDiv.append(w);
    setTimeout(()=>{ b.style.height=h+'px'; },100+i*80);
    const l=document.createElement('div');
    l.className='act-label'; l.textContent=days[i];
    labDiv.append(l);
  });
}

/* ─────────────────────────────────────────
   AI CHAT — Claude API
───────────────────────────────────────── */
let chatOpen=false;

function toggleChat(){
  chatOpen=!chatOpen;
  const panel=document.getElementById('chatPanel');
  chatOpen?panel.classList.add('open'):panel.classList.remove('open');
  if(chatOpen)document.getElementById('chatInput').focus();
}
function handleChatKey(e){ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();} }
function autoResize(el){ el.style.height='auto'; el.style.height=Math.min(el.scrollHeight,80)+'px'; }
function sendQuick(msg){ document.getElementById('chatInput').value=msg; sendMessage(); }

async function sendMessage(){
  const input=document.getElementById('chatInput');
  const msg=input.value.trim();
  if(!msg)return;
  document.getElementById('quickReplies').style.display='none';
  appendMsg(msg,'user');
  input.value=''; input.style.height='auto';
  document.getElementById('chatSend').disabled=true;
  showTyping();

  const ctx=currentSub
    ?`Student is studying "${currentSub.name}" under "${currentCat?.label}".`
    :currentCat?`Student is browsing "${currentCat.label}" category.`
    :'Student is on EduHub India home page.';

  const sys=`You are EduBot — an expert AI tutor for EduHub India, a platform focused on:
- Government exams: UPSC, TNPSC, SSC, RRB, Banking, Defence
- Medical entrance: NEET UG
- Engineering entrance: JEE Main & Advanced  
- Board exams: 10th SSLC, 12th HSC
- Teacher exams: TNTET, TRB
- Other: CLAT, CAT, GATE, TNUSRB Police

${ctx}

Your role:
- Answer academic questions with clear explanations and examples
- Help with exam strategy and preparation tips
- Explain government exam syllabus, pattern, eligibility
- Give Tamil Nadu-specific context when relevant (mention Tamil Nadu history, TNPSC specifics)
- Be encouraging and motivating
- Keep answers focused and under 4 paragraphs
- Use emojis occasionally to keep it friendly
- If asked about Tamil topics, respond with appropriate Tamil Nadu context

Always be warm, knowledgeable, and student-focused.`;

  chatHistory.push({role:'user',content:msg});
  try{
    const res=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',
        max_tokens:1000,
        system:sys,
        messages:chatHistory.slice(-12)
      })
    });
    const data=await res.json();
    const reply=data.content?.map(c=>c.text||'').join('\n').trim()||"Sorry, I couldn't process that. Try again!";
    hideTyping();
    chatHistory.push({role:'assistant',content:reply});
    appendMsg(reply,'bot');
  }catch{
    hideTyping();
    appendMsg("⚠️ Connection issue. Please check internet and try again!",'bot');
  }
  document.getElementById('chatSend').disabled=false;
}

function appendMsg(text,role){
  const c=document.getElementById('chatMessages');
  const d=document.createElement('div');
  d.className=`msg ${role}`;
  d.innerHTML=text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
  c.append(d);
  c.scrollTop=c.scrollHeight;
}
function showTyping(){ document.getElementById('typingIndicator').classList.add('show'); }
function hideTyping(){ document.getElementById('typingIndicator').classList.remove('show'); }

/* ─────────────────────────────────────────
   SCROLL EFFECT
───────────────────────────────────────── */
window.addEventListener('scroll',()=>{
  const mc=document.querySelector('.main-content');
  if(mc)mc.style.setProperty('--scroll-y',window.scrollY+'px');
},{ passive:true });

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded',()=>{
  // Keyboard nav
  document.addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('kbnav');});
  document.addEventListener('mousedown',()=>document.body.classList.remove('kbnav'));
  const ks=document.createElement('style');
  ks.textContent='.kbnav *:focus{outline:2px solid var(--acc);outline-offset:3px;}';
  document.head.append(ks);
});