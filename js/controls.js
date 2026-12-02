import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { COTU_COSTUMES, buildCotuCharacterMesh } from './costumes.js';
import { buildCotuSpiritMesh } from './spirits.js';

export class PlayerControls {
  constructor(camera, domElement, museumAudio, scene = null) {
    this.camera = camera;
    this.domElement = domElement;
    this.audio = museumAudio;
    this.scene = scene;
    this.controls = new PointerLockControls(camera, domElement);

    // Chế độ góc nhìn: false = Thứ 1 (FPS), true = Thứ 3 (TPS)
    this.isThirdPerson = false;
    this.thirdPersonDistance = 4.0;
    this.targetThirdPersonDistance = 4.0;
    this.baseFov = 70;
    this.playerPos = new THREE.Vector3(camera.position.x, 0, camera.position.z);
    this.avatarGroup = null;
    this.avatarLimbs = null;
    this.spiritGroup = null;
    this.spiritAnimParts = null;
    this.spiritTime = 0;
    if (this.scene) {
      this.createPlayerAvatar();
    }

    // Trạng thái phím di chuyển
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.isSprinting = false;
    this.sprintToggled = false;
    this.sprintHoldForward = false;

    // Trạng thái nút xoay góc nhìn trên màn hình
    this.turnLeft = false;
    this.turnRight = false;
    this.turnSpeed = 2.2; // rad/s khi dùng nút quay

    // Vật lý & Tốc độ di chuyển
    this.velocity = new THREE.Vector3();
    this.playerHeight = 1.7; // Chiều cao tầm mắt người (1.7m)
    this.playerRadius = 0.42; // Bán kính va chạm tối ưu (không bị kẹt ở góc hẹp)

    this.walkSpeed = 5.2;
    this.sprintSpeed = 12.5;
    this.damping = 12.0; // Ma sát dừng êm tức thì, không bị trơn trượt

    // Hiệu ứng nhấp nhô bước chân (Head Bobbing)
    this.bobTimer = 0;
    this.bobFrequency = 10.5;
    this.bobHeight = 0.035;

    // Giới hạn phòng bảo tàng (32m x 48m)
    this.roomBounds = {
      minX: -15.2,
      maxX: 15.2,
      minZ: -23.2,
      maxZ: 23.2
    };

    // Danh sách hộp va chạm (Cột, Bục, Băng ghế)
    this.colliders = [];

    // Vector dùng lại mỗi frame để tránh cấp phát bộ nhớ thừa (GC)
    this._forward = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._moveDir = new THREE.Vector3();
    this._lookDir = new THREE.Vector3();
    this._targetAnchor = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);

    // Kéo chuột tự do khi không khóa con trỏ (Drag-to-look)
    this.isMouseDown = false;
    this.prevMouseX = 0;
    this.prevMouseY = 0;

