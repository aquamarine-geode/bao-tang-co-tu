import * as THREE from 'three';
import { TextureGenerator } from './textures.js';
import { COTU_COSTUMES, buildCotuCharacterMesh } from './costumes.js';
import { COTU_SPIRITS, buildCotuSpiritMesh } from './spirits.js';

export class MuseumArchitecture {
  constructor(scene, playerControls) {
    this.scene = scene;
    this.controls = playerControls;
    this.dustParticles = null;
    this.emberParticles = null;
    this.hearthLight = null;
    this.flameMeshes = [];
    this.gachaOrb = null;
    this.spiritGachaOrb = null;
    this.cornerLights = [];
    this.gachaStationPos = new THREE.Vector3(25.5, 1.7, -2.5);
    this.spiritGachaStationPos = new THREE.Vector3(25.5, 1.7, 2.5);
    this.elapsedTime = 0;

    // Kích thước Nhà Gươl: Rộng 32m, Dài 48m, Vách cao 6.2m, Đỉnh mái mai rùa cao 14.5m
    this.dimensions = {
      width: 32,
      length: 48,
      eaveHeight: 6.2,
      ridgeHeight: 14.5
    };

    this.materials = {};
    this.initMaterials();
    this.buildStructure();
    this.setupLighting();
    this.setupAtmosphere();
  }

