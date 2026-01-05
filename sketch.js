let ketukanSFX;
let objects = [];
let currentShape = 'box';

function preload() {
  // Memuat audio 'ketukan.mp3'
  soundFormats('mp3', 'ogg');
  ketukanSFX = loadSound('ketukan.mp3'); 
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
}

function draw() {
  background(15); 

  // --- VISUAL POLISH: Pencahayaan ---
  ambientLight(80); 
  pointLight(255, 255, 255, 0, -200, 200); 
  directionalLight(100, 150, 255, 1, 1, -1); 

  for (let obj of objects) {
    push();
    translate(obj.x, obj.y, obj.z);
    
    // --- ANIMASI MELAYANG ---
    let hover = sin(frameCount * 0.05 + obj.offset) * 12;
    translate(0, hover, 0);
    
    rotateX(frameCount * 0.01);
    rotateY(frameCount * 0.02);

    // --- VISUAL POLISH: Specular Material ---
    specularMaterial(obj.color);
    shininess(150); 
    
    noStroke();
    if (obj.type === 'box') {
      box(55);
    } else {
      sphere(38);
    }
    pop();
  }
}

function mousePressed() {
  // Memastikan klik bukan pada area tombol UI (biasanya bagian bawah)
  if (mouseY < height - 100) {
    
    // Perbaikan Audio: Gunakan stop() sebelum play() untuk mencegah tumpang tindih (lag)
    if (ketukanSFX.isLoaded()) {
      ketukanSFX.stop(); 
      ketukanSFX.play();
    }

    // Menambah objek baru
    objects.push({
      x: mouseX - width / 2,
      y: mouseY - height / 2,
      z: 0,
      type: currentShape,
      offset: random(100),
      color: color(random(100, 200), random(150, 255), 255) 
    });
  }
}

// Fungsi kontrol UI - Ganti bentuk
function setCurrentShape(shape) {
  currentShape = shape;
  
  // Mengatur kelas aktif pada tombol agar visual sinkron
  document.querySelectorAll('.control-btn').forEach(btn => btn.classList.remove('active'));
  if(shape === 'box') document.getElementById('btn-box').classList.add('active');
  if(shape === 'sphere') document.getElementById('btn-sphere').classList.add('active');
}

// Perbaikan fungsi Clear (Nama disesuaikan dengan HTML)
function clearObjects() {
  objects = [];
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}