    this.setupListeners();
    this.setupOnScreenControls();
  }

  setupListeners() {
    // 1. Sự kiện Pointer Lock
    this.controls.addEventListener('lock', () => {
      const crosshair = document.getElementById('crosshair');
      if (crosshair) crosshair.style.display = 'block';
      if (this.audio) this.audio.init();
    });

    this.controls.addEventListener('unlock', () => {
      const crosshair = document.getElementById('crosshair');
      if (crosshair) crosshair.style.display = 'none';
    });

    // 2. Bắt phím bàn phím (WASD & Mũi tên & Shift)
    const onKeyDown = (event) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          this.moveForward = true;
          this.updateVirtualBtn('btn-mv-up', true);
          break;
        case 'KeyS':
        case 'ArrowDown':
          this.moveBackward = true;
          this.updateVirtualBtn('btn-mv-down', true);
          break;
        case 'KeyA':
        case 'ArrowLeft':
          this.moveLeft = true;
          this.updateVirtualBtn('btn-mv-left', true);
          break;
        case 'KeyD':
        case 'ArrowRight':
          this.moveRight = true;
          this.updateVirtualBtn('btn-mv-right', true);
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          this.isSprinting = true;
          this.updateVirtualBtn('btn-mv-sprint', true);
          break;
      }
    };

    const onKeyUp = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          this.moveForward = false;
          this.updateVirtualBtn('btn-mv-up', false);
          break;
        case 'KeyS':
        case 'ArrowDown':
          this.moveBackward = false;
          this.updateVirtualBtn('btn-mv-down', false);
          break;
        case 'KeyA':
        case 'ArrowLeft':
          this.moveLeft = false;
          this.updateVirtualBtn('btn-mv-left', false);
          break;
        case 'KeyD':
        case 'ArrowRight':
          this.moveRight = false;
          this.updateVirtualBtn('btn-mv-right', false);
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          this.isSprinting = false;
          this.updateVirtualBtn('btn-mv-sprint', false);
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Xóa phím khi mất focus cửa sổ để tránh bị trôi nhân vật
    window.addEventListener('blur', () => {
      this.resetMovementState();
    });

    // 3. Hỗ trợ xoay góc nhìn bằng chuột kéo khi không khóa con trỏ (Drag to look)
    const canvas = this.domElement;
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.controls.isLocked && e.button === 0) {
        this.isMouseDown = true;
        this.prevMouseX = e.clientX;
        this.prevMouseY = e.clientY;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (this.isMouseDown && !this.controls.isLocked) {
        const deltaX = e.clientX - this.prevMouseX;
        const deltaY = e.clientY - this.prevMouseY;
        this.prevMouseX = e.clientX;
        this.prevMouseY = e.clientY;

        // Xoay quanh trục Y thế giới
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.y -= deltaX * 0.0035;
        this.camera.rotation.x = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, this.camera.rotation.x - deltaY * 0.0035));
      }
    });

    window.addEventListener('pointerup', () => {
      this.isMouseDown = false;
    });

    // 4. Zoom camera bằng con lăn chuột (hỗ trợ cả Góc nhìn Thứ 1 và Thứ 3)
    this.domElement.addEventListener('wheel', (e) => {
      const modalOpen = document.querySelector('.modal-overlay.active');
      if (modalOpen) return;
      e.preventDefault();
      this.adjustZoom(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });

    // Phím tắt Zoom: + / - / 0 (đặt lại)
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (document.querySelector('.modal-overlay.active')) return;
      if (e.code === 'Equal' || e.code === 'NumpadAdd') {
        this.adjustZoom(-1);
      } else if (e.code === 'Minus' || e.code === 'NumpadSubtract') {
        this.adjustZoom(1);
      } else if (e.code === 'Digit0' || e.code === 'Numpad0') {
        this.baseFov = 70;
        this.targetThirdPersonDistance = 4.0;
      }
    });
  }

  adjustZoom(direction) {
    // direction < 0: phóng to (zoom in), direction > 0: thu nhỏ (zoom out)
    if (this.isThirdPerson) {
      this.targetThirdPersonDistance = Math.max(1.8, Math.min(7.5, this.targetThirdPersonDistance + direction * 0.55));
    } else {
      this.baseFov = Math.max(28, Math.min(75, this.baseFov + direction * 5));
    }
  }

  // Cập nhật trạng thái hiển thị của nút bấm ảo trên màn hình
  updateVirtualBtn(id, active) {
    const el = document.getElementById(id);
    if (el) {
      if (active) el.classList.add('active');
      else el.classList.remove('active');
    }
  }

  resetMovementState() {
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.isSprinting = false;
    this.sprintToggled = false;
    this.sprintHoldForward = false;
    this.turnLeft = false;
    this.turnRight = false;
    document.querySelectorAll('.virtual-btn').forEach(b => b.classList.remove('active'));
  }

  // ==========================================
  // THIẾT LẬP CỤM NÚT DI CHUYỂN TRÊN MÀN HÌNH (ON-SCREEN CONTROLS)
  // ==========================================
  setupOnScreenControls() {
    const bindBtn = (id, onDown, onUp) => {
      const btn = document.getElementById(id);
      if (!btn) return;

      const start = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.add('active');
        if (this.audio) this.audio.init();
        onDown();
      };

      const end = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.remove('active');
        onUp();
      };

      btn.addEventListener('pointerdown', start);
      btn.addEventListener('pointerup', end);
      btn.addEventListener('pointerleave', end);
      btn.addEventListener('touchstart', start, { passive: false });
      btn.addEventListener('touchend', end, { passive: false });
    };

    // 4 nút di chuyển chính: Tiến - Lùi - Trái - Phải
    bindBtn('btn-mv-up', () => { this.moveForward = true; }, () => { this.moveForward = false; });
    bindBtn('btn-mv-down', () => { this.moveBackward = true; }, () => { this.moveBackward = false; });
    bindBtn('btn-mv-left', () => { this.moveLeft = true; }, () => { this.moveLeft = false; });
    bindBtn('btn-mv-right', () => { this.moveRight = true; }, () => { this.moveRight = false; });

    // 2 nút xoay góc nhìn: Quay Trái - Quay Phải
    bindBtn('btn-rot-left', () => { this.turnLeft = true; }, () => { this.turnLeft = false; });
    bindBtn('btn-rot-right', () => { this.turnRight = true; }, () => { this.turnRight = false; });

    // 2 nút Zoom Camera trên màn hình
    const zoomInBtn = document.getElementById('btn-zoom-in');
    if (zoomInBtn) {
      zoomInBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.adjustZoom(-1);
      });
    }
    const zoomOutBtn = document.getElementById('btn-zoom-out');
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.adjustZoom(1);
      });
    }

    // Nút chạy nhanh (Sprint): Giữ nút sẽ chạy thẳng về phía trước ngay lập tức; bấm nhanh 1 lần sẽ Bật/Tắt chế độ Chạy Nhanh
    const sprintBtn = document.getElementById('btn-mv-sprint');
    if (sprintBtn) {
      let pressStartTime = 0;
      const onSprintDown = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (this.audio) this.audio.init();
        pressStartTime = performance.now();
        this.sprintHoldForward = true;
        sprintBtn.classList.add('active');
      };
      const onSprintUp = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (!this.sprintHoldForward) return;
        this.sprintHoldForward = false;
        const heldMs = performance.now() - pressStartTime;
        if (heldMs < 260) {
          this.sprintToggled = !this.sprintToggled;
        }
        sprintBtn.classList.toggle('active', this.sprintToggled);
        const label = sprintBtn.querySelector('.btn-label');
        if (label) label.textContent = this.sprintToggled ? 'CHẠY: BẬT' : 'CHẠY';
      };
      sprintBtn.addEventListener('pointerdown', onSprintDown);
      sprintBtn.addEventListener('pointerup', onSprintUp);
      sprintBtn.addEventListener('pointerleave', onSprintUp);
      sprintBtn.addEventListener('touchstart', onSprintDown, { passive: false });
      sprintBtn.addEventListener('touchend', onSprintUp, { passive: false });
    }

    // Nút tương tác [E] xem chi tiết
    const interactBtn = document.getElementById('btn-mv-interact');
    if (interactBtn) {
      const triggerInteract = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (this.audio) this.audio.init();
        window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE' }));
      };
      interactBtn.addEventListener('click', triggerInteract);
      interactBtn.addEventListener('pointerdown', triggerInteract);
      interactBtn.addEventListener('touchend', triggerInteract);
    }

    // Nút bật/tắt cụm phím ảo trên thanh điều hướng
    const toggleOsdBtn = document.getElementById('toggle-osd-btn');
    const osdContainer = document.getElementById('on-screen-controls');
    if (toggleOsdBtn && osdContainer) {
      toggleOsdBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = osdContainer.classList.toggle('hidden');
        toggleOsdBtn.innerHTML = isHidden ? '🎮 <span class="btn-text">Hiện Phím Ảo</span>' : '🎮 <span class="btn-text">Ẩn Phím Ảo</span>';
      });
    }
  }

  addCollider(box) {
    this.colliders.push(box);
  }

  isInsideWalkableArea(x, z) {
    const r = this.playerRadius;
    // 1. Chính điện Nhà Gươl (-16..16, -24..24)
    const inMainHall =
      x - r >= this.roomBounds.minX &&
      x + r <= this.roomBounds.maxX &&
      z - r >= this.roomBounds.minZ &&
      z + r <= this.roomBounds.maxZ;

    // 2. Cổng & Phòng Shop Gacha (x: 16..30, z: -8..8)
    const inShopArch = x >= 14.8 && x <= 17.2 && z - r >= -2.1 && z + r <= 2.1;
    const inShopRoom = x - r >= 16.0 && x + r <= 29.3 && z - r >= -7.3 && z + r <= 7.3;

    // 3. Phòng 1: Dệt Thổ Cẩm Dèng (Tây Bắc: x: -26..-16, z: -20..-10)
    const inWeaveArch = x >= -17.2 && x <= -14.8 && z - r >= -16.9 && z + r <= -13.1;
    const inWeaveRoom = x - r >= -25.3 && x + r <= -16.0 && z - r >= -19.3 && z + r <= -10.7;

    // 4. Phòng 2: Nhạc Cụ & Vũ Điệu (Tây Nam: x: -26..-16, z: 10..20)
    const inMusicArch = x >= -17.2 && x <= -14.8 && z - r >= 13.1 && z + r <= 16.9;
    const inMusicRoom = x - r >= -25.3 && x + r <= -16.0 && z - r >= 10.7 && z + r <= 19.3;

    // 5. Phòng 3: Ẩm Thực & Rượu Tà-Vạt (Phía Bắc: x: -5..5, z: -34..-24)
    const inFoodArch = x - r >= -1.9 && x + r <= 1.9 && z >= -25.2 && z <= -22.8;
    const inFoodRoom = x - r >= -4.3 && x + r <= 4.3 && z - r >= -33.3 && z + r <= -24.0;

    return (
      inMainHall ||
      inShopArch || inShopRoom ||
      inWeaveArch || inWeaveRoom ||
      inMusicArch || inMusicRoom ||
      inFoodArch || inFoodRoom
    );
  }

  isInsideCameraArea(x, y, z) {
    if (y < 0.45 || y > 5.85) return false;
    const m = 0.35; // Khoảng hở an toàn tránh near-plane camera xuyên vách
    const inMainHall = x >= -16 + m && x <= 16 - m && z >= -24 + m && z <= 24 - m;
    const inShopArch = x >= 15.2 && x <= 16.8 && z >= -2.0 + m && z <= 2.0 - m && y <= 3.55;
    const inShopRoom = x >= 16 + m && x <= 30 - m && z >= -8 + m && z <= 8 - m;
    const inWeaveArch = x >= -16.8 && x <= -15.2 && z >= -17 + m && z <= -13 - m && y <= 3.55;
    const inWeaveRoom = x >= -26 + m && x <= -16 - m && z >= -20 + m && z <= -10 - m;
    const inMusicArch = x >= -16.8 && x <= -15.2 && z >= 13 + m && z <= 17 - m && y <= 3.55;
    const inMusicRoom = x >= -26 + m && x <= -16 - m && z >= 10 + m && z <= 20 - m;
    const inFoodArch = x >= -2 + m && x <= 2 - m && z >= -24.8 && z <= -23.2 && y <= 3.55;
    const inFoodRoom = x >= -5 + m && x <= 5 - m && z >= -34 + m && z <= -24 - m;

    return (
      inMainHall ||
      inShopArch || inShopRoom ||
      inWeaveArch || inWeaveRoom ||
      inMusicArch || inMusicRoom ||
      inFoodArch || inFoodRoom
    );
  }

  checkCollision(x, z) {
    // 1. Kiểm tra giới hạn Nhà Gươl + Cổng nối + Phòng Shop Gacha
    if (!this.isInsideWalkableArea(x, z)) {
      return true;
    }

    // 2. Kiểm tra vật thể cản trở bên trong (Bục, Cột, Ghế)
    for (const c of this.colliders) {
      if (
        x + this.playerRadius > c.minX &&
        x - this.playerRadius < c.maxX &&
        z + this.playerRadius > c.minZ &&
        z - this.playerRadius < c.maxZ
      ) {
        return true;
      }
    }
    return false;
  }

  getPlayerPosition() {
    return new THREE.Vector3(this.playerPos.x, this.playerHeight, this.playerPos.z);
  }

  toggleThirdPerson() {
    this.isThirdPerson = !this.isThirdPerson;
    if (this.avatarGroup) {
      this.avatarGroup.visible = this.isThirdPerson;
    }
    const btn = document.getElementById('camera-view-toggle-btn');
    if (btn) {
      btn.innerHTML = this.isThirdPerson
        ? '🎥 <span class="btn-text">Góc Nhìn: Thứ 3 [V]</span>'
        : '👁️ <span class="btn-text">Góc Nhìn: Thứ 1 [V]</span>';
    }
    const crosshair = document.getElementById('crosshair');
    if (crosshair && this.isThirdPerson) {
      crosshair.style.display = 'none';
    } else if (crosshair && !this.isThirdPerson && this.controls.isLocked) {
      crosshair.style.display = 'block';
    }
    return this.isThirdPerson;
  }

  createPlayerAvatar(costume = COTU_COSTUMES[0], colorIndex = 0, gender = 'male') {
    if (this.avatarGroup && this.scene) {
      this.scene.remove(this.avatarGroup);
    }
    const { group, limbs } = buildCotuCharacterMesh(costume, colorIndex, gender);
    group.visible = this.isThirdPerson;
    group.position.copy(this.playerPos);
    if (this.scene) {
      this.scene.add(group);
    }
    this.avatarGroup = group;
    this.avatarLimbs = limbs;
  }

  setCostume(costume, colorIndex = 0, gender = 'male') {
    const prevRotY = this.avatarGroup ? this.avatarGroup.rotation.y : 0;
    this.createPlayerAvatar(costume, colorIndex, gender);
    if (this.avatarGroup) {
      this.avatarGroup.rotation.y = prevRotY;
    }
  }

  setSpirit(spirit, colorIndex = 0) {
    if (this.spiritGroup && this.scene) {
      this.scene.remove(this.spiritGroup);
    }
    this.spiritGroup = null;
    this.spiritAnimParts = null;

    if (!spirit || !this.scene) return;
    const { group, animParts } = buildCotuSpiritMesh(spirit, colorIndex);
    group.position.set(this.playerPos.x + 0.65, 1.85, this.playerPos.z);
    this.scene.add(group);
    this.spiritGroup = group;
    this.spiritAnimParts = animParts;
  }

  // ==========================================
  // CẬP NHẬT DI CHUYỂN CHUẨN XÁC THEO HƯỚNG NHÌN CAMERA
  // ==========================================
  update(delta) {
    const modalOpen = document.querySelector('.modal-overlay.active');
    if (modalOpen) return; // Dừng di chuyển khi đang mở bảng thông tin hoặc câu đố

    const dt = Math.min(delta, 0.08);

    // 1. Xử lý nút xoay góc nhìn trên màn hình
    if (this.turnLeft) {
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y += this.turnSpeed * dt;
    }
    if (this.turnRight) {
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y -= this.turnSpeed * dt;
    }

    // 2. Lấy vector hướng nhìn chuẩn xác của Camera trên mặt phẳng XZ
    const forward = this._forward;
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    // Vector vuông góc chỉ sang bên phải: (forward x Up)
    const right = this._right;
    right.crossVectors(forward, this._up).normalize();

    // 3. Tính toán hướng di chuyển mong muốn
    const moveDir = this._moveDir.set(0, 0, 0);

    if (this.moveForward || this.sprintHoldForward) moveDir.add(forward);
    if (this.moveBackward) moveDir.sub(forward);
    if (this.moveRight) moveDir.add(right);
    if (this.moveLeft) moveDir.sub(right);

    // Chuẩn hóa vector nếu nhấn đồng thời 2 phím chéo
    if (moveDir.lengthSq() > 0.001) {
      moveDir.normalize();
    }

    // 4. Gia tốc & Ma sát dừng êm ái
    const sprinting = this.isSprinting || this.sprintToggled || this.sprintHoldForward;
    const targetSpeed = sprinting ? this.sprintSpeed : this.walkSpeed;
    const accel = sprinting ? 90.0 : 65.0;

    if (moveDir.lengthSq() > 0.001) {
      this.velocity.x += moveDir.x * accel * dt;
      this.velocity.z += moveDir.z * accel * dt;
    }

    // Ma sát giảm tốc
    this.velocity.x -= this.velocity.x * this.damping * dt;
    this.velocity.z -= this.velocity.z * this.damping * dt;

    // Giới hạn tốc độ tối đa
    const currentHorizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    if (currentHorizSpeed > targetSpeed) {
      const scale = targetSpeed / currentHorizSpeed;
      this.velocity.x *= scale;
      this.velocity.z *= scale;
    }

    // 5. Thuật toán trượt va chạm mượt mà (Sliding Collision Response) trên vị trí nhân vật
    const oldX = this.playerPos.x;
    const oldZ = this.playerPos.z;

    const deltaX = this.velocity.x * dt;
    const deltaZ = this.velocity.z * dt;

    const targetX = oldX + deltaX;
    const targetZ = oldZ + deltaZ;

    // Kiểm tra trục X độc lập
    if (!this.checkCollision(targetX, oldZ)) {
      this.playerPos.x = targetX;
    } else {
      this.velocity.x = 0; // Trượt theo trục Z
    }

    // Kiểm tra trục Z độc lập
    if (!this.checkCollision(this.playerPos.x, targetZ)) {
      this.playerPos.z = targetZ;
    } else {
      this.velocity.z = 0; // Trượt theo trục X
    }

    // 6. Hiệu ứng nhịp bước chân (Head Bobbing / Limb Swing), Zoom FOV & Âm thanh
    const isActuallyMoving = currentHorizSpeed > 0.4;
    const targetFov = (sprinting && isActuallyMoving) ? Math.min(82, this.baseFov + 7) : this.baseFov;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 10);
      this.camera.updateProjectionMatrix();
    }

    if (this.isThirdPerson && Math.abs(this.thirdPersonDistance - this.targetThirdPersonDistance) > 0.01) {
      this.thirdPersonDistance += (this.targetThirdPersonDistance - this.thirdPersonDistance) * Math.min(1, dt * 10);
    }

    let bobOffset = 0;
    if (isActuallyMoving) {
      const freq = sprinting ? this.bobFrequency * 1.35 : this.bobFrequency;
      this.bobTimer += dt * freq;
      bobOffset = Math.sin(this.bobTimer) * (sprinting ? this.bobHeight * 1.45 : this.bobHeight);

      if (this.audio) {
        this.audio.playFootstep(sprinting);
      }
    } else {
      this.bobTimer = 0;
    }

    // 7. Cập nhật Camera & Nhân vật 3D theo Góc Nhìn Thứ 1 hoặc Thứ 3
    if (this.isThirdPerson) {
      if (this.avatarGroup) {
        this.avatarGroup.position.set(this.playerPos.x, 0, this.playerPos.z);

        // Xoay nhân vật theo hướng di chuyển (hoặc hướng nhìn nếu đứng yên)
        const targetRot = isActuallyMoving
          ? Math.atan2(this.velocity.x, this.velocity.z)
          : Math.atan2(forward.x, forward.z);
        let diff = targetRot - this.avatarGroup.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.avatarGroup.rotation.y += diff * Math.min(1, dt * 12);

        // Hoạt ảnh vung tay chân khi đi bộ
        if (this.avatarLimbs) {
          const swing = isActuallyMoving ? Math.sin(this.bobTimer) * 0.55 : 0;
          this.avatarLimbs.leftLeg.rotation.x = swing;
          this.avatarLimbs.rightLeg.rotation.x = -swing;
          this.avatarLimbs.leftArm.rotation.x = -swing * 0.8;
          this.avatarLimbs.rightArm.rotation.x = swing * 0.8;
        }
      }

      const lookDir = this._lookDir;
      this.camera.getWorldDirection(lookDir);
      const ax = this.playerPos.x;
      const ay = 1.5;
      const az = this.playerPos.z;

      // Dò tia từ nhân vật ra vị trí camera mong muốn, dừng lại trước vách tường nếu bị chắn
      let safeX = ax;
      let safeY = ay;
      let safeZ = az;
      const steps = 24;
      for (let i = 1; i <= steps; i++) {
        const dist = (this.thirdPersonDistance * i) / steps;
        const cx = ax - lookDir.x * dist;
        const cy = ay - lookDir.y * dist;
        const cz = az - lookDir.z * dist;
        if (!this.isInsideCameraArea(cx, cy, cz)) {
          break;
        }
        safeX = cx;
        safeY = cy;
        safeZ = cz;
      }
      this.camera.position.set(safeX, safeY, safeZ);
    } else {
      const targetY = this.playerHeight + bobOffset;
      this.camera.position.x = this.playerPos.x;
      this.camera.position.z = this.playerPos.z;
      this.camera.position.y = isActuallyMoving
        ? targetY
        : this.camera.position.y + (this.playerHeight - this.camera.position.y) * dt * 10;
    }
    // 8. Cập nhật Tinh Linh đồng hành bay lượn bên cạnh người chơi
    if (this.spiritGroup) {
      this.spiritTime += dt;
      const offsetAngle = (this.avatarGroup ? this.avatarGroup.rotation.y : 0) + Math.PI * 0.35;
      const targetSX = this.playerPos.x + Math.sin(offsetAngle) * 0.72;
      const targetSZ = this.playerPos.z + Math.cos(offsetAngle) * 0.72;
      const targetSY = 1.75 + Math.sin(this.spiritTime * 2.8) * 0.14;

      this.spiritGroup.position.x += (targetSX - this.spiritGroup.position.x) * Math.min(1, dt * 6);
      this.spiritGroup.position.z += (targetSZ - this.spiritGroup.position.z) * Math.min(1, dt * 6);
      this.spiritGroup.position.y += (targetSY - this.spiritGroup.position.y) * Math.min(1, dt * 8);
      this.spiritGroup.rotation.y += dt * 1.2;

      if (this.spiritAnimParts) {
        if (this.spiritAnimParts.leftWing && this.spiritAnimParts.rightWing) {
          const flap = Math.sin(this.spiritTime * 11) * 0.45;
          this.spiritAnimParts.leftWing.rotation.z = flap;
          this.spiritAnimParts.rightWing.rotation.z = -flap;
        }
        if (this.spiritAnimParts.orbitRing) {
          this.spiritAnimParts.orbitRing.rotation.z += dt * 1.8;
        }
      }
    }
  }

  // Dịch chuyển tức thời đến tọa độ chỉ định
  teleportTo(x, z, lookAtX = 0, lookAtZ = 0) {
    this.playerPos.set(x, 0, z);
    this.camera.position.set(x, this.playerHeight, z);
    this.camera.lookAt(lookAtX, this.playerHeight, lookAtZ);
    this.velocity.set(0, 0, 0);
  }
}