  initMaterials() {
    // 1. Sàn ván gỗ lim / kiền kiền Nhà Gươl
    const floorCanvas = TextureGenerator.createPlankFloorTexture(1024, 1024);
    const floorTex = new THREE.CanvasTexture(floorCanvas);
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(6, 10);

    this.materials.floor = new THREE.MeshStandardMaterial({
      map: floorTex,
      bumpMap: floorTex,
      bumpScale: 0.035,
      roughness: 0.58,
      metalness: 0.1
    });

    // 2. Vách phên tre nứa đan
    const bambooCanvas = TextureGenerator.createBambooWallTexture(512, 512);
    const bambooTex = new THREE.CanvasTexture(bambooCanvas);
    bambooTex.wrapS = THREE.RepeatWrapping;
    bambooTex.wrapT = THREE.RepeatWrapping;
    bambooTex.repeat.set(14, 3);

    this.materials.bambooWall = new THREE.MeshStandardMaterial({
      map: bambooTex,
      bumpMap: bambooTex,
      bumpScale: 0.05,
      roughness: 0.82,
      metalness: 0.03
    });

    // 3. Mái lá nón / lá cọ hình mai rùa
    const thatchCanvas = TextureGenerator.createThatchRoofTexture(512, 512);
    const thatchTex = new THREE.CanvasTexture(thatchCanvas);
    thatchTex.wrapS = THREE.RepeatWrapping;
    thatchTex.wrapT = THREE.RepeatWrapping;
    thatchTex.repeat.set(10, 6);

    this.materials.thatch = new THREE.MeshStandardMaterial({
      map: thatchTex,
      bumpMap: thatchTex,
      bumpScale: 0.07,
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide
    });

    // 4. Gỗ lim / gỗ dổi Trường Sơn (Cột, xà, kèo, ván lam)
    const woodCanvas = TextureGenerator.createWoodTexture(512, 512);
    const woodTex = new THREE.CanvasTexture(woodCanvas);
    woodTex.wrapS = THREE.RepeatWrapping;
    woodTex.wrapT = THREE.RepeatWrapping;
    woodTex.repeat.set(2, 4);
    this.materials.wood = new THREE.MeshStandardMaterial({
      map: woodTex,
      bumpMap: woodTex,
      bumpScale: 0.03,
      roughness: 0.58,
      metalness: 0.08
    });

    // Gỗ sẫm hơn cho ván lam chân tường và xà nóc
    this.materials.darkWood = new THREE.MeshStandardMaterial({
      color: 0x22150d,
      roughness: 0.7,
      metalness: 0.05
    });

    // 5. Tre nứa vàng cho rui mè và đèn lồng
    this.materials.bambooPole = new THREE.MeshStandardMaterial({
      color: 0x8b673c,
      roughness: 0.58,
      metalness: 0.05
    });

    // 6. Đồng hun / Đá tảng chân cột
    this.materials.stone = new THREE.MeshStandardMaterial({
      color: 0x45403b,
      roughness: 0.88,
      metalness: 0.05
    });

    this.materials.brass = new THREE.MeshStandardMaterial({
      color: 0xc49b45,
      roughness: 0.35,
      metalness: 0.82
    });

    // 7. Sừng trâu điêu khắc (ngà sẫm bóng)
    this.materials.horn = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.32,
      metalness: 0.12
    });

    // 8. Dải hoa văn thổ cẩm Cơ Tu (Đỏ - Đen - Trắng - Vàng)
    const cotuCanvas = TextureGenerator.createCotuPatternTexture(512, 512);
    const cotuTex = new THREE.CanvasTexture(cotuCanvas);
    cotuTex.wrapS = THREE.RepeatWrapping;
    cotuTex.wrapT = THREE.RepeatWrapping;
    cotuTex.repeat.set(12, 1);
    this.materials.cotuBand = new THREE.MeshStandardMaterial({
      map: cotuTex,
      roughness: 0.6,
      metalness: 0.05
    });
  }

  buildStructure() {
    const { width, length, eaveHeight, ridgeHeight } = this.dimensions;
    const halfW = width / 2;
    const halfL = length / 2;

    // --- 1. SÀN VÁN GỖ NHÀ GƯƠL ---
    const floorGeo = new THREE.PlaneGeometry(width, length);
    const floorMesh = new THREE.Mesh(floorGeo, this.materials.floor);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    this.scene.add(floorMesh);

    // --- 2. VÁCH PHÊN TRE NỨA & LAM GỖ 4 MẶT ---
    // Vách Bắc (z = -24) chia làm 2 đoạn, chừa cổng x ∈ [-2, 2] sang Phòng Ẩm Thực
    const northSegW = (width - 4.0) / 2;
    this.createGuolWall(northSegW, eaveHeight, -(2.0 + northSegW / 2), -halfL, 0);
    this.createGuolWall(northSegW, eaveHeight, 2.0 + northSegW / 2, -halfL, 0);
    this.buildRoomArchway(0, -halfL, Math.PI / 2, eaveHeight, 4.0, 'ẨM THỰC & RƯỢU TÀ-VẠT', 'Cơm lam, cá niêng & ché rượu cần');

    // Vách Nam (z = +24)
    this.createGuolWall(width, eaveHeight, 0, halfL, Math.PI);

    // Vách Tây (x = -16) chia 3 đoạn, chừa cổng tại z = -15 (Dệt Zèng) và z = +15 (Nhạc Cụ & Vũ Điệu)
    // Đoạn 1: -24..-17 (7m), Đoạn 2: -13..13 (26m), Đoạn 3: 17..24 (7m)
    this.createGuolWall(7, eaveHeight, -halfW, -20.5, Math.PI / 2);
    this.createGuolWall(26, eaveHeight, -halfW, 0, Math.PI / 2);
    this.createGuolWall(7, eaveHeight, -halfW, 20.5, Math.PI / 2);
    this.buildRoomArchway(-halfW, -15, 0, eaveHeight, 4.0, 'NGHỀ DỆT THỔ CẨM DÈNG', 'Khung dệt cổ & hoa văn hạt cườm');
    this.buildRoomArchway(-halfW, 15, 0, eaveHeight, 4.0, 'NHẠC CỤ & TÂN TUNG DA DĂ', 'Cồng chiêng, trống Tu-vơ & khèn bè');

    // Vách Đông chia làm 2 đoạn Bắc & Nam, chừa lối vào z ∈ [-2.2, 2.2] sang Phòng Shop Gacha
    const sideSegLen = (length - 4.4) / 2;
    this.createGuolWall(sideSegLen, eaveHeight, halfW, -(2.2 + sideSegLen / 2), -Math.PI / 2);
    this.createGuolWall(sideSegLen, eaveHeight, halfW, 2.2 + sideSegLen / 2, -Math.PI / 2);
    this.buildShopArchway(halfW, eaveHeight);

    // Cột quân (cột vách) chạy dọc chu vi nhà Gươl (tránh vị trí khung tranh)
    this.buildPerimeterPosts(width, length, eaveHeight);

    // Cửa chính truyền thống Nhà Gươl ở vách Nam (phía sau người chơi khi mới vào)
    this.buildTraditionalEntrance(0, halfL - 0.12);

    // --- 2B. PHÒNG SHOP GACHA TRANG PHỤC CƠ TU (x: 16..30, z: -8..8) ---
    this.buildGachaShopRoom(halfW, eaveHeight);

    // --- 2C. 3 PHÒNG NHỎ CHUYÊN ĐỀ VĂN HÓA CƠ TU ---
    this.buildWeavingRoom(-halfW, -15, eaveHeight);
    this.buildMusicRoom(-halfW, 15, eaveHeight);
    this.buildCuisineRoom(0, -halfL, eaveHeight);

    // --- 3. MÁI LÁ HÌNH MAI RÙA & HỆ KÈO GỖ NHÀ GƯƠL ---
    this.buildGuolRoof(width, length, eaveHeight, ridgeHeight);

    // --- 4. TỨ TRỤ CỘT CÁI ĐIÊU KHẮC SỪNG TRÂU ---
    const mainPillars = [
      { x: -8, z: -12 },
      { x: 8, z: -12 },
      { x: -8, z: 12 },
      { x: 8, z: 12 }
    ];
    mainPillars.forEach(pos => this.createGuolPillar(pos.x, pos.z, eaveHeight + 4.4));

    // --- 5. BẾP LỬA THIÊNG TRUNG TÂM NHÀ GƯƠL ---
    this.createSacredHearth(0, 0);

    // --- 6. BĂNG GHẾ GỖ NGUYÊN KHỐI CƠ TU ---
    this.createWoodBench(0, -6.5, 0);
    this.createWoodBench(0, 6.5, 0);

    // --- 7. CỤM CHÉ RƯỢU CẦN & TRE NỨA GÓC NHÀ ---
    this.createCornerDecor(-halfW + 2.1, -halfL + 2.1);
    this.createCornerDecor(halfW - 2.1, -halfL + 2.1);
    this.createCornerDecor(-halfW + 2.1, halfL - 2.1);
    this.createCornerDecor(halfW - 2.1, halfL - 2.1);

    // --- 8. ĐÈN LỒNG TRE NỨA TREO XÀ NGANG ---
    this.buildHangingLanterns(eaveHeight);
  }

  createGuolWall(w, h, x, z, rotY) {
    const wallGroup = new THREE.Group();

    // Vách phên tre nứa phía trên (từ 1.35m đến eaveHeight)
    const upperH = h - 1.35;
    const upperWall = new THREE.Mesh(
      new THREE.PlaneGeometry(w, upperH),
      this.materials.bambooWall
    );
    upperWall.position.y = 1.35 + upperH / 2;
    upperWall.receiveShadow = true;
    wallGroup.add(upperWall);

    // Ván lam gỗ lim phía dưới (0m đến 1.35m)
    const lowerWall = new THREE.Mesh(
      new THREE.BoxGeometry(w, 1.35, 0.14),
      this.materials.darkWood
    );
    lowerWall.position.set(0, 1.35 / 2, -0.05);
    lowerWall.receiveShadow = true;
    wallGroup.add(lowerWall);

    // Dải hoa văn thổ cẩm Cơ Tu chạy ngang vách
    const frieze = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.28, 0.18),
      this.materials.cotuBand
    );
    frieze.position.set(0, 1.35, -0.04);
    wallGroup.add(frieze);

    // Dải chân vách thổ cẩm
    const baseboard = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.22, 0.18),
      this.materials.cotuBand
    );
    baseboard.position.set(0, 0.11, -0.04);
    wallGroup.add(baseboard);

    // Xà ngang đầu vách
    const topBeam = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.28, 0.24),
      this.materials.wood
    );
    topBeam.position.set(0, h, 0);
    wallGroup.add(topBeam);

    wallGroup.position.set(x, 0, z);
    wallGroup.rotation.y = rotY;
    this.scene.add(wallGroup);
  }

  buildPerimeterPosts(w, l, h) {
    const halfW = w / 2;
    const halfL = l / 2;
    const postGeo = new THREE.CylinderGeometry(0.18, 0.22, h, 10);

    // Cột vách Đông & Tây (tránh z = -6, +6 nơi treo tranh và z = 0 bên Đông là cổng vào Shop)
    [-18, -12, 0, 12, 18].forEach(z => {
      [-halfW + 0.18, halfW - 0.18].forEach(x => {
        if (x > 0 && z === 0) return;
        const post = new THREE.Mesh(postGeo, this.materials.wood);
        post.position.set(x, h / 2, z);
        post.castShadow = true;
        this.scene.add(post);
      });
    });

    // Cột vách Bắc & Nam (tránh x = -6, +6 nơi treo tranh và x = 0 là cổng phòng)
    [-12, 0, 12].forEach(x => {
      [-halfL + 0.18, halfL - 0.18].forEach(z => {
        if (x === 0) return; // Chừa cổng Bắc sang phòng Ẩm thực & cửa chính phía Nam
        const post = new THREE.Mesh(postGeo, this.materials.wood);
        post.position.set(x, h / 2, z);
        post.castShadow = true;
        this.scene.add(post);
      });
    });
  }

  buildTraditionalEntrance(x, z) {
    const doorGroup = new THREE.Group();

    // Khung cửa gỗ chạm khắc
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.6, 0.3), this.materials.wood);
    frameL.position.set(-1.35, 1.8, 0);
    doorGroup.add(frameL);

    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.6, 0.3), this.materials.wood);
    frameR.position.set(1.35, 1.8, 0);
    doorGroup.add(frameR);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, 0.35), this.materials.wood);
    lintel.position.set(0, 3.65, 0);
    doorGroup.add(lintel);

    // Cánh cửa gỗ ghép ván đóng hờ
    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(2.44, 3.45, 0.12), this.materials.darkWood);
    doorPanel.position.set(0, 1.72, 0.02);
    doorGroup.add(doorPanel);

    // Dải thổ cẩm trang trí trên cửa
    const doorBand = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.35, 0.16), this.materials.cotuBand);
    doorBand.position.set(0, 2.8, 0.02);
    doorGroup.add(doorBand);

    // Cặp sừng trâu biểu tượng trên thanh ngang cửa
    this.addBuffaloHorns(doorGroup, 0, 3.95, -0.15, 0.75, Math.PI);

    doorGroup.position.set(x, 0, z);
    this.scene.add(doorGroup);
  }

  buildGuolRoof(w, l, eaveH, ridgeH) {
    const roofGroup = new THREE.Group();
    const halfW = w / 2;
    const halfL = l / 2;
    const ridgeLen = l - 14; // Mái thu hồi hình mai rùa ở 2 đầu Bắc - Nam
    const halfRidgeL = ridgeLen / 2;

    // 1. Mái lá chính 2 bên Đông - Tây (uốn cong nhẹ kiểu mai rùa)
    const slopeRise = ridgeH - eaveH;
    const slopeRun = halfW;
    const slopeLen = Math.hypot(slopeRise, slopeRun) + 0.6;
    const slopeAngle = Math.atan2(slopeRise, slopeRun);

    const westRoof = new THREE.Mesh(
      new THREE.PlaneGeometry(l, slopeLen),
      this.materials.thatch
    );
    westRoof.position.set(-halfW / 2, eaveH + slopeRise / 2, 0);
    westRoof.rotation.order = 'YXZ';
    westRoof.rotation.y = Math.PI / 2;
    westRoof.rotation.x = Math.PI / 2 - slopeAngle;
    roofGroup.add(westRoof);

    const eastRoof = new THREE.Mesh(
      new THREE.PlaneGeometry(l, slopeLen),
      this.materials.thatch
    );
    eastRoof.position.set(halfW / 2, eaveH + slopeRise / 2, 0);
    eastRoof.rotation.order = 'YXZ';
    eastRoof.rotation.y = -Math.PI / 2;
    eastRoof.rotation.x = Math.PI / 2 - slopeAngle;
    roofGroup.add(eastRoof);

    // 2. Hai đầu hồi khum tròn hình mai rùa (Bắc & Nam)
    const gableSlopeRun = halfL - halfRidgeL;
    const gableSlopeLen = Math.hypot(slopeRise, gableSlopeRun) + 1.0;
    const gableAngle = Math.atan2(slopeRise, gableSlopeRun);

    const northGable = new THREE.Mesh(
      new THREE.PlaneGeometry(w + 2, gableSlopeLen),
      this.materials.thatch
    );
    northGable.position.set(0, eaveH + slopeRise / 2, -(halfL + halfRidgeL) / 2);
    northGable.rotation.x = Math.PI / 2 - gableAngle;
    roofGroup.add(northGable);

    const southGable = new THREE.Mesh(
      new THREE.PlaneGeometry(w + 2, gableSlopeLen),
      this.materials.thatch
    );
    southGable.position.set(0, eaveH + slopeRise / 2, (halfL + halfRidgeL) / 2);
    southGable.rotation.y = Math.PI;
    southGable.rotation.x = Math.PI / 2 - gableAngle;
    roofGroup.add(southGable);

    // 3. Đòn nóc chính (Ridge Beam)
    const ridgeBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, ridgeLen + 2, 12),
      this.materials.wood
    );
    ridgeBeam.rotation.x = Math.PI / 2;
    ridgeBeam.position.set(0, ridgeH - 0.15, 0);
    roofGroup.add(ridgeBeam);

    // 4. Hệ vì kèo gỗ, xà ngang & trụ nóc
    const trussZPositions = [-18, -12, -6, 0, 6, 12, 18];
    trussZPositions.forEach(z => {
      // Xà ngang (Tie beam)
      const tieBeam = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.28, 0.26),
        this.materials.wood
      );
      tieBeam.position.set(0, eaveH, z);
      tieBeam.castShadow = true;
      roofGroup.add(tieBeam);

      // Xà phụ tầng trên (Collar beam)
      const upperBeamW = w * 0.48;
      const upperBeam = new THREE.Mesh(
        new THREE.BoxGeometry(upperBeamW, 0.22, 0.22),
        this.materials.wood
      );
      upperBeam.position.set(0, eaveH + slopeRise * 0.52, z);
      roofGroup.add(upperBeam);

      // Trụ nóc (King post)
      const kingPostH = slopeRise * 0.48;
      const kingPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.14, kingPostH, 8),
        this.materials.wood
      );
      kingPost.position.set(0, eaveH + slopeRise * 0.52 + kingPostH / 2, z);
      roofGroup.add(kingPost);

      // Hai thanh kèo chéo (Rafters)
      const rafterGeo = new THREE.BoxGeometry(0.18, slopeLen - 0.4, 0.18);
      const leftRafter = new THREE.Mesh(rafterGeo, this.materials.wood);
      leftRafter.position.set(-halfW / 2, eaveH + slopeRise / 2 - 0.18, z);
      leftRafter.rotation.z = -(Math.PI / 2 - slopeAngle);
      roofGroup.add(leftRafter);

      const rightRafter = new THREE.Mesh(rafterGeo, this.materials.wood);
      rightRafter.position.set(halfW / 2, eaveH + slopeRise / 2 - 0.18, z);
      rightRafter.rotation.z = Math.PI / 2 - slopeAngle;
      roofGroup.add(rightRafter);
    });

    // 5. Hệ rui mè tre nứa chạy dọc mái
    [0.25, 0.5, 0.75].forEach(t => {
      const px = halfW * (1 - t);
      const py = eaveH + slopeRise * t - 0.12;
      const purlinGeo = new THREE.CylinderGeometry(0.07, 0.07, l - 2, 8);

      const pWest = new THREE.Mesh(purlinGeo, this.materials.bambooPole);
      pWest.rotation.x = Math.PI / 2;
      pWest.position.set(-px, py, 0);
      roofGroup.add(pWest);

      const pEast = new THREE.Mesh(purlinGeo, this.materials.bambooPole);
      pEast.rotation.x = Math.PI / 2;
      pEast.position.set(px, py, 0);
      roofGroup.add(pEast);
    });

    this.scene.add(roofGroup);
  }

  createGuolPillar(x, z, h) {
    const colGroup = new THREE.Group();
    const radiusTop = 0.56;
    const radiusBottom = 0.68;

    // Đá tảng kê chân cột
    const stonePlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusBottom + 0.14, radiusBottom + 0.22, 0.35, 16),
      this.materials.stone
    );
    stonePlinth.position.y = 0.175;
    stonePlinth.receiveShadow = true;
    colGroup.add(stonePlinth);

    // Thân cột tròn gỗ lim nguyên khối
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusTop, radiusBottom, h, 20),
      this.materials.wood
    );
    trunk.position.y = h / 2 + 0.25;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    colGroup.add(trunk);

    // Đai hoa văn thổ cẩm Cơ Tu quấn quanh thân cột (tầm mắt 2.8m)
    const cotuBand = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusTop + 0.05, radiusTop + 0.06, 0.75, 20),
      this.materials.cotuBand
    );
    cotuBand.position.y = 2.8;
    colGroup.add(cotuBand);

    // Đai gỗ chạm khắc trên và dưới dải thổ cẩm
    const ringGeo = new THREE.TorusGeometry(radiusTop + 0.05, 0.045, 8, 24);
    const ringTop = new THREE.Mesh(ringGeo, this.materials.darkWood);
    ringTop.rotation.x = Math.PI / 2;
    ringTop.position.y = 3.2;
    colGroup.add(ringTop);

    const ringBot = new THREE.Mesh(ringGeo, this.materials.darkWood);
    ringBot.rotation.x = Math.PI / 2;
    ringBot.position.y = 2.4;
    colGroup.add(ringBot);

    // Gắn cặp sừng trâu hướng vào trung tâm nhà Gươl
    const inwardAngle = Math.atan2(-x, -z);
    this.addBuffaloHorns(colGroup, 0, 4.3, 0, 1.0, inwardAngle);

    // Khiên gỗ thổ cẩm & cặp giáo chéo trang trí trên Cột Cái
    const shieldGroup = new THREE.Group();
    const shield = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.06, 16),
      this.materials.cotuBand
    );
    shield.rotation.x = Math.PI / 2;
    shield.position.z = radiusTop + 0.04;
    shieldGroup.add(shield);

    const shieldBoss = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), this.materials.brass);
    shieldBoss.position.z = radiusTop + 0.07;
    shieldGroup.add(shieldBoss);

    [-0.45, 0.45].forEach(ang => {
      const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.65, 8), this.materials.bambooPole);
      spear.position.z = radiusTop + 0.02;
      spear.rotation.z = ang;
      shieldGroup.add(spear);
    });

    shieldGroup.position.y = 2.8;
    shieldGroup.rotation.y = inwardAngle;
    colGroup.add(shieldGroup);

    colGroup.position.set(x, 0, z);
    this.scene.add(colGroup);

    if (this.controls) {
      const r = radiusBottom + 0.2;
      this.controls.addCollider({
        minX: x - r,
        maxX: x + r,
        minZ: z - r,
        maxZ: z + r
      });
    }
  }

  addBuffaloHorns(parent, x, y, z, scale = 1.0, rotY = 0) {
    const hornGroup = new THREE.Group();

    // Đầu trâu gỗ chạm
    const skull = new THREE.Mesh(
      new THREE.BoxGeometry(0.32 * scale, 0.36 * scale, 0.26 * scale),
      this.materials.darkWood
    );
    hornGroup.add(skull);

    // Hai sừng cong
    const hornCurveL = new THREE.TorusGeometry(0.45 * scale, 0.055 * scale, 8, 16, Math.PI * 0.72);
    const hornL = new THREE.Mesh(hornCurveL, this.materials.horn);
    hornL.position.set(-0.42 * scale, 0.22 * scale, 0.08 * scale);
    hornL.rotation.z = Math.PI * 0.85;
    hornL.rotation.y = 0.25;
    hornGroup.add(hornL);

    const hornR = new THREE.Mesh(hornCurveL, this.materials.horn);
    hornR.position.set(0.42 * scale, 0.22 * scale, 0.08 * scale);
    hornR.rotation.z = -Math.PI * 0.85;
    hornR.rotation.y = -0.25;
    hornR.scale.x = -1;
    hornGroup.add(hornR);

    hornGroup.position.set(x, y, z);
    hornGroup.rotation.y = rotY;
    parent.add(hornGroup);
  }

  createSacredHearth(x, z) {
    const hearthGroup = new THREE.Group();

    // Thảm / Chiếu thổ cẩm rộng bao quanh khu vực bếp lửa thiêng
    const ceremonialMat = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 2.55, 32),
      new THREE.MeshStandardMaterial({
        map: this.materials.cotuBand.map,
        roughness: 0.85,
        side: THREE.DoubleSide
      })
    );
    ceremonialMat.rotation.x = -Math.PI / 2;
    ceremonialMat.position.y = 0.008;
    ceremonialMat.receiveShadow = true;
    hearthGroup.add(ceremonialMat);

    // Khung gỗ vuông bao quanh bếp lửa thiêng
    const rimMat = this.materials.darkWood;
    const size = 2.0;
    const rimH = 0.22;
    const rimT = 0.16;

    const northRim = new THREE.Mesh(new THREE.BoxGeometry(size, rimH, rimT), rimMat);
    northRim.position.set(0, rimH / 2, -size / 2);
    hearthGroup.add(northRim);

    const southRim = new THREE.Mesh(new THREE.BoxGeometry(size, rimH, rimT), rimMat);
    southRim.position.set(0, rimH / 2, size / 2);
    hearthGroup.add(southRim);

    const eastRim = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, size), rimMat);
    eastRim.position.set(size / 2, rimH / 2, 0);
    hearthGroup.add(eastRim);

    const westRim = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, size), rimMat);
    westRim.position.set(-size / 2, rimH / 2, 0);
    hearthGroup.add(westRim);

    // Lớp tro & than hồng bên trong
    const ashBed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.88, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0x261a14, roughness: 1.0 })
    );
    ashBed.position.y = 0.08;
    hearthGroup.add(ashBed);

    const emberBed = new THREE.Mesh(
      new THREE.CircleGeometry(0.55, 16),
      new THREE.MeshBasicMaterial({ color: 0xff4500 })
    );
    emberBed.rotation.x = -Math.PI / 2;
    emberBed.position.y = 0.155;
    hearthGroup.add(emberBed);

    // 3 ông đầu rau (đá kê bếp)
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const stone = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.28, 7),
        this.materials.stone
      );
      stone.position.set(Math.cos(a) * 0.34, 0.24, Math.sin(a) * 0.34);
      hearthGroup.add(stone);
    }

    // Các thanh củi cháy
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + 0.3;
      const log = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.075, 0.95, 8),
        this.materials.darkWood
      );
      log.position.set(Math.cos(a) * 0.28, 0.22, Math.sin(a) * 0.28);
      log.rotation.z = Math.PI / 2 - 0.18;
      log.rotation.y = a;
      hearthGroup.add(log);
    }

    // Ngọn lửa bập bùng
    const flameColors = [0xff6b1a, 0xffaa2b, 0xffdf6b];
    for (let i = 0; i < 3; i++) {
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.22 - i * 0.05, 0.65 - i * 0.12, 8),
        new THREE.MeshBasicMaterial({
          color: flameColors[i],
          transparent: true,
          opacity: 0.85
        })
      );
      flame.position.set((i - 1) * 0.06, 0.42 + i * 0.05, (i % 2 === 0 ? 0.04 : -0.04));
      hearthGroup.add(flame);
      this.flameMeshes.push(flame);
    }

    // Ánh sáng lửa ấm tỏa khắp gian giữa Nhà Gươl
    this.hearthLight = new THREE.PointLight(0xff7d26, 3.2, 22, 1.4);
    this.hearthLight.position.set(0, 1.2, 0);
    hearthGroup.add(this.hearthLight);

    hearthGroup.position.set(x, 0, z);
    this.scene.add(hearthGroup);

    if (this.controls) {
      this.controls.addCollider({
        minX: x - 1.25,
        maxX: x + 1.25,
        minZ: z - 1.25,
        maxZ: z + 1.25
      });
    }
  }

  createWoodBench(x, z, rotY = 0) {
    const benchGroup = new THREE.Group();
    const benchW = 2.8;
    const benchD = 0.85;
    const benchH = 0.46;

    // Mặt ghế gỗ nguyên khối dày
    const seatMesh = new THREE.Mesh(
      new THREE.BoxGeometry(benchW, 0.14, benchD),
      this.materials.wood
    );
    seatMesh.position.y = benchH;
    seatMesh.castShadow = true;
    seatMesh.receiveShadow = true;
    benchGroup.add(seatMesh);

    // Viền hoa văn thổ cẩm 2 đầu ghế
    const trimL = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.15, benchD + 0.02),
      this.materials.cotuBand
    );
    trimL.position.set(-benchW / 2 + 0.1, benchH, 0);
    benchGroup.add(trimL);

    const trimR = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.15, benchD + 0.02),
      this.materials.cotuBand
    );
    trimR.position.set(benchW / 2 - 0.1, benchH, 0);
    benchGroup.add(trimR);

    // Chân ghế gỗ đẽo mộc
    const legGeo = new THREE.CylinderGeometry(0.1, 0.12, benchH - 0.07, 10);
    [
      [-benchW / 2 + 0.35, -benchD / 2 + 0.18],
      [benchW / 2 - 0.35, -benchD / 2 + 0.18],
      [-benchW / 2 + 0.35, benchD / 2 - 0.18],
      [benchW / 2 - 0.35, benchD / 2 - 0.18]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, this.materials.darkWood);
      leg.position.set(lx, (benchH - 0.07) / 2, lz);
      leg.castShadow = true;
      benchGroup.add(leg);
    });

    benchGroup.position.set(x, 0, z);
    benchGroup.rotation.y = rotY;
    this.scene.add(benchGroup);

    if (this.controls) {
      const halfBW = (benchW + 0.2) / 2;
      const halfBD = (benchD + 0.2) / 2;
      this.controls.addCollider({
        minX: x - halfBW,
        maxX: x + halfBW,
        minZ: z - halfBD,
        maxZ: z + halfBD
      });
    }
  }

  createCornerDecor(x, z) {
    const decorGroup = new THREE.Group();
    const jarMat = new THREE.MeshStandardMaterial({
      color: 0x5c2e14,
      roughness: 0.42,
      metalness: 0.15
    });

    // Ché rượu cần cổ lớn ở góc nhà Gươl
    const jarBody = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.78, 16), jarMat);
    jarBody.position.y = 0.39;
    jarBody.castShadow = true;
    decorGroup.add(jarBody);

    const jarShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), jarMat);
    jarShoulder.scale.set(1, 0.85, 1);
    jarShoulder.position.y = 0.48;
    decorGroup.add(jarShoulder);

    const jarRim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 8, 16), jarMat);
    jarRim.rotation.x = Math.PI / 2;
    jarRim.position.y = 0.82;
    decorGroup.add(jarRim);

    // Ống trúc cần hút cắm trong ché
    for (let i = 0; i < 3; i++) {
      const straw = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6),
        this.materials.bambooPole
      );
      straw.position.set((i - 1) * 0.08, 1.05, 0.04);
      straw.rotation.z = (i - 1) * 0.22;
      decorGroup.add(straw);
    }

    // Bó ống nứa dựng cạnh ché
    for (let b = 0; b < 4; b++) {
      const cane = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.042, 1.8 + b * 0.15, 8),
        this.materials.bambooPole
      );
      cane.position.set(-0.42 + b * 0.07, 0.9 + b * 0.07, -0.25);
      cane.rotation.z = -0.1;
      cane.castShadow = true;
      decorGroup.add(cane);
    }

    decorGroup.position.set(x, 0, z);
    this.scene.add(decorGroup);

    if (this.controls) {
      this.controls.addCollider({
        minX: x - 0.65,
        maxX: x + 0.65,
        minZ: z - 0.65,
        maxZ: z + 0.65
      });
    }
  }

  buildHangingLanterns(eaveH) {
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xffb85c,
      emissive: 0xff8c2b,
      emissiveIntensity: 0.75,
      roughness: 0.6
    });

    const positions = [
      { x: -7, z: -15 },
      { x: 7, z: -15 },
      { x: -7, z: 0 },
      { x: 7, z: 0 },
      { x: -7, z: 15 },
      { x: 7, z: 15 }
    ];

    positions.forEach(pos => {
      const lGroup = new THREE.Group();

      // Dây mây treo từ xà ngang
      const rope = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6),
        this.materials.bambooPole
      );
      rope.position.y = eaveH - 0.45;
      lGroup.add(rope);

      // Lồng tre phát sáng ấm
      const shade = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.26, 0.48, 10),
        lanternMat
      );
      shade.position.y = eaveH - 1.1;
      lGroup.add(shade);

      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 0.16, 10),
        this.materials.darkWood
      );
      cap.position.y = eaveH - 0.82;
      lGroup.add(cap);

      // Hào quang ánh sáng ấm quanh đèn lồng
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 12, 10),
        new THREE.MeshBasicMaterial({
          color: 0xffa63d,
          transparent: true,
          opacity: 0.14,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      halo.position.y = eaveH - 1.1;
      lGroup.add(halo);

      lGroup.position.set(pos.x, 0, pos.z);
      this.scene.add(lGroup);
    });
  }

  setupLighting() {
    // Ánh sáng vàng ấm lửa bếp & không gian gỗ Nhà Gươl
    const ambientLight = new THREE.AmbientLight(0xffdfc2, 0.52);
    this.scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffd7a8, 0x2a180e, 0.55);
    hemiLight.position.set(0, 14, 0);
    this.scene.add(hemiLight);

    const dirSun = new THREE.DirectionalLight(0xffe6c2, 0.75);
    dirSun.position.set(6, 16, 8);
    dirSun.castShadow = true;
    dirSun.shadow.mapSize.width = 1024;
    dirSun.shadow.mapSize.height = 1024;
    dirSun.shadow.camera.near = 0.5;
    dirSun.shadow.camera.far = 42;
    dirSun.shadow.camera.left = -18;
    dirSun.shadow.camera.right = 18;
    dirSun.shadow.camera.top = 26;
    dirSun.shadow.camera.bottom = -26;
    dirSun.shadow.bias = -0.0001;
    this.scene.add(dirSun);

    // Đèn ấm tỏa nhẹ ở 4 góc nhà Gươl
    const cornerLights = [
      { x: -12, y: 5.0, z: -18 },
      { x: 12, y: 5.0, z: -18 },
      { x: -12, y: 5.0, z: 18 },
      { x: 12, y: 5.0, z: 18 }
    ];
    cornerLights.forEach(pos => {
      const pLight = new THREE.PointLight(0xffb366, 0.55, 16, 1.7);
      pLight.position.set(pos.x, pos.y, pos.z);
      this.scene.add(pLight);
      this.cornerLights.push(pLight);
    });
  }

  setupAtmosphere() {
    // Bụi vàng & tàn lửa bay nhẹ trong mái nhà Gươl
    const particleCount = 260;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = 0.6 + Math.random() * 10.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 38;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMaterial = new THREE.PointsMaterial({
      color: 0xffc66d,
      size: 0.075,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });

    this.dustParticles = new THREE.Points(geometry, pMaterial);
    this.scene.add(this.dustParticles);

    // Tàn lửa đỏ bay lên từ bếp lửa thiêng
    const emberCount = 45;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 0.9;
      emberPos[i * 3 + 1] = 0.3 + Math.random() * 4.5;
      emberPos[i * 3 + 2] = (Math.random() - 0.5) * 0.9;
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));

    const emberMat = new THREE.PointsMaterial({
      color: 0xff6b2b,
      size: 0.06,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    this.emberParticles = new THREE.Points(emberGeo, emberMat);
    this.scene.add(this.emberParticles);
  }

  setQuality(isHigh) {
    if (this.dustParticles) this.dustParticles.visible = isHigh;
    if (this.emberParticles) this.emberParticles.visible = isHigh;
    if (this.cornerLights) {
      this.cornerLights.forEach(l => {
        l.intensity = isHigh ? 0.65 : 0;
      });
    }
  }

  update(delta) {
    this.elapsedTime += delta;

    if (this.dustParticles) {
      this.dustParticles.rotation.y += 0.015 * delta;
    }

    // Hiệu ứng lửa bếp thiêng bập bùng
    if (this.hearthLight) {
      this.hearthLight.intensity = 3.0 + Math.sin(this.elapsedTime * 9.5) * 0.35 + Math.cos(this.elapsedTime * 15.2) * 0.2;
    }
    for (let i = 0; i < this.flameMeshes.length; i++) {
      const f = this.flameMeshes[i];
      const scaleY = 0.85 + Math.sin(this.elapsedTime * (8 + i * 2.5)) * 0.22;
      f.scale.set(1, scaleY, 1);
    }

    // Quả cầu Gacha Trang Phục & Tinh Linh xoay lơ lửng trong Phòng Shop
    if (this.gachaOrb) {
      this.gachaOrb.rotation.y += 1.1 * delta;
      this.gachaOrb.position.y = 2.05 + Math.sin(this.elapsedTime * 2.4) * 0.12;
    }
    if (this.spiritGachaOrb) {
      this.spiritGachaOrb.rotation.y -= 1.3 * delta;
      this.spiritGachaOrb.position.y = 2.05 + Math.cos(this.elapsedTime * 2.6) * 0.12;
    }
  }

  buildShopArchway(wallX, eaveH) {
    const archGroup = new THREE.Group();

    // Hai trụ cổng gỗ lim
    const postGeo = new THREE.CylinderGeometry(0.24, 0.28, 3.8, 12);
    const postN = new THREE.Mesh(postGeo, this.materials.wood);
    postN.position.set(0, 1.9, -2.2);
    postN.castShadow = true;
    archGroup.add(postN);

    const postS = new THREE.Mesh(postGeo, this.materials.wood);
    postS.position.set(0, 1.9, 2.2);
    postS.castShadow = true;
    archGroup.add(postS);

    // Xà ngang cổng & phần vách tre phía trên (từ 3.8m đến 6.2m)
    const headerH = eaveH - 3.8;
    const headerWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, headerH, 4.4), this.materials.bambooWall);
    headerWall.position.set(0, 3.8 + headerH / 2, 0);
    archGroup.add(headerWall);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 4.8), this.materials.wood);
    lintel.position.set(0, 3.8, 0);
    archGroup.add(lintel);

    // Biển hiệu gỗ "SHOP GACHA TRANG PHỤC CƠ TU"
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 128;
    const sCtx = signCanvas.getContext('2d');
    sCtx.fillStyle = '#2a150b';
    sCtx.fillRect(0, 0, 512, 128);
    sCtx.strokeStyle = '#d4af37';
    sCtx.lineWidth = 6;
    sCtx.strokeRect(8, 8, 496, 112);
    sCtx.fillStyle = '#ffd166';
    sCtx.font = 'bold 28px Georgia, serif';
    sCtx.textAlign = 'center';
    sCtx.fillText('SHOP GACHA TRANG PHỤC CƠ TU', 256, 56);
    sCtx.fillStyle = '#f5e6c8';
    sCtx.font = '18px Georgia, serif';
    sCtx.fillText('Vào trong để quay & mặc lễ phục đại ngàn', 256, 94);

    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.85),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signMesh.position.set(-0.2, 4.35, 0);
    signMesh.rotation.y = -Math.PI / 2;
    archGroup.add(signMesh);

    archGroup.position.set(wallX, 0, 0);
    this.scene.add(archGroup);
  }

  buildGachaShopRoom(startX, eaveH) {
    const shopW = 14; // x: 16..30
    const shopL = 16; // z: -8..8
    const centerX = startX + shopW / 2; // 23
    const ridgeH = 9.5;

    // 1. Sàn gỗ phòng Shop
    const shopFloor = new THREE.Mesh(new THREE.PlaneGeometry(shopW, shopL), this.materials.floor);
    shopFloor.rotation.x = -Math.PI / 2;
    shopFloor.position.set(centerX, 0.005, 0);
    shopFloor.receiveShadow = true;
    this.scene.add(shopFloor);

    // 2. 3 Vách phên tre nứa (Bắc z=-8, Nam z=+8, Đông x=30)
    this.createGuolWall(shopW, eaveH, centerX, -shopL / 2, 0);
    this.createGuolWall(shopW, eaveH, centerX, shopL / 2, Math.PI);
    this.createGuolWall(shopL, eaveH, startX + shopW, 0, -Math.PI / 2);

    // 3. Mái lá hình mai rùa cho phòng Shop
    const slopeRise = ridgeH - eaveH;
    const halfL = shopL / 2;
    const slopeLen = Math.hypot(slopeRise, halfL) + 0.5;
    const slopeAngle = Math.atan2(slopeRise, halfL);

    const northRoof = new THREE.Mesh(new THREE.PlaneGeometry(shopW + 0.6, slopeLen), this.materials.thatch);
    northRoof.position.set(centerX, eaveH + slopeRise / 2, -halfL / 2);
    northRoof.rotation.x = Math.PI / 2 - slopeAngle;
    this.scene.add(northRoof);

    const southRoof = new THREE.Mesh(new THREE.PlaneGeometry(shopW + 0.6, slopeLen), this.materials.thatch);
    southRoof.position.set(centerX, eaveH + slopeRise / 2, halfL / 2);
    southRoof.rotation.y = Math.PI;
    southRoof.rotation.x = Math.PI / 2 - slopeAngle;
    this.scene.add(southRoof);

    // Vách tam giác hồi Đông
    const eastGable = new THREE.Mesh(new THREE.ConeGeometry(halfL, slopeRise, 4), this.materials.bambooWall);
    eastGable.scale.set(0.05, 1, 1.4);
    eastGable.position.set(startX + shopW - 0.1, eaveH + slopeRise / 2, 0);
    this.scene.add(eastGable);

    // 4. Đèn chiếu sáng ấm áp trong phòng Shop
    const shopLight = new THREE.PointLight(0xffcf86, 2.2, 20, 1.4);
    shopLight.position.set(centerX, 4.8, 0);
    this.scene.add(shopLight);

    // 5A. Trụ Gacha Trang Phục (x = 25.5, z = -2.5)
    this.gachaOrb = this.buildGachaAltar(
      this.gachaStationPos.x,
      this.gachaStationPos.z,
      'GACHA TRANG PHỤC [E]',
      'Mở khóa Lễ Phục & 4 Màu Sắc Cơ Tu',
      0xffb703,
      0xd62828
    );

    // 5B. Trụ Gacha Tinh Linh (x = 25.5, z = +2.5) trong cùng phòng
    this.spiritGachaOrb = this.buildGachaAltar(
      this.spiritGachaStationPos.x,
      this.spiritGachaStationPos.z,
      'GACHA TINH LINH [E]',
      'Triệu hồi Linh Vật Đại Ngàn đồng hành',
      0x48cae4,
      0x2ec4b6
    );

    // Trưng bày 2 Tinh Linh 3D nổi bật phía sau 2 trụ Gacha
    [
      { x: 28.2, z: -3.0, spirit: COTU_SPIRITS[1], colorIdx: 0 },
      { x: 28.2, z: 3.0, spirit: COTU_SPIRITS[5], colorIdx: 0 }
    ].forEach(sp => {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.9, 12), this.materials.darkWood);
      ped.position.set(sp.x, 0.45, sp.z);
      this.scene.add(ped);

      const { group: sMesh } = buildCotuSpiritMesh(sp.spirit, sp.colorIdx);
      sMesh.position.set(sp.x, 1.45, sp.z);
      sMesh.scale.setScalar(1.35);
      sMesh.rotation.y = -Math.PI / 2;
      this.scene.add(sMesh);

      if (this.controls) {
        this.controls.addCollider({
          minX: sp.x - 0.6,
          maxX: sp.x + 0.6,
          minZ: sp.z - 0.6,
          maxZ: sp.z + 0.6
        });
      }
    });

    // 6. 4 Bục Ma-nơ-canh trưng bày trang phục Cơ Tu 3D
    const displaySpots = [
      { x: 20.5, z: -5.8, rotY: 0, costume: COTU_COSTUMES[1] },
      { x: 25.5, z: -5.8, rotY: 0, costume: COTU_COSTUMES[2] },
      { x: 20.5, z: 5.8, rotY: Math.PI, costume: COTU_COSTUMES[3] },
      { x: 25.5, z: 5.8, rotY: Math.PI, costume: COTU_COSTUMES[5] }
    ];

    displaySpots.forEach(spot => {
      const standGroup = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 0.35, 16), this.materials.darkWood);
      base.position.y = 0.175;
      base.receiveShadow = true;
      standGroup.add(base);

      const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.08, 16), this.materials.cotuBand);
      trim.position.y = 0.33;
      standGroup.add(trim);

      const { group: mannequin } = buildCotuCharacterMesh(spot.costume);
      mannequin.position.y = 0.35;
      mannequin.rotation.y = spot.rotY;
      standGroup.add(mannequin);

      standGroup.position.set(spot.x, 0, spot.z);
      this.scene.add(standGroup);

      if (this.controls) {
        this.controls.addCollider({
          minX: spot.x - 0.8,
          maxX: spot.x + 0.8,
          minZ: spot.z - 0.8,
          maxZ: spot.z + 0.8
        });
      }
    });
  }

  buildGachaAltar(gx, gz, title, subtitle, orbColor, emissiveColor) {
    const gachaGroup = new THREE.Group();

    const baseStep = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.3, 0.24, 8), this.materials.darkWood);
    baseStep.position.y = 0.12;
    baseStep.receiveShadow = true;
    gachaGroup.add(baseStep);

    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 0.95, 8), this.materials.cotuBand);
    pillar.position.y = 0.72;
    pillar.castShadow = true;
    gachaGroup.add(pillar);

    const topPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.1, 8), this.materials.brass);
    topPlate.position.y = 1.25;
    gachaGroup.add(topPlate);

    const orbGroup = new THREE.Group();
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: orbColor,
        emissive: emissiveColor,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.6
      })
    );
    orbGroup.add(crystal);

    const orbRing = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.032, 8, 24), this.materials.brass);
    orbRing.rotation.x = Math.PI / 3;
    orbGroup.add(orbRing);
    orbGroup.position.y = 2.05;
    gachaGroup.add(orbGroup);

    const gCanvas = document.createElement('canvas');
    gCanvas.width = 512;
    gCanvas.height = 128;
    const gCtx = gCanvas.getContext('2d');
    gCtx.fillStyle = '#1f120b';
    gCtx.fillRect(0, 0, 512, 128);
    gCtx.strokeStyle = '#ffd166';
    gCtx.lineWidth = 5;
    gCtx.strokeRect(6, 6, 500, 116);
    gCtx.fillStyle = '#ffd166';
    gCtx.font = 'bold 28px "Playfair Display", Georgia, serif';
    gCtx.textAlign = 'center';
    gCtx.fillText(title, 256, 56);
    gCtx.fillStyle = '#ffffff';
    gCtx.font = '19px "Be Vietnam Pro", sans-serif';
    gCtx.fillText(subtitle, 256, 94);

    const gSign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.38),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gCanvas) })
    );
    gSign.position.set(-0.74, 0.82, 0);
    gSign.rotation.y = -Math.PI / 2;
    gachaGroup.add(gSign);

    gachaGroup.position.set(gx, 0, gz);
    this.scene.add(gachaGroup);

    if (this.controls) {
      this.controls.addCollider({
        minX: gx - 1.2,
        maxX: gx + 1.2,
        minZ: gz - 1.2,
        maxZ: gz + 1.2
      });
    }

    return orbGroup;
  }

  buildRoomArchway(x, z, rotY, eaveH, width, title, subtitle) {
    const archGroup = new THREE.Group();
    const halfW = width / 2;

    const postGeo = new THREE.CylinderGeometry(0.2, 0.24, 3.8, 10);
    const post1 = new THREE.Mesh(postGeo, this.materials.wood);
    post1.position.set(0, 1.9, -halfW);
    archGroup.add(post1);

    const post2 = new THREE.Mesh(postGeo, this.materials.wood);
    post2.position.set(0, 1.9, halfW);
    archGroup.add(post2);

    const headerH = eaveH - 3.8;
    const headerWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, headerH, width), this.materials.bambooWall);
    headerWall.position.set(0, 3.8 + headerH / 2, 0);
    archGroup.add(headerWall);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, width + 0.4), this.materials.wood);
    lintel.position.set(0, 3.8, 0);
    archGroup.add(lintel);

    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 128;
    const ctx = signCanvas.getContext('2d');
    ctx.fillStyle = '#26140b';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = '#ffd166';
    ctx.font = 'bold 26px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 256, 56);
    ctx.fillStyle = '#f5e6c8';
    ctx.font = '18px "Be Vietnam Pro", sans-serif';
    ctx.fillText(subtitle, 256, 94);

    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.8),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(signCanvas) })
    );
    signMesh.position.set(0.18, 4.35, 0);
    signMesh.rotation.y = Math.PI / 2;
    archGroup.add(signMesh);

    archGroup.position.set(x, 0, z);
    archGroup.rotation.y = rotY;
    this.scene.add(archGroup);
  }

  buildSmallRoomShell(cx, cz, size, eaveH, openSide) {
    const half = size / 2;
    const ridgeH = 8.4;

    // Sàn gỗ
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size), this.materials.floor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0.005, cz);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // 3 vách kín (trừ mặt mở thông sang Nhà Gươl)
    if (openSide !== 'east') this.createGuolWall(size, eaveH, cx + half, cz, -Math.PI / 2);
    if (openSide !== 'west') this.createGuolWall(size, eaveH, cx - half, cz, Math.PI / 2);
    if (openSide !== 'north') this.createGuolWall(size, eaveH, cx, cz - half, 0);
    if (openSide !== 'south') this.createGuolWall(size, eaveH, cx, cz + half, Math.PI);

    // Mái lá 2 mái
    const slopeRise = ridgeH - eaveH;
    const slopeLen = Math.hypot(slopeRise, half) + 0.4;
    const slopeAngle = Math.atan2(slopeRise, half);

    const roof1 = new THREE.Mesh(new THREE.PlaneGeometry(size + 0.4, slopeLen), this.materials.thatch);
    roof1.position.set(cx, eaveH + slopeRise / 2, cz - half / 2);
    roof1.rotation.x = Math.PI / 2 - slopeAngle;
    this.scene.add(roof1);

    const roof2 = new THREE.Mesh(new THREE.PlaneGeometry(size + 0.4, slopeLen), this.materials.thatch);
    roof2.position.set(cx, eaveH + slopeRise / 2, cz + half / 2);
    roof2.rotation.y = Math.PI;
    roof2.rotation.x = Math.PI / 2 - slopeAngle;
    this.scene.add(roof2);

    // Đèn ấm & đèn lồng tre + thảm thổ cẩm trong phòng nhỏ
    const light = new THREE.PointLight(0xffcb7d, 1.6, 16, 1.5);
    light.position.set(cx, 4.6, cz);
    this.scene.add(light);

    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshStandardMaterial({ map: this.materials.cotuBand.map, roughness: 0.85 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(cx, 0.008, cz);
    rug.receiveShadow = true;
    this.scene.add(rug);

    const lanternShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.24, 0.42, 10),
      new THREE.MeshStandardMaterial({ color: 0xffb85c, emissive: 0xff8c2b, emissiveIntensity: 0.75 })
    );
    lanternShade.position.set(cx, eaveH - 1.0, cz);
    this.scene.add(lanternShade);
  }

  // Phòng 1: Nghề Dệt Thổ Cẩm Dèng (Tây Bắc: x -26..-16, z -20..-10)
  buildWeavingRoom(wallX, centerZ, eaveH) {
    const cx = wallX - 5; // -21
    this.buildSmallRoomShell(cx, centerZ, 10, eaveH, 'east');

    // Khung dệt thổ cẩm Zèng 3D ở giữa phòng
    const loomGroup = new THREE.Group();
    const postGeo = new THREE.CylinderGeometry(0.06, 0.07, 1.8, 8);
    [[-1.1, -0.4], [1.1, -0.4], [-1.1, 0.4], [1.1, 0.4]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(postGeo, this.materials.wood);
      p.position.set(px, 0.9, pz);
      loomGroup.add(p);
    });
    const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 8), this.materials.bambooPole);
    topBar.rotation.z = Math.PI / 2;
    topBar.position.set(0, 1.65, 0);
    loomGroup.add(topBar);

    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.3), this.materials.cotuBand);
    cloth.position.set(0, 1.0, 0);
    cloth.rotation.x = -0.25;
    loomGroup.add(cloth);

    // Các sợi chỉ dọc & con thoi gỗ trên khung dệt
    const threadMat = new THREE.MeshBasicMaterial({ color: 0xf5e6c8 });
    for (let s = -4; s <= 4; s++) {
      const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1.4, 4), threadMat);
      thread.position.set(s * 0.18, 1.02, 0.03);
      thread.rotation.x = -0.25;
      loomGroup.add(thread);
    }
    const shuttle = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.35, 6), this.materials.brass);
    shuttle.rotation.z = Math.PI / 2;
    shuttle.position.set(0.2, 1.15, 0.08);
    loomGroup.add(shuttle);

    loomGroup.position.set(cx - 1.5, 0, centerZ);
    this.scene.add(loomGroup);

    if (this.controls) {
      this.controls.addCollider({ minX: cx - 2.8, maxX: cx - 0.2, minZ: centerZ - 0.8, maxZ: centerZ + 0.8 });
    }

    // Giá cuộn vải thổ cẩm ở vách Bắc phòng
    const rack = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.7, 0.7), this.materials.darkWood);
    rack.position.set(cx, 0.35, centerZ - 4.0);
    this.scene.add(rack);
    [-0.9, 0, 0.9].forEach(ox => {
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.65, 12), this.materials.cotuBand);
      roll.rotation.z = Math.PI / 2;
      roll.position.set(cx + ox, 0.88, centerZ - 4.0);
      this.scene.add(roll);
    });
    if (this.controls) {
      this.controls.addCollider({ minX: cx - 1.6, maxX: cx + 1.6, minZ: centerZ - 4.5, maxZ: centerZ - 3.5 });
    }
  }

  // Phòng 2: Nhạc Cụ & Vũ Điệu Tân Tung Da Dă (Tây Nam: x -26..-16, z 10..20)
  buildMusicRoom(wallX, centerZ, eaveH) {
    const cx = wallX - 5; // -21
    this.buildSmallRoomShell(cx, centerZ, 10, eaveH, 'east');

    // Giá treo Bộ Cồng Chiêng Đồng 3D
    const rackGroup = new THREE.Group();
    const legGeo = new THREE.CylinderGeometry(0.06, 0.07, 2.2, 8);
    [-1.4, 1.4].forEach(lx => {
      const leg = new THREE.Mesh(legGeo, this.materials.wood);
      leg.position.set(lx, 1.1, 0);
      rackGroup.add(leg);
    });
    const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.2, 8), this.materials.wood);
    crossBar.rotation.z = Math.PI / 2;
    crossBar.position.set(0, 2.1, 0);
    rackGroup.add(crossBar);

    [-0.85, 0, 0.85].forEach((gx, idx) => {
      const r = idx === 1 ? 0.45 : 0.34;
      const gong = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.08, 20), this.materials.brass);
      gong.rotation.x = Math.PI / 2;
      gong.position.set(gx, 1.35, 0);
      rackGroup.add(gong);

      const boss = new THREE.Mesh(new THREE.SphereGeometry(r * 0.28, 12, 8), this.materials.brass);
      boss.position.set(gx, 1.35, 0.04);
      rackGroup.add(boss);

      // Dây treo chiêng lên xà ngang
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.75 - r, 6), this.materials.bambooPole);
      cord.position.set(gx, 2.1 - (0.75 - r) / 2, 0);
      rackGroup.add(cord);
    });

    rackGroup.position.set(cx - 1.5, 0, centerZ);
    rackGroup.rotation.y = Math.PI / 2;
    this.scene.add(rackGroup);

    if (this.controls) {
      this.controls.addCollider({ minX: cx - 2.2, maxX: cx - 0.8, minZ: centerZ - 1.6, maxZ: centerZ + 1.6 });
    }

    // Trống Tu-vơ đặt trên giá gỗ
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.1, 16), this.materials.darkWood);
    drum.rotation.z = Math.PI / 2;
    drum.position.set(cx, 0.55, centerZ + 3.8);
    this.scene.add(drum);
    if (this.controls) {
      this.controls.addCollider({ minX: cx - 0.8, maxX: cx + 0.8, minZ: centerZ + 3.2, maxZ: centerZ + 4.4 });
    }
  }

  // Phòng 3: Ẩm Thực & Rượu Tà-Vạt (Phía Bắc: x -5..5, z -34..-24)
  buildCuisineRoom(centerX, wallZ, eaveH) {
    const cz = wallZ - 5; // -29
    this.buildSmallRoomShell(centerX, cz, 10, eaveH, 'south');

    // Sập gỗ & mâm cơm lam, ché rượu cần ở giữa phòng
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 1.8), this.materials.wood);
    table.position.set(centerX, 0.21, cz - 1.2);
    this.scene.add(table);

    const jarMat = new THREE.MeshStandardMaterial({ color: 0x5c2e14, roughness: 0.45 });
    [-0.75, 0.75].forEach(jx => {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.6, 14), jarMat);
      jar.position.set(centerX + jx, 0.72, cz - 1.2);
      this.scene.add(jar);

      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.75, 6), this.materials.bambooPole);
      straw.position.set(centerX + jx, 1.05, cz - 1.2);
      straw.rotation.z = 0.22;
      this.scene.add(straw);
    });

    // Bó ống cơm lam nướng trên mâm giữa
    for (let i = -2; i <= 2; i++) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 8), this.materials.bambooPole);
      tube.rotation.z = Math.PI / 2;
      tube.position.set(centerX, 0.46, cz - 1.2 + i * 0.1);
      this.scene.add(tube);
    }

    if (this.controls) {
      this.controls.addCollider({ minX: centerX - 1.5, maxX: centerX + 1.5, minZ: cz - 2.3, maxZ: cz - 0.1 });
    }
  }
}
