const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const roseCanvas = document.getElementById("rose-webgl");

let viewW = window.innerWidth;
let viewH = window.innerHeight;

let floodItems = [];
let floodBuilt = false;

// Cierre final (blanco total + ráfaga de idiomas + "¿Quedó claro?" + botón Repetir)
let whiteoutAlpha = 0;
let finalScreenAlpha = 0;
let replayBtnRect = null;

let cycleStartTime = performance.now();

const PHRASE = "I love u";
const FLOOD_PHRASE = "te amo tiff";
const DIGITS = "0123456789";
const TEXT_POOL = "Tiffany0123456789";

// Todos los idiomas de la lista original (143)
const ROSE_LANGUAGES = [
  ["Bengali", "আমি তোমাকে ভালোবাসি"],
  ["Mi’kmaq", "Kesalul"],
  ["Swati", "Ngiyakutsandza"],
  ["Hausa", "Ina son ki"],
  ["Portuguese (Brazil)", "Eu te amo"],
  ["Somali", "Waan ku jeclahay"],
  ["Buryat", "Би шамдаа дуратайб"],
  ["Marathi", "माझं तुझ्यावर प्रेम आहे"],
  ["Thai", "ผมรักคุณ"],
  ["Hebrew", "אני אוהב אותך"],
  ["Inuktitut", "ᓇᒡᓕᒋᕙᒋᑦ"],
  ["Mohawk", "Konnorónhkhwa"],
  ["Kyrgyz", "Мен сени сүйөм"],
  ["Swedish", "Jag älskar dig"],
  ["Esperanto", "Mi amas vin"],
  ["Kannada", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"],
  ["Hiligaynon", "Palangga ta ka"],
  ["Yoruba", "Mo nífẹ̀ẹ́ rẹ"],
  ["Telugu", "నేను నిన్ను ప్రేమిస్తున్నాను"],
  ["Chuvash", "Эпӗ сана юрататӑп"],
  ["Tok Pisin", "Mi lavim yu"],
  ["Lingala", "Nalingi yo"],
  ["Japanese", "愛してる"],
  ["Lao", "ຂ້ອຍຮັກເຈົ້າ"],
  ["West Frisian", "Ik hâld fan dy"],
  ["Finnish", "Rakastan sinua"],
  ["Czech", "Miluji tě"],
  ["Tsonga", "Ndza ku rhandza"],
  ["Azerbaijani", "Səni sevirəm"],
  ["Nahuatl", "Nimitztlazohtla"],
  ["German", "Ich liebe dich"],
  ["Slovenian", "Ljubim te"],
  ["Malagasy", "Tiako ianao"],
  ["Burmese", "ချစ်ပါတယ်"],
  ["Punjabi", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"],
  ["Indonesian", "Aku cinta kamu"],
  ["Haitian Creole", "Mwen renmen ou"],
  ["Cornish", "My a’th kar"],
  ["Luganda", "Nkwagala"],
  ["Latvian", "Es mīlu tevi"],
  ["Slovak", "Ľúbim ťa"],
  ["Odia", "ମୁଁ ତୁମକୁ ଭଲପାଏ"],
  ["Māori", "Kei te aroha au ki a koe"],
  ["Georgian", "მიყვარხარ"],
  ["Ilocano", "Ayayatenka"],
  ["Polish", "Kocham cię"],
  ["Manx", "Ta graih aym ort"],
  ["Spanish", "Te amo"],
  ["Romanian", "Te iubesc"],
  ["Dutch", "Ik hou van jou"],
  ["Lithuanian", "Aš tave myliu"],
  ["Tajik", "Ман туро дӯст медорам"],
  ["Sinhala", "මම ඔයාට ආදරෙයි"],
  ["Tongan", "ʻOku ou ʻofa ʻia koe"],
  ["Maltese", "Inħobbok"],
  ["Hindi", "मुझे तुमसे प्यार है"],
  ["Kapampangan", "Kaluguran daka"],
  ["Pangasinan", "Inaro taka"],
  ["Estonian", "Ma armastan sind"],
  ["Papiamentu", "Mi stima bo"],
  ["Guaraní", "Rohayhu"],
  ["Assamese", "মই তোমাক ভাল পাওঁ"],
  ["Wolof", "Dama la bëgg"],
  ["Alutiiq", "Qunukamken"],
  ["Macedonian", "Те сакам"],
  ["Sundanese", "Abdi bogoh ka anjeun"],
  ["Korean", "사랑해"],
  ["Igbo", "A hụrụ m gị n’anya"],
  ["Kazakh", "Мен сені сүйемін"],
  ["Pashto", "زه له تا سره مینه لرم"],
  ["Central Bikol", "Namumutan taka"],
  ["Tswana", "Ke a go rata"],
  ["Amharic", "አፈቅርሻለሁ"],
  ["Mongolian", "Би чамд хайртай"],
  ["Malayalam", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"],
  ["Croatian", "Volim te"],
  ["Armenian", "Ես քեզ սիրում եմ"],
  ["Swahili", "Nakupenda"],
  ["Tamil", "நான் உன்னைக் காதலிக்கிறேன்"],
  ["Occitan", "T’aimi"],
  ["Irish", "Tá grá agam duit"],
  ["Malay", "Saya sayang kamu"],
  ["Turkish", "Seni seviyorum"],
  ["Kurdish (Kurmanji)", "Ez ji te hez dikim"],
  ["Norwegian", "Jeg elsker deg"],
  ["Danish", "Jeg elsker dig"],
  ["Vietnamese", "Anh yêu em"],
  ["Kinyarwanda", "Ndagukunda"],
  ["Mandarin", "我爱你"],
  ["Quechua", "Noqa munakuyki"],
  ["Icelandic", "Ég elska þig"],
  ["Hawaiian", "Aloha wau iā ʻoe"],
  ["Shona", "Ndinokuda"],
  ["Arabic", "أحبك"],
  ["Luxembourgish", "Ech hunn dech gär"],
  ["Venda", "Ndi a ni funa"],
  ["Asturian", "Quiérote"],
  ["Galician", "Quérote"],
  ["Romani", "Kamav tut"],
  ["Urdu", "مجھے تم سے پیار ہے"],
  ["Ojibwe", "Gizaagi'in"],
  ["Welsh", "Dw i’n dy garu di"],
  ["Greenlandic", "Asavakkit"],
  ["Northern Sámi", "Mun ráhkistan du"],
  ["Cherokee", "ᎬᎨᏳᎢ"],
  ["Latin", "Ego te amo"],
  ["Hungarian", "Szeretlek"],
  ["Akan (Twi)", "Medɔ wo"],
  ["Sakha", "Мин эйигин таптыыбын"],
  ["Bemba", "Nalikutemwa"],
  ["Italian", "Ti amo"],
  ["Bulgarian", "Обичам те"],
  ["Nepali", "म तिमीलाई माया गर्छु"],
  ["Albanian", "Të dua"],
  ["Catalan", "T’estimo"],
  ["Ukrainian", "Я тебе кохаю"],
  ["Khmer", "បងស្រឡាញ់អូន"],
  ["Sranan Tongo", "Mi lobi yu"],
  ["French", "Je t’aime"],
  ["Yiddish", "איך האָב דיך ליב"],
  ["Tagalog", "Mahal kita"],
  ["Persian", "دوستت دارم"],
  ["Bashkir", "Мин һине яратам"],
  ["Faroese", "Eg elski teg"],
  ["Fijian", "Au domoni iko"],
  ["Scottish Gaelic", "Tha gaol agam ort"],
  ["Turkmen", "Men seni söýýärin"],
  ["Belarusian", "Я цябе кахаю"],
  ["Afrikaans", "Ek het jou lief"],
  ["Chichewa", "Ndimakukonda"],
  ["Uzbek", "Men seni sevaman"],
  ["Xhosa", "Ndiyakuthanda"],
  ["English", "I love you"],
  ["Greek", "Σε αγαπώ"],
  ["Yup’ik", "Kenkamken"],
  ["Cebuano", "Gihigugma tika"],
  ["Zulu", "Ngiyakuthanda"],
  ["Breton", "Me az kar"],
  ["Russian", "Я тебя люблю"],
  ["Serbian", "Ја те волим"],
  ["Tatar", "Мин сине яратам"],
  ["Gujarati", "હું તને પ્રેમ કરું છું"],
  ["Basque", "Maite zaitut"]
];

// --- 1. Matriz ASCII/numérica optimizada (60 FPS) ---
const butterflyMatrix = [];

function buildButterflyMatrix() {
  const cols = 60;
  const rows = 36;

  for (let r = 0; r < rows; r++) {
    const ny = (r / (rows - 1)) * 2 - 1;
    for (let c = 0; c < cols; c++) {
      const nx = (c / (cols - 1)) * 2 - 1;
      const ax = Math.abs(nx);

      const inBody = ax < 0.065 && Math.abs(ny) < 0.82;
      const upperCurve = Math.sin(Math.max(0, Math.min(1, (ny + 0.95) / 1.15)) * Math.PI);
      const inUpper = ny < 0.16 && ny > -0.92 && ax > 0.05 && ax < 0.96 * upperCurve + 0.08;

      const lowerDx = (ax - 0.34) / 0.36;
      const lowerDy = (ny - 0.42) / 0.44;
      const inLower = ny >= 0.06 && ax > 0.05 && lowerDx * lowerDx + lowerDy * lowerDy <= 1.0;

      if (!inBody && !inUpper && !inLower) continue;

      const radial = Math.min(1, Math.hypot(nx * 1.05, ny * 1.15));
      const isSpine = ax < 0.13 && ny > -0.78 && ny < 0.65;
      const isEdge =
        (inUpper && ax > 0.96 * upperCurve - 0.08) ||
        (inLower && lowerDx * lowerDx + lowerDy * lowerDy > 0.72);

      const wordSlice = "Tiffany";
      const char =
        (r + c) % 3 === 0
          ? wordSlice[(r * 3 + c) % wordSlice.length]
          : DIGITS[(r * 7 + c * 11) % DIGITS.length];

      let color = "#3b82f6";
      let tier = 0;
      if (isSpine) {
        color = "#fef08a";
        tier = 2;
      } else if (isEdge) {
        color = "#f0f9ff";
        tier = 1;
      } else if (radial > 0.62) {
        color = "#67e8f9";
        tier = 1;
      } else if (radial > 0.32) {
        color = "#38bdf8";
      }

      butterflyMatrix.push({
        nx,
        ny,
        ax,
        side: nx >= 0 ? 1 : -1,
        inBody,
        char,
        color,
        tier,
        burstAngle: Math.atan2(ny, nx) + (Math.random() - 0.5) * 0.35,
        burstDist: 140 + Math.random() * 220,
        seed: (r * 13 + c * 17) % 100
      });
    }
  }
}
buildButterflyMatrix();

// --- 2. Capullo 3D giratorio ---
const cocoonCells = [];
function buildCocoon() {
  const rows = 22;
  for (let r = 0; r < rows; r++) {
    const v = (r / (rows - 1)) * 2 - 1;
    const y = v * 80;
    const profile = Math.sin(Math.acos(Math.max(-0.98, Math.min(0.98, v))));
    const cols = Math.max(7, Math.floor(profile * 20));

    for (let c = 0; c < cols; c++) {
      const theta = (c / cols) * Math.PI * 2;
      const rad = 35 * profile + 3;
      const char =
        (r + c) % 4 === 0
          ? PHRASE[(r + c) % PHRASE.length]
          : DIGITS[(r * 5 + c * 3) % DIGITS.length];

      cocoonCells.push({
        x: Math.cos(theta) * rad,
        y,
        z: Math.sin(theta) * rad,
        char: char === " " ? "7" : char
      });
    }
  }
}
buildCocoon();

// --- 3. Estado de vuelo natural, pausa diagonal y salida ---
let bx = viewW / 2;
let by = viewH / 2;
let vx = 0;
let vy = -60;
let targetX = viewW * 0.72;
let targetY = viewH * 0.28;
let heading = 0;
let rollAngle = 0;
let exitAngle = -Math.PI * 0.78;
let flutterSeed = 0;
let flapPhase = 0;

function pickNewTarget() {
  const margin = Math.min(130, viewW * 0.14);
  targetX = margin + Math.random() * Math.max(120, viewW - margin * 2);
  targetY = margin + Math.random() * Math.max(120, viewH - margin * 2);
}

// --- 4. Lluvia de números mientras vuela la mariposa ---
const MAX_RAIN = 170;
const rain = [];
let rainAcc = 0;

function spawnRain(x, y, sc, spreadX = 200) {
  if (rain.length >= MAX_RAIN) rain.shift();
  rain.push({
    x: x + (Math.random() - 0.5) * spreadX * sc,
    y: y + (Math.random() - 0.5) * 60 * sc,
    vx: (Math.random() - 0.5) * 40,
    vy: 110 + Math.random() * 140,
    alpha: 0.9,
    gold: Math.random() < 0.2,
    char: TEXT_POOL[Math.floor(Math.random() * TEXT_POOL.length)]
  });
}

// --- Motor WebGL2 de la flor blanca + azul con pétalos bien definidos sobre fondo negro ---
function createWhiteBlueSparkleRoseEngine(targetCanvas) {
  if (!targetCanvas) return null;
  const W = 1920, H = 1080, L = 16;
  const c = targetCanvas.getContext("2d", { alpha: false });
  if (!c) return null;

  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const smooth = (a, b, t) => {
    const x = clamp01((t - a) / (b - a));
    return x * x * (3 - 2 * x);
  };

  const makeLayer = (w = W, h = H) => {
    const ctx2 = document.createElement("canvas");
    ctx2.width = w;
    ctx2.height = h;
    return ctx2.getContext("2d");
  };

  const surface = `
  uniform float t;
  #define PI 3.14159265
  #define S(a,b,x) smoothstep(a,b,x)
  float openRose(){return S(0.4,9.5,t);}
  float rise(){return S(2.0,9.5,t);}
  float zoomIn(){return S(0.0,7.5,t);}
  float turn(){return -0.65 + 0.14 * min(t, 12.0) + 0.30 * rise();}
  float tilt(){return 0.20 + 0.68 * S(0.8, 8.5, t);}
  vec3 stem(float k){ return vec3(-0.21*sin(k*5.7)+k*0.14, -4.25*k, 0.14*sin(k*6.0)); }
  vec3 petal(float i,float u,float v){
    float f=(i+0.6)/32.0; float seed=i*9.4;
    float b=S(0.5+3.4*(1.0-f), 8.6+2.2*(1.0-f), t);
    float a=i*2.399963 - 0.44*v + 0.08*sin(seed) + u*(1.51-0.65*f+0.13*cos(seed))*(1.05-0.18*v);
    float lip=pow(v,5.0);
    float w=1.0 - 0.39*u*u - 0.038*exp(-u*u*55.0) + 0.035*sin(u*6.0+seed) + 0.012*sin(15.0*u+seed);
    float h=v*w;
    float r=0.025 + (0.03+0.26*f)*v + (0.09+0.40*f)*sin(h*2.6);
    float outR=0.013 + (0.10+1.69*f)*sin(h*1.54) + (0.068+0.7*f)*lip*w*w + 0.22*f*h;
    r=mix(r,outR,b) + 0.11*u*v*(0.22+f) + 0.035*f*lip*sin(11.0*u+seed);
    float y=mix((2.03-0.23*f)*h, (1.59-0.64*f*f)*sin(h*1.65) - (0.055+0.42*f*f)*lip*w, b);
    y+=lip*(0.047*cos(8.0*u+seed) + 0.024*cos(4.0*u+seed) + 0.054*sin(seed))*(0.28+f) + 0.095*u*v;
    return vec3(r*cos(a), y, r*sin(a));
  }
  vec3 leaf(float j,float u,float v){
    float k=0.245+j*0.255; vec3 start=stem(k);
    float side=mod(j,2.0)<0.5?1.0:-1.0;
    float a=0.44-j*0.41 + 0.12*sin(t*0.84+j);
    vec3 dir=vec3(cos(a)*side, 0.0, sin(a)*side);
    float l=(1.58-0.17*j);
    float w=pow(max(sin(v*PI),0.0),0.92)*(0.38-0.048*j)*(1.0+0.023*cos(98.0*v));
    vec3 p=start + dir*l*v + vec3(0.0, 0.57*v + 0.32*sin(3.44*v) + 0.07*v*sin(t+j), 0.0);
    p+=vec3(-sin(a)*0.6, 0.84, cos(a)*0.6)*u*w + vec3(0.0, -0.2, 0.42)*abs(u)*w;
    return p;
  }
  vec3 world(float i,float u,float v){
    if(i<32.0) return petal(i,u,v);
    if(i<33.0) return stem(v) + vec3(0.047*cos(PI*u), 0.0, 0.047*sin(PI*u))*(1.0-0.95*v+0.78*exp(-22.0*v));
    if(i<36.0) return leaf(i-33.0,u,v);
    float a=(i-36.0)*1.256637 + 0.33*u*(1.0-v);
    float r=0.04 + 0.82*v;
    return vec3(cos(a)*r, 0.12*sin(4.0*v) + 0.2*v - 0.29*v*openRose(), sin(a)*r);
  }
  vec3 project(vec3 p){
    float a=turn(), b=tilt();
    vec3 center=vec3(0.0, 0.45 + 0.55*rise(), 0.0);
    p-=center;
    p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
    p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz;
    float width=6.4 - 2.6*zoomIn();
    float d=9.2 - p.z;
    return vec3(p.xy*vec2(0.5625,1.0)*20.0/(width*d), -p.z*0.09);
  }`;

  const vertex = `#version 300 es
  precision highp float; in vec4 data; out vec3 coord; ${surface}
  void main(){ coord=data.xyz; gl_Position=vec4(project(world(data.x,data.y,data.z)),1.0); }`;

  const frag = `#version 300 es
  precision highp float; in vec3 coord; out vec4 outColor; uniform float t;
  void main(){
    float i=floor(coord.x+0.5), u=coord.y, v=coord.z;
    bool isLeaf=i>=32.0;

    float edgeCrease = smoothstep(0.68, 0.99, abs(u));
    float lipRim = smoothstep(0.76, 1.0, v);
    float vein = 0.72 + 0.28 * cos(u * 28.0 + v * 9.0 + i * 1.9);
    float petalShade = 0.55 + 0.45 * sin(i * 2.39996 + v * 2.4);

    float sparkWave = pow(max(0.0, sin(t * 5.2 + i * 2.7 + u * 14.0 + v * 11.0)), 10.0);
    float blueMix = clamp(0.22 + 0.45 * edgeCrease + 0.35 * (1.0 - v) + 0.55 * sparkWave, 0.0, 1.0);

    vec3 whitePetal = vec3(0.96, 0.99, 1.0);
    vec3 bluePetal = vec3(0.09, 0.56, 0.98);
    vec3 petalCol = mix(whitePetal, bluePetal, blueMix) * vein * petalShade;

    float outline = max(edgeCrease * 0.55, lipRim * 0.45);
    petalCol = mix(petalCol, vec3(0.35, 0.85, 1.0), outline * 0.55);

    vec3 leafCol = mix(vec3(0.08, 0.38, 0.68), vec3(0.45, 0.85, 1.0), lipRim) * vein;
    vec3 col = isLeaf ? leafCol : petalCol;
    outColor = vec4(col, 0.98);
  }`;

  const layerGl = document.createElement("canvas");
  layerGl.width = W;
  layerGl.height = H;
  const gl = layerGl.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    preserveDrawingBuffer: true
  });
  if (!gl) return null;

  const mesh = [], indices = [];
  for (let i = 0; i < 41; i++) {
    const base = mesh.length / 4, N = 56, M = 36;
    for (let y = 0; y <= M; y++)
      for (let x = 0; x <= N; x++) {
        mesh.push(i, (x * 2) / N - 1, y / M, 0);
        const k = base + x + y * (N + 1);
        if (y && x) indices.push(k, k - 1, k - N - 1, k - N - 1, k - 1, k - N - 2);
      }
  }

  const prog = gl.createProgram();
  let glOk = true;
  for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, frag]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("WebGL2 shader error:", gl.getShaderInfoLog(sh));
      glOk = false;
    }
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error("WebGL2 program link error:", gl.getProgramInfoLog(prog));
    glOk = false;
  }
  if (!glOk) return null;

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const attr = gl.getAttribLocation(prog, "data");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.STATIC_DRAW);
  const uTime = gl.getUniformLocation(prog, "t");
  gl.enable(gl.DEPTH_TEST);

  const halo = makeLayer(960, 540);
  const small = makeLayer(320, 180);

  const sparkles = Array.from({ length: 48 }, (_, i) => ({
    angle: (i / 48) * Math.PI * 2,
    dist: 0.24 + ((i * 19) % 17) / 68,
    phase: i * 1.37,
    size: 2.2 + (i % 3) * 1.6
  }));

  return {
    duration: L,
    render(t) {
      const rt = Math.min(L, Math.max(0, t));
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform1f(uTime, rt);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);

      // Fondo negro total
      c.fillStyle = "#000000";
      c.fillRect(0, 0, W, H);
      c.drawImage(layerGl, 0, 0);

      halo.clearRect(0, 0, 960, 540);
      halo.drawImage(layerGl, 0, 0, 960, 540);
      small.clearRect(0, 0, 320, 180);
      small.drawImage(halo.canvas, 0, 0, 320, 180);

      c.save();
      c.globalCompositeOperation = "lighter";
      c.filter = "blur(10px)";
      c.globalAlpha = 0.42;
      c.drawImage(halo.canvas, 0, 0, W, H);
      c.filter = "blur(28px)";
      c.globalAlpha = 0.25;
      c.drawImage(small.canvas, 0, 0, W, H);
      c.restore();

      const vis = smooth(0.0, 0.9, rt) * (1 - smooth(L - 1.2, L, rt));
      if (vis > 0.01) {
        c.save();
        c.globalCompositeOperation = "lighter";
        for (const sp of sparkles) {
          const pulse = 0.5 + 0.5 * Math.sin(rt * 5.2 + sp.phase);
          if (pulse < 0.35) continue;
          const sx = W * 0.5 + Math.cos(sp.angle + rt * 0.12) * (W * sp.dist);
          const sy = H * 0.52 + Math.sin(sp.angle + rt * 0.12) * (H * sp.dist);
          c.globalAlpha = vis * pulse * 0.85;
          c.fillStyle = "#38bdf8";
          c.beginPath();
          c.arc(sx, sy, sp.size * (0.7 + pulse), 0, Math.PI * 2);
          c.fill();
        }
        c.restore();

        const ringCount = 36;
        const baseIdx = Math.floor(rt * 10);
        c.save();
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = "700 22px ui-monospace, Menlo, Consolas, monospace";

        for (let i = 0; i < ringCount; i++) {
          const angle = (i / ringCount) * Math.PI * 2 + rt * 0.14;
          const rx = W * 0.5 + Math.cos(angle) * (W * 0.34);
          const ry = H * 0.52 + Math.sin(angle) * (H * 0.34);
          const lang = ROSE_LANGUAGES[(baseIdx + i * 4) % ROSE_LANGUAGES.length];
          c.globalAlpha = vis * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(angle * 2 + rt * 2)));
          c.fillStyle = "#ffffff";
          c.fillText(lang[1], rx, ry);
        }
        c.restore();
      }
    }
  };
}

