import * as THREE from 'three';
import { DEFAULT_GALLERY_CONFIG } from '../gallery-config.js';
import { MuseumAudio } from './audio.js';
import { PlayerControls } from './controls.js';
import { MuseumArchitecture } from './museum.js';
import { ExhibitManager } from './exhibits.js';
import { CuratorManager } from './curator.js';
import { GachaShopManager } from './shop.js';

class MuseumApp {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.minimapCanvas = document.getElementById('minimap-canvas');
    this.minimapCtx = this.minimapCanvas ? this.minimapCanvas.getContext('2d') : null;

    this.clock = new THREE.Clock();
    this.isHighQuality = true;

    // Bộ đếm FPS thời gian thực
    this.frameCount = 0;
    this.lastFpsUpdate = performance.now();
    this.fpsCounterEl = document.getElementById('fps-counter');

    // Bộ điều tiết vẽ minimap (Throttle)
    this.minimapTimer = 0;

    this.initScene();
    this.initSystems();
    this.initMinimap();
    this.setupEventListeners();
    this.animate();
  }

  initScene() {
    // 1. Tạo Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x140d08);
    this.scene.fog = new THREE.FogExp2(0x140d08, 0.014);

    // 2. Camera góc nhìn thứ nhất (First Person)
    this.camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    this.camera.position.set(0, 1.7, 18);
    this.camera.lookAt(0, 1.7, 0);

    // 3. Renderer SIÊU TỐI ƯU (Đảm bảo 60fps trên mọi máy tính và laptop)
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      precision: "mediump" // Tối ưu shader cho GPU
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    // Chế độ Đồ Họa Cao mặc định: sắc nét hơn (pixelRatio <= 1.5)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // Tone Mapping ACES Filmic
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    // Đổ bóng mềm mại trong chế độ Đồ Họa Cao
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Tạo Environment Map phản chiếu ánh lửa ấm cho kim loại đồng/vàng & gỗ bóng
    this.envMap = this.createWarmEnvMap();
    this.scene.environment = this.envMap;

    this.container.appendChild(this.renderer.domElement);
  }

  createWarmEnvMap() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x2a180d);

    const topLight = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd28a, side: THREE.DoubleSide })
    );
    topLight.position.set(0, 6, 0);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    const warmSide = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 8),
      new THREE.MeshBasicMaterial({ color: 0xd97724, side: THREE.DoubleSide })
    );
    warmSide.position.set(0, 2, -6);
    envScene.add(warmSide);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  initSystems() {
    this.audio = new MuseumAudio();
    this.controls = new PlayerControls(this.camera, this.renderer.domElement, this.audio, this.scene);
    this.architecture = new MuseumArchitecture(this.scene, this.controls);
    this.exhibits = new ExhibitManager(this.scene, this.controls, DEFAULT_GALLERY_CONFIG);
    this.curator = new CuratorManager(this.exhibits, this.controls, this.audio);
    this.shop = new GachaShopManager(this.controls, this.curator, this.architecture, this.audio);
  }

  initMinimap() {
    if (!this.minimapCanvas) return;
    this.minimapCanvas.width = 210;
    this.minimapCanvas.height = 220;

    this.minimapCanvas.style.pointerEvents = 'auto';
    this.minimapCanvas.style.cursor = 'crosshair';

    // Click vào bản đồ để Dịch Chuyển Tức Thời (Nhà Gươl, Shop Gacha & 3 Phòng Chuyên Đề)
    this.minimapCanvas.addEventListener('click', (e) => {
      const rect = this.minimapCanvas.getBoundingClientRect();
      const clickX = (e.clientX - rect.left) * (this.minimapCanvas.width / rect.width);
      const clickY = (e.clientY - rect.top) * (this.minimapCanvas.height / rect.height);

      const w = this.minimapCanvas.width;
      const h = this.minimapCanvas.height;
      const scaleX = (w - 16) / 56; // x: -26..30
      const scaleZ = (h - 16) / 58; // z: -34..24

      const targetWorldX = (clickX - 8) / scaleX - 26;
      const targetWorldZ = (clickY - 8) / scaleZ - 34;

      if (!this.controls.checkCollision(targetWorldX, targetWorldZ)) {
        const lookX = targetWorldX > 16 ? 25.5 : (targetWorldX < -16 ? -21 : 0);
        const lookZ = targetWorldZ < -24 ? -29 : 0;
        this.controls.teleportTo(targetWorldX, targetWorldZ, lookX, lookZ);
        if (this.curator) {
          this.curator.showStarToast(`🎯 Đã dịch chuyển đến tọa độ (${targetWorldX.toFixed(1)}, ${targetWorldZ.toFixed(1)})`);
        }
      }
    });
  }

  drawMinimap() {
    if (!this.minimapCtx) return;
    const ctx = this.minimapCtx;
    const w = this.minimapCanvas.width;
    const h = this.minimapCanvas.height;

    ctx.clearRect(0, 0, w, h);

    const scaleX = (w - 16) / 56;
    const scaleZ = (h - 16) / 58;
    const toMapX = (x) => 8 + (x + 26) * scaleX;
    const toMapZ = (z) => 8 + (z + 34) * scaleZ;

    // Khung Nhà Gươl chính
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(toMapX(-16), toMapZ(-24), 32 * scaleX, 48 * scaleZ);

    // Khung Phòng Shop Gacha bên Đông
    ctx.fillStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.fillRect(toMapX(16), toMapZ(-8), 14 * scaleX, 16 * scaleZ);
    ctx.strokeStyle = '#ffd166';
    ctx.strokeRect(toMapX(16), toMapZ(-8), 14 * scaleX, 16 * scaleZ);

    // 3 Phòng nhỏ chuyên đề: Dệt Zèng (Tây Bắc), Nhạc Cụ (Tây Nam), Ẩm Thực (Bắc)
    ctx.fillStyle = 'rgba(72, 219, 251, 0.1)';
    ctx.strokeStyle = '#48dbfb';
    ctx.fillRect(toMapX(-26), toMapZ(-20), 10 * scaleX, 10 * scaleZ);
    ctx.strokeRect(toMapX(-26), toMapZ(-20), 10 * scaleX, 10 * scaleZ);

    ctx.fillRect(toMapX(-26), toMapZ(10), 10 * scaleX, 10 * scaleZ);
    ctx.strokeRect(toMapX(-26), toMapZ(10), 10 * scaleX, 10 * scaleZ);

    ctx.fillRect(toMapX(-5), toMapZ(-34), 10 * scaleX, 10 * scaleZ);
    ctx.strokeRect(toMapX(-5), toMapZ(-34), 10 * scaleX, 10 * scaleZ);

    // Biểu tượng Trụ Gacha
    ctx.fillStyle = '#ff9f1c';
    ctx.beginPath();
    ctx.arc(toMapX(25.5), toMapZ(0), 4, 0, Math.PI * 2);
    ctx.fill();

    // Tứ trụ cột cái Nhà Gươl
    ctx.fillStyle = '#8b5a2b';
    [[-8, -12], [8, -12], [-8, 12], [8, 12]].forEach(([cx, cz]) => {
      ctx.beginPath();
      ctx.arc(toMapX(cx), toMapZ(cz), 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bếp lửa thiêng trung tâm Nhà Gươl
    ctx.fillStyle = '#ff6b2b';
    ctx.beginPath();
    ctx.arc(toMapX(0), toMapZ(0), 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#48dbfb';
    this.exhibits.frames.forEach(f => {
      ctx.beginPath();
      ctx.arc(toMapX(f.data.position.x), toMapZ(f.data.position.z), 3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#ffd166';
    this.exhibits.pedestals.forEach(p => {
      ctx.beginPath();
      ctx.arc(toMapX(p.data.position.x), toMapZ(p.data.position.z), 4, 0, Math.PI * 2);
      ctx.fill();
    });

    const playerPos = this.controls.getPlayerPosition();
    const px = toMapX(playerPos.x);
    const pz = toMapZ(playerPos.z);

    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    // Tính toán góc nhìn chuẩn xác 100% trên bản đồ 2D (dir.z là trục Y canvas, dir.x là trục X canvas)
    const angle = Math.atan2(dir.z, dir.x);
    const fovHalf = 0.46; // Nửa góc nhìn của nón radar (~53 độ)

    // 1. Nón trường nhìn (FOV Cone) màu đỏ trong suốt
    ctx.fillStyle = 'rgba(255, 71, 87, 0.32)';
    ctx.beginPath();
    ctx.moveTo(px, pz);
    ctx.arc(px, pz, 24, angle - fovHalf, angle + fovHalf);
    ctx.closePath();
    ctx.fill();

    // Viền cạnh nón tầm nhìn
    ctx.strokeStyle = 'rgba(255, 71, 87, 0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Kim chỉ hướng nhìn thẳng phía trước màu trắng sắc nét
    ctx.beginPath();
    ctx.moveTo(px, pz);
    ctx.lineTo(px + Math.cos(angle) * 16, pz + Math.sin(angle) * 16);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. Chấm đỏ vị trí người chơi với viền trắng nổi bật
    ctx.fillStyle = '#ff4757';
    ctx.beginPath();
    ctx.arc(px, pz, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  setupEventListeners() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    this.isStarted = true;

    // Tự động kích hoạt âm thanh ngay khi người dùng chạm hoặc click lần đầu vào trang
    const unlockAudio = () => {
      if (this.audio) this.audio.init();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    // TÍNH NĂNG ĐỈNH CAO: CLICK TRỰC TIẾP LÊN TRANH HOẶC BỤC 3D ĐỂ KHÁM PHÁ
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    this.renderer.domElement.addEventListener('click', (e) => {
      const modalOpen = document.querySelector('.modal-overlay.active');
      if (modalOpen || !this.isStarted) return;

      // Khi con trỏ chuột đang tự do (không bị khóa FPS)
      if (!this.controls.controls.isLocked) {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, this.camera);

        const targets = [];
        this.exhibits.frames.forEach(f => {
          if (f.group) targets.push(...f.group.children);
        });
        this.exhibits.pedestals.forEach(p => {
          if (p.group) targets.push(...p.group.children);
        });

        const intersects = raycaster.intersectObjects(targets, true);
        if (intersects.length > 0) {
          const hit = intersects[0];
          let current = hit.object;
          let foundExhibit = null;
          while (current && !foundExhibit) {
            foundExhibit = this.exhibits.interactiveObjects.find(obj => obj.group === current);
            current = current.parent;
          }

          if (foundExhibit) {
            const dist = this.controls.getPlayerPosition().distanceTo(foundExhibit.position);
            if (dist <= 12.0) {
              this.curator.openInspectModal(foundExhibit);
              return;
            }
          }
        }

        // Nếu click vào sàn hoặc tường trống thì tự động khóa chuột lại để xoay góc nhìn mượt mà
        try {
          this.controls.controls.lock();
        } catch (err) {}
      }
    });

    const helpBtn = document.getElementById('help-toggle-btn');
    const helpModal = document.getElementById('help-modal');
    if (helpBtn && helpModal) {
      helpBtn.addEventListener('click', () => {
        this.controls.controls.unlock();
        helpModal.classList.add('active');
      });
    }

    const fsBtn = document.getElementById('fullscreen-toggle-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => this.toggleFullscreen());
    }

    // Nút chuyển chế độ đồ họa Siêu Mượt / Cao
    const qualityBtn = document.getElementById('quality-toggle-btn');
    if (qualityBtn) {
      qualityBtn.addEventListener('click', () => {
        this.isHighQuality = !this.isHighQuality;
        this.renderer.shadowMap.enabled = this.isHighQuality;
        this.renderer.shadowMap.needsUpdate = true;
        this.renderer.setPixelRatio(this.isHighQuality ? Math.min(window.devicePixelRatio, 1.5) : 0.85);
        this.renderer.toneMappingExposure = this.isHighQuality ? 1.12 : 1.0;
        this.scene.environment = this.isHighQuality ? this.envMap : null;
        if (this.architecture && this.architecture.setQuality) {
          this.architecture.setQuality(this.isHighQuality);
        }
        qualityBtn.innerHTML = this.isHighQuality ? '⚡ <span class="btn-text">Đồ Họa: Cao</span>' : '⚡ <span class="btn-text">Đồ Họa: Siêu Mượt</span>';
        if (this.curator) {
          this.curator.showStarToast(this.isHighQuality
            ? "✨ Đã bật Đồ Họa Cao (Nét HD, Bóng đổ, Hạt lửa & Đèn góc)"
            : "⚡ Đã bật Siêu Mượt (Tắt bóng đổ & hiệu ứng nặng, tối đa FPS)");
        }
      });
    }

    // Nút chuyển Góc Nhìn Thứ 1 / Thứ 3
    const viewBtn = document.getElementById('camera-view-toggle-btn');
    if (viewBtn) {
      viewBtn.addEventListener('click', () => {
        const isTPS = this.controls.toggleThirdPerson();
        if (this.curator) {
          this.curator.showStarToast(isTPS ? "🎥 Đã chuyển sang Góc Nhìn Thứ 3" : "👁️ Đã chuyển sang Góc Nhìn Thứ 1");
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.code === 'KeyF') this.toggleFullscreen();
      if (e.code === 'KeyV') {
        const isTPS = this.controls.toggleThirdPerson();
        if (this.curator) {
          this.curator.showStarToast(isTPS ? "🎥 Đã chuyển sang Góc Nhìn Thứ 3" : "👁️ Đã chuyển sang Góc Nhìn Thứ 1");
        }
      }
    });
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  }

  // Cập nhật tính toán FPS thời gian thực
  updateFPS() {
    this.frameCount++;
    const now = performance.now();
    const elapsed = now - this.lastFpsUpdate;
    if (elapsed >= 500) {
      const currentFps = Math.round((this.frameCount * 1000) / elapsed);
      if (this.fpsCounterEl) {
        this.fpsCounterEl.innerText = `${currentFps} FPS`;
        if (currentFps >= 50) {
          this.fpsCounterEl.className = 'fps-pill fps-green';
        } else if (currentFps >= 30) {
          this.fpsCounterEl.className = 'fps-pill fps-yellow';
        } else {
          this.fpsCounterEl.className = 'fps-pill fps-red';
        }
      }
      this.frameCount = 0;
      this.lastFpsUpdate = now;
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();

    // 1. Tính FPS
    this.updateFPS();

    // 2. Cập nhật di chuyển & va chạm
    this.controls.update(delta);

    // 3. Cập nhật hiệu ứng kiến trúc (Nhẹ nhàng, 0% CPU buffer)
    this.architecture.update(delta);

    // 4. Cập nhật hiện vật xoay
    this.exhibits.update(delta);

    // 5. Cập nhật HUD nhắc nhở
    this.curator.updateHUD();

    // 6. Điều tiết vẽ Mini-map (Tối ưu CPU)
    this.minimapTimer += delta;
    if (this.minimapTimer >= 0.08) {
      this.minimapTimer = 0;
      this.drawMinimap();
    }

    // 7. Render khung cảnh
    this.renderer.render(this.scene, this.camera);
  }
}

function initMuseumApp() {
  if (!window.museum) {
    window.museum = new MuseumApp();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuseumApp);
} else {
  initMuseumApp();
}