const roseController = createWhiteBlueSparkleRoseEngine(roseCanvas);

function setCameraTransform(offsetX, offsetY, scale = 1, darkBg = false) {
  const transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
  if (roseCanvas) {
    roseCanvas.style.transform = transform;
    roseCanvas.style.background = darkBg ? "#000000" : "transparent";
  }
  canvas.style.transform = transform;
  canvas.style.background = darkBg ? "#000000" : "transparent";
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  canvas.width = Math.floor(viewW * dpr);
  canvas.height = Math.floor(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  floodBuilt = false;
}
window.addEventListener("resize", resize);

function pointInRect(mx, my, r) {
  return r && mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h;
}

function resetCycle(now = performance.now()) {
  cycleStartTime = now;
  whiteoutAlpha = 0;
  finalScreenAlpha = 0;
  replayBtnRect = null;
  roseCanvas?.classList.remove("is-visible");
  setCameraTransform(0, 0, 1, false);

  bx = viewW / 2;
  by = viewH / 2;
  vx = 0;
  vy = -60;
  heading = 0;
  rollAngle = 0;
  flapPhase = 0;
  floodBuilt = false;
  rain.length = 0;
  rainAcc = 0;
  exitAngle = Math.random() < 0.5 ? -Math.PI * 0.78 : -Math.PI * 0.22;
  pickNewTarget();
}

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  if (pointInRect(mx, my, replayBtnRect)) {
    resetCycle(performance.now());
  }
});

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  canvas.style.cursor = pointInRect(mx, my, replayBtnRect) ? "pointer" : "default";
});

// --- 5. Tiempos de las fases ---
const FLY_DURATION = 6.0;
const HOVER_DURATION = 6.0;
const EXIT_DURATION = 2.4;
const PHASE3_END = 3.8 + 0.6 + FLY_DURATION + HOVER_DURATION + EXIT_DURATION; // 18.8s

const FLOOD_DURATION = 4.6;
const GATHER_DURATION = 2.0;
const HEART_SPIN_DURATION = 8.0;
const HEART_FRONT_HOLD_DURATION = 1.2;
const HEART_FADE_DURATION = 1.8;
const WHITE_FLASH_IN_DURATION = 1.1;
const ROSE_DURATION = roseController ? roseController.duration : 16.0;
const WHITEOUT_DURATION = 3.2; // Desvanecimiento gradual a pantalla blanca tras la flor

const PHASE4_END =
  PHASE3_END +
  FLOOD_DURATION +
  GATHER_DURATION +
  HEART_SPIN_DURATION +
  HEART_FRONT_HOLD_DURATION +
  HEART_FADE_DURATION +
  WHITE_FLASH_IN_DURATION +
  ROSE_DURATION +
  WHITEOUT_DURATION;

const floodColors = ["#38bdf8", "#60a5fa", "#0ea5e9", "#2563eb", "#7dd3fc"];
const floodGlows = ["#0284c7", "#1d4ed8", "#0369a1", "#2563eb", "#0ea5e9"];

function heartParametric(t, scale) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  );
  return {
    x: (x / 16) * scale,
    y: (y / 16) * scale
  };
}

function buildFloodAndHeart() {
  floodItems = [];
  const fontSize = 11;
  ctx.save();
  ctx.font = `700 ${fontSize}px ui-monospace, Menlo, Consolas, monospace`;
  const phraseWidth = ctx.measureText(FLOOD_PHRASE).width;
  ctx.restore();

  const stepX = Math.max(48, phraseWidth - 2);
  const stepY = fontSize + 1;

  const cols = Math.ceil((viewW + stepX) / stepX) + 1;
  const rows = Math.ceil((viewH + stepY) / stepY) + 1;
  const total = cols * rows;

  const fillWindow = Math.max(1.8, FLOOD_DURATION - 0.6);
  const stepTime = fillWindow / Math.max(1, total);

  const heartScale = Math.min(viewW, viewH) * 0.35;

  let seq = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const colorIdx = (r + c) % floodColors.length;
      const frac = seq / Math.max(1, total);
      let t, radial, isRim = false;

      if (frac < 0.34) {
        t = (frac / 0.34) * Math.PI * 2;
        radial = 1.0;
        isRim = true;
      } else {
        const innerFrac = (frac - 0.34) / 0.66;
        t = (innerFrac * 23.0 * Math.PI * 2) % (Math.PI * 2);
        radial = 0.22 + 0.74 * Math.sqrt(innerFrac);
      }

      const hp = heartParametric(t, heartScale * radial);
      const zSign = seq % 2 === 0 ? 1 : -1;
      const hz = zSign * Math.sin(radial * Math.PI) * 52;

      floodItems.push({
        x: -2 + c * stepX,
        y: stepY * 0.5 + r * stepY,
        hx: hp.x,
        hy: hp.y,
        hz,
        color: isRim ? "#93c5fd" : floodColors[colorIdx],
        glow: isRim ? "#2563eb" : floodGlows[colorIdx],
        size: fontSize,
        isRim,
        appearAt: seq * stepTime
      });
      seq++;
    }
  }
  floodBuilt = true;
}

function lerpAngle(a, b, t) {
  const diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  return a + diff * t;
}

function getNaturalFlap(phase, isHovering) {
  if (!isHovering) {
    return 0.16 + 0.92 * Math.pow(Math.abs(Math.sin(phase)), 0.85);
  }
  const cycle = phase % (Math.PI * 2);
  const wave = 0.5 - 0.5 * Math.cos(cycle);
  const pulse = Math.pow(wave, 1.45) * (0.72 + 0.28 * Math.sin(cycle * 2));
  return 0.22 + 0.78 * pulse;
}

function drawButterflySprite(
  x,
  y,
  headingAngle,
  roll,
  flapPhaseVal,
  scaleMult,
  alpha,
  nowSec,
  emergeProgress = 1
) {
  const flapAngle = getNaturalFlap(flapPhaseVal, false);
  const wingScaleX = Math.max(0.18, Math.cos(flapAngle));
  const wingLiftY = Math.sin(flapAngle) * 32;
  const perspectiveX = Math.max(0.32, Math.cos(roll));
  const baseScale = (Math.min(viewW, viewH) / 620) * scaleMult;
  const halfSpanX = 205 * baseScale;
  const halfSpanY = 152 * baseScale;

  // Despliegue progresivo de alas al salir del capullo
  const unfold = Math.max(0.14, Math.min(1, emergeProgress));

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingAngle);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.globalCompositeOperation = "lighter";
  const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, 230 * baseScale);
  aura.addColorStop(0, `rgba(56, 189, 248, ${0.46 * alpha})`);
  aura.addColorStop(0.5, `rgba(37, 99, 235, ${0.24 * alpha})`);
  aura.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, 230 * baseScale, 0, Math.PI * 2);
  ctx.fill();

  const fontSize = Math.max(8, Math.round(11 * baseScale));
  ctx.font = `700 ${fontSize}px ui-monospace, Menlo, Consolas, monospace`;

  for (const cell of butterflyMatrix) {
    let px = cell.nx * halfSpanX * perspectiveX;
    let py = cell.ny * halfSpanY;

    if (!cell.inBody) {
      const wingBias = cell.side > 0 ? 1 - roll * 0.25 : 1 + roll * 0.25;
      px = cell.side * cell.ax * halfSpanX * wingScaleX * unfold * perspectiveX * wingBias;
      py = cell.ny * halfSpanY - (cell.ny < 0 ? cell.ax * wingLiftY : cell.ax * wingLiftY * 0.25);
    }

    const flicker = cell.tier === 0 ? 0.9 : 0.78 + 0.22 * Math.sin(nowSec * 9 + cell.seed);
    ctx.globalAlpha = alpha * flicker;
    ctx.fillStyle = cell.color;
    ctx.fillText(cell.char, px, py);
  }

  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#fef08a";
  for (const side of [-1, 1]) {
    for (let i = 1; i <= 6; i++) {
      const t = i / 6;
      const ax = side * (8 + t * 42 * unfold * baseScale) * perspectiveX;
      const ay = (-0.82 - t * 0.24) * halfSpanY;
      ctx.fillText(i === 6 ? "9" : "I", ax, ay);
    }
  }

  ctx.restore();
}

function drawWhiteoutAndEnding(cx, cy, dt, nowSec, whiteoutProgress, isComplete) {
  whiteoutAlpha = Math.max(0, Math.min(1, whiteoutProgress));

  if (whiteoutAlpha > 0) {
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(255, 255, 255, ${whiteoutAlpha})`;
    ctx.fillRect(-viewW * 2, -viewH * 2, viewW * 5, viewH * 5);
    ctx.restore();
  }

  if (!isComplete) return;

  finalScreenAlpha = Math.min(1, finalScreenAlpha + dt * 1.4);

  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = finalScreenAlpha;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // "te amo" en chiquito arriba
  ctx.fillStyle = "#0284c7";
  ctx.font = "700 13px ui-monospace, Menlo, Consolas, monospace";
  ctx.fillText("te amo", cx, cy - 108);

  // Ráfaga súper rápida de todos los idiomas debajo de "te amo" y arriba de "¿Quedó claro?"
  const fastIdx = Math.floor(nowSec * 0.065) % ROSE_LANGUAGES.length;
  const [, phrase] = ROSE_LANGUAGES[fastIdx];
  ctx.fillStyle = "#1d4ed8";
  ctx.font = "700 26px ui-monospace, Menlo, Consolas, monospace";
  ctx.fillText(phrase, cx, cy - 76);

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 34px ui-monospace, Menlo, Consolas, monospace";
  ctx.fillText("¿Quedó claro?", cx, cy - 12);

  const bW = 136;
  const bH = 36;
  replayBtnRect = { x: cx - bW / 2, y: cy + 46, w: bW, h: bH };

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(replayBtnRect.x, replayBtnRect.y, replayBtnRect.w, replayBtnRect.h);
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(replayBtnRect.x, replayBtnRect.y, replayBtnRect.w, replayBtnRect.h);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 13px ui-monospace, Menlo, Consolas, monospace";
  ctx.fillText("Repetir", cx, replayBtnRect.y + bH / 2 + 0.5);

  ctx.restore();
}

let lastNow = performance.now();

function draw(now) {
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;

  const rawElapsed = Math.max(0, (now - cycleStartTime) / 1000);
  const elapsed = Math.min(PHASE4_END, rawElapsed);
  const isComplete = rawElapsed >= PHASE4_END;
  const cx = viewW / 2;
  const cy = viewH / 2;

  const ft = Math.max(0, elapsed - PHASE3_END);
  const fadeStart = FLOOD_DURATION + GATHER_DURATION + HEART_SPIN_DURATION + HEART_FRONT_HOLD_DURATION;
  const whiteFlashStart = fadeStart + HEART_FADE_DURATION;
  const roseStart = whiteFlashStart + WHITE_FLASH_IN_DURATION;
  const roseEnd = roseStart + ROSE_DURATION;

  const inRoseWindow =
    roseController &&
    elapsed >= PHASE3_END &&
    ft >= roseStart &&
    ft < roseEnd &&
    !isComplete;

  if (inRoseWindow) {
    roseCanvas?.classList.add("is-visible");
    roseController.render(Math.min(ROSE_DURATION, ft - roseStart));
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(-viewW * 2, -viewH * 2, viewW * 5, viewH * 5);
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fillRect(-viewW * 2, -viewH * 2, viewW * 5, viewH * 5);
    ctx.restore();
  } else {
    roseCanvas?.classList.remove("is-visible");
    setCameraTransform(0, 0, 1, false);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle =
      elapsed >= PHASE3_END && elapsed < PHASE3_END + FLOOD_DURATION
        ? "rgba(2, 10, 28, 0.98)"
        : "rgba(2, 6, 16, 0.30)";
    ctx.fillRect(0, 0, viewW, viewH);
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // FASE 1 (0s - 2.3s): "I love u"
  if (elapsed < 2.3) {
    const inAlpha = elapsed < 0.6 ? elapsed / 0.6 : Math.max(0, 1 - (elapsed - 1.5) / 0.8);
    const count = Math.min(PHRASE.length, Math.floor((elapsed / 1.0) * PHRASE.length) + 1);
    ctx.save();
    ctx.globalAlpha = inAlpha;
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "700 42px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText(PHRASE.slice(0, count), cx, cy);
    ctx.restore();
  }

  // FASE 2 (1.5s - 4.55s): Capullo 3D giratorio abriéndose al emerger la mariposa
  if (elapsed >= 1.5 && elapsed < 4.55) {
    const lt = elapsed - 1.5;
    const emergeSplit = Math.max(0, Math.min(1, (elapsed - 3.65) / 0.9));
    const alpha = Math.min(1, lt / 0.6) * (1 - emergeSplit);
    const rotY = lt * 2.8;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    const projected = cocoonCells
      .map((p) => {
        const rx = p.x * cosY - p.z * sinY;
        const rz = p.x * sinY + p.z * cosY;
        const persp = 230 / (230 + rz + 95);
        const spreadX = rx * (1 + emergeSplit * 1.45);
        const spreadY = p.y * (1 - emergeSplit * 0.25);
        return { sx: cx + spreadX * persp * 1.45, sy: cy + spreadY * persp * 1.45, rz, persp, char: p.char };
      })
      .sort((a, b) => b.rz - a.rz);

    ctx.save();
    ctx.globalAlpha = alpha;
    for (const p of projected) {
      const shade = Math.max(0.25, Math.min(1, (p.rz + 50) / 100));
      ctx.font = `700 ${Math.round(11 * p.persp)}px ui-monospace, Menlo, Consolas, monospace`;
      ctx.fillStyle = shade > 0.8 ? "#f0f9ff" : shade > 0.5 ? "#38bdf8" : "#2563eb";
      ctx.fillText(p.char, p.sx, p.sy);
    }
    ctx.restore();
  }

  // FASE 3 (3.8s - 18.8s): Mariposa saliendo del capullo, vuelo, pausa diagonal y salida
  if (elapsed >= 3.8 && elapsed < PHASE3_END) {
    const lt = elapsed - 3.8;
    const stageTime = Math.max(0, lt - 0.6);

    const isFlying = stageTime < FLY_DURATION;
    const isHovering = !isFlying && stageTime < FLY_DURATION + HOVER_DURATION;
    const isExiting = stageTime >= FLY_DURATION + HOVER_DURATION;

    const exitProgress = isExiting
      ? Math.min(1, (stageTime - (FLY_DURATION + HOVER_DURATION)) / EXIT_DURATION)
      : 0;
    const fadeOut = isExiting ? Math.max(0, 1 - Math.pow(exitProgress, 1.4)) : 1;
    const alpha = Math.min(1, lt / 0.5) * fadeOut;

    const emergeProgress = Math.min(1, lt / 1.35);
    const assemble = Math.min(1, lt / 0.85);
    flapPhase += dt * (isFlying ? 6.4 : isExiting ? 8.2 : 3.4);

    if (assemble > 0.55) {
      if (isFlying) {
        flutterSeed += dt * 2.1;
        const dx = targetX - bx;
        const dy = targetY - by;
        const dist = Math.hypot(dx, dy);
        if (dist < 65) pickNewTarget();

        const invDist = 1 / Math.max(1, dist);
        const steerX = dx * invDist * 260;
        const steerY = dy * invDist * 260;
        const swayX = Math.sin(flutterSeed * 1.7) * 55;
        const swayY = Math.cos(flutterSeed * 2.3) * 45 - Math.cos(flapPhase * 2) * 38;

        vx += (steerX + swayX - vx) * Math.min(1, dt * 2.6);
        vy += (steerY + swayY - vy) * Math.min(1, dt * 2.6);

        bx += vx * dt;
        by += vy * dt;

        const desiredHeading = Math.atan2(vy, vx) + Math.PI / 2;
        const prevHeading = heading;
        heading = lerpAngle(heading, desiredHeading, dt * 4.2);
        const turnRate = ((heading - prevHeading + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        rollAngle += (Math.max(-0.95, Math.min(0.95, turnRate * 20)) - rollAngle) * dt * 4.5;
      } else if (isHovering) {
        const hoverT = stageTime - FLY_DURATION;
        const driftX = cx + Math.sin(hoverT * 0.9) * 14;
        const driftY = cy + Math.cos(hoverT * 1.3) * 12;
        bx += (driftX - bx) * Math.min(1, dt * 3.2);
        by += (driftY - by) * Math.min(1, dt * 3.2);
        const diagonalAngle = -0.52 + Math.sin(hoverT * 1.1) * 0.08;
        heading = lerpAngle(heading, diagonalAngle, dt * 3.5);
        rollAngle += (0.28 - rollAngle) * dt * 3.2;
      } else {
        const desiredExitHeading = exitAngle + Math.PI / 2;
        heading = lerpAngle(heading, desiredExitHeading, dt * 4.2);
        rollAngle += (0.15 - rollAngle) * dt * 4.0;
        const exitSpeed = 320 + exitProgress * 580;
        bx += Math.cos(exitAngle) * exitSpeed * dt;
        by += Math.sin(exitAngle) * exitSpeed * dt;
      }
    }

    if (assemble > 0.45 && fadeOut > 0.25) {
      const baseScale = Math.min(viewW, viewH) / 620;
      const rainRate = isFlying ? 52 : isHovering ? 18 : 30;
      rainAcc += dt * rainRate;
      while (rainAcc >= 1) {
        spawnRain(bx, by, baseScale, isFlying ? 200 : 130);
        rainAcc -= 1;
      }
    }

    const scaleEmerge = 0.42 + 0.58 * emergeProgress;
    drawButterflySprite(bx, by, heading, rollAngle, flapPhase, scaleEmerge, alpha, lt, emergeProgress);
  }

  // Lluvia de la mariposa
  if (elapsed < PHASE3_END) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.font = "700 10px ui-monospace, Menlo, Consolas, monospace";
    for (let i = rain.length - 1; i >= 0; i--) {
      const d = rain[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.alpha -= dt * 0.65;
      if (d.alpha <= 0 || d.y > viewH + 20) {
        rain.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = d.alpha * 0.8;
      ctx.fillStyle = d.gold ? "#fde047" : "#38bdf8";
      ctx.fillText(d.char, d.x, d.y);
    }
    ctx.restore();
  }

  let whiteoutProgress = 0;

  // FASE 4: Cascada "te amo tiff" -> Corazón 3D -> Flor blanca+azul -> Desvanecimiento a blanco -> Cierre final
  if (elapsed >= PHASE3_END && elapsed < PHASE4_END) {
    if (!floodBuilt) buildFloodAndHeart();

    const gatherRaw = Math.max(0, Math.min(1, (ft - FLOOD_DURATION) / GATHER_DURATION));
    const gather = gatherRaw * gatherRaw * (3 - 2 * gatherRaw);

    const spinStart = FLOOD_DURATION + GATHER_DURATION;
    const spinEnd = spinStart + HEART_SPIN_DURATION;
    const frontEnd = spinEnd + HEART_FRONT_HOLD_DURATION;

    const heartAlpha =
      ft <= frontEnd
        ? 1
        : Math.max(0, 1 - (ft - frontEnd) / HEART_FADE_DURATION);

    const preRoseWhite =
      ft >= fadeStart && ft < roseStart
        ? Math.sin(Math.min(1, (ft - fadeStart) / (roseStart - fadeStart)) * Math.PI)
        : 0;

    const postRoseWhite =
      ft >= roseEnd
        ? Math.pow(Math.max(0, Math.min(1, (ft - roseEnd) / WHITEOUT_DURATION)), 1.25)
        : 0;

    whiteoutProgress = inRoseWindow ? 0 : Math.max(preRoseWhite, postRoseWhite);

    if (heartAlpha > 0.01) {
      let rotY = 0;
      let tiltX = 0;
      if (ft < spinEnd) {
        const sT = Math.max(0, ft - spinStart);
        rotY = sT * 1.35;
        tiltX = Math.sin(sT * 0.8) * 0.14;
      } else if (ft < frontEnd) {
        const settle = (ft - spinEnd) / HEART_FRONT_HOLD_DURATION;
        const ease = 1 - Math.pow(1 - settle, 3);
        const endSpinRot = HEART_SPIN_DURATION * 1.35;
        const nearestFront = Math.round(endSpinRot / (Math.PI * 2)) * Math.PI * 2;
        rotY = endSpinRot + (nearestFront - endSpinRot) * ease;
        tiltX = Math.sin(HEART_SPIN_DURATION * 0.8) * 0.14 * (1 - ease);
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const pulse = 1 + (gather > 0.85 && ft < spinEnd ? Math.sin((ft - spinStart) * 4.8) * 0.035 : 0);

      ctx.save();
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";

      const drawList = [];
      for (let i = 0; i < floodItems.length; i++) {
        const item = floodItems[i];
        if (ft < item.appearAt) continue;

        const local = ft - item.appearAt;
        const charsShown = Math.min(FLOOD_PHRASE.length, Math.floor(local / 0.01) + 1);

        const x1 = item.hx * pulse;
        const y1 = item.hy * pulse;
        const z1 = item.hz * pulse;

        const rx = x1 * cosY - z1 * sinY;
        const rz1 = x1 * sinY + z1 * cosY;
        const ry = y1 * cosX - rz1 * sinX;
        const rz = y1 * sinX + rz1 * cosX;

        const fov = 440;
        const persp = fov / Math.max(140, fov + rz + 120);
        const targetX = cx + rx * persp;
        const targetY = cy + ry * persp;

        drawList.push({
          drawX: item.x + (targetX - item.x) * gather,
          drawY: item.y + (targetY - item.y) * gather,
          rz: rz * gather,
          size: gather > 0.2 ? Math.max(7, Math.round(9.5 * persp)) : item.size,
          color: item.color,
          glow: item.glow,
          isRim: item.isRim,
          text: gather > 0.15 ? FLOOD_PHRASE : FLOOD_PHRASE.slice(0, charsShown)
        });
      }

      if (gather > 0.1) drawList.sort((a, b) => b.rz - a.rz);

      for (let i = 0; i < drawList.length; i++) {
        const p = drawList[i];
        ctx.font = `700 ${p.size}px ui-monospace, Menlo, Consolas, monospace`;
        const depthBright = gather > 0.15 ? Math.max(0.45, Math.min(1.15, (p.rz + 80) / 130)) : 1;

        ctx.fillStyle = p.glow;
        ctx.globalAlpha = 0.42 * depthBright * heartAlpha;
        ctx.fillText(p.text, p.drawX + 1.2, p.drawY);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(1, (p.isRim ? 1.0 : 0.92) * depthBright * heartAlpha);
        ctx.fillText(p.text, p.drawX, p.drawY);
      }
      ctx.restore();
    }
  }

  drawWhiteoutAndEnding(cx, cy, dt, now, isComplete ? 1 : whiteoutProgress, isComplete);

  requestAnimationFrame(draw);
}

resize();
resetCycle(performance.now());
requestAnimationFrame(draw);