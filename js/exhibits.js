import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { TextureGenerator } from './textures.js';

export class ExhibitManager {
  constructor(scene, playerControls, config) {
    this.scene = scene;
    this.controls = playerControls;
    this.config = config;

    this.pedestals = [];
    this.frames = [];
    this.interactiveObjects = [];

    this.gltfLoader = new GLTFLoader();
    this.textureLoader = new THREE.TextureLoader();

    this.initSharedMaterials();
    this.buildPedestals();
    this.buildFrames();
  }

  initSharedMaterials() {
    this.pedestalBaseMat = new THREE.MeshStandardMaterial({
      color: 0x331e11, // Gỗ lim Nhà Gươl
      roughness: 0.6,
      metalness: 0.1
    });

    this.brassTrimMat = new THREE.MeshStandardMaterial({
      color: 0xc49b45,
      roughness: 0.35,
      metalness: 0.78
    });

    this.frameWoodMat = new THREE.MeshStandardMaterial({
      color: 0x2b180d,
      roughness: 0.58,
      metalness: 0.08
    });

    this.passePartoutMat = new THREE.MeshStandardMaterial({
      color: 0xede0c8,
      roughness: 0.9,
      metalness: 0.0
    });

    this.vitrineGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1
    });

    this.redVelvetMat = new THREE.MeshStandardMaterial({
      color: 0x9b1c1c, // Đỏ thổ cẩm Cơ Tu
      roughness: 0.8,
      metalness: 0.05
    });
  }

  // ==========================================
  // XÂY DỰNG BỤC TRƯNG BÀY HIỆN VẬT 3D (PEDESTALS)
  // ==========================================
  buildPedestals() {
    this.config.pedestals.forEach(pData => {
      const group = new THREE.Group();
      group.position.set(pData.position.x, pData.position.y, pData.position.z);

      const baseW = 1.5;
      const baseH = 0.12;
      const colW = 1.1;
      const colH = 0.76;

      // 1. Đế dưới (Tier 1)
      const tier1 = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseW), this.pedestalBaseMat);
      tier1.position.y = baseH / 2;
      tier1.castShadow = true;
      tier1.receiveShadow = true;
      group.add(tier1);

      // Viền đèn hắt chân vàng ấm
      const rimLightGeo = new THREE.BoxGeometry(baseW + 0.02, 0.02, baseW + 0.02);
      const rimLightMat = new THREE.MeshBasicMaterial({ color: 0xffba55 });
      const rimMesh = new THREE.Mesh(rimLightGeo, rimLightMat);
      rimMesh.position.y = 0.01;
      group.add(rimMesh);

      // 2. Thân bục chính (Tier 2)
      const tier2 = new THREE.Mesh(new THREE.BoxGeometry(colW, colH, colW), this.pedestalBaseMat);
      tier2.position.y = baseH + colH / 2;
      tier2.castShadow = true;
      tier2.receiveShadow = true;
      group.add(tier2);

      // Viền đồng thau trên mặt bục + Dải hoa văn thổ cẩm quanh thân bục
      const trimGeo = new THREE.BoxGeometry(colW + 0.04, 0.03, colW + 0.04);
      const trim = new THREE.Mesh(trimGeo, this.brassTrimMat);
      trim.position.y = baseH + colH + 0.015;
      group.add(trim);

      const cotuCollar = new THREE.Mesh(
        new THREE.BoxGeometry(colW + 0.02, 0.14, colW + 0.02),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(TextureGenerator.createCotuPatternTexture(256, 256)),
          roughness: 0.65
        })
      );
      cotuCollar.position.y = baseH + colH * 0.2;
      group.add(cotuCollar);

      // 3. Bảng tên hiện vật gắn mặt trước bục
      const plaqueCanvas = TextureGenerator.createPlaqueCanvas(pData.title, pData.artist, pData.year, "HIỆN VẬT VĂN HÓA CƠ TU");
      const plaqueTex = new THREE.CanvasTexture(plaqueCanvas);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.58, 0.29),
        new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.35, metalness: 0.65 })
      );
      plaqueMesh.position.set(0, baseH + colH * 0.55, colW / 2 + 0.01);
      group.add(plaqueMesh);

      // 4. Luồng sáng mờ trên bục (tối ưu hiệu năng, không dùng SpotLight riêng cho từng bục)
      const coneGeo = new THREE.ConeGeometry(1.6, 7.2, 14, 1, true);
      const coneMat = new THREE.MeshBasicMaterial({
        color: 0xfffae6,
        transparent: true,
        opacity: 0.045,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(0, 4.4, 0);
      cone.rotation.x = Math.PI;
      group.add(cone);

      // 5. Lồng kính bảo vệ
      if (pData.hasVitrine) {
        const vitrineH = 1.2;
        const vitrineGeo = new THREE.BoxGeometry(colW - 0.05, vitrineH, colW - 0.05);
        const vitrine = new THREE.Mesh(vitrineGeo, this.vitrineGlassMat);
        vitrine.position.y = baseH + colH + vitrineH / 2 + 0.03;
        group.add(vitrine);
      }

      // 6. Trụ chắn dây nhung đỏ
      if (pData.hasRopeBarrier) {
        this.addRopeBarriers(group, baseW);
      }

      // 7. Nhóm chứa Mô Hình 3D (Xoay được)
      const modelContainer = new THREE.Group();
      modelContainer.position.y = baseH + colH + 0.03;
      group.add(modelContainer);

      this.scene.add(group);

      const pedestalObj = {
        data: pData,
        group: group,
        modelContainer: modelContainer,
        currentModel: null,
        plaqueMesh: plaqueMesh,
        type: 'pedestal',
        position: new THREE.Vector3(pData.position.x, baseH + colH, pData.position.z),
        name: pData.title
      };

      this.loadPedestalModel(pedestalObj);

      this.pedestals.push(pedestalObj);
      this.interactiveObjects.push(pedestalObj);

      if (this.controls) {
        const r = (baseW + 0.5) / 2;
        this.controls.addCollider({
          minX: pData.position.x - r,
          maxX: pData.position.x + r,
          minZ: pData.position.z - r,
          maxZ: pData.position.z + r
        });
      }
    });
  }

  addRopeBarriers(parentGroup, baseW) {
    const postGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.9, 12);
    const postBaseGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.05, 16);
    const postBallGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const offset = baseW / 2 + 0.55;

    const corners = [
      [-offset, -offset],
      [offset, -offset],
      [offset, offset],
      [-offset, offset]
    ];

    corners.forEach(([px, pz]) => {
      const postGroup = new THREE.Group();
      const pBase = new THREE.Mesh(postBaseGeo, this.brassTrimMat);
      pBase.position.y = 0.025;
      postGroup.add(pBase);

      const post = new THREE.Mesh(postGeo, this.brassTrimMat);
      post.position.y = 0.45;
      post.castShadow = true;
      postGroup.add(post);

      const pBall = new THREE.Mesh(postBallGeo, this.brassTrimMat);
      pBall.position.y = 0.92;
      postGroup.add(pBall);

      postGroup.position.set(px, 0, pz);
      parentGroup.add(postGroup);
    });

    for (let i = 0; i < 4; i++) {
      const p1 = corners[i];
      const p2 = corners[(i + 1) % 4];
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(p1[0], 0.85, p1[1]),
        new THREE.Vector3((p1[0] + p2[0]) / 2, 0.65, (p1[1] + p2[1]) / 2),
        new THREE.Vector3(p2[0], 0.85, p2[1])
      ]);
      const ropeGeo = new THREE.TubeGeometry(curve, 16, 0.022, 8, false);
      const ropeMesh = new THREE.Mesh(ropeGeo, this.redVelvetMat);
      parentGroup.add(ropeMesh);
    }
  }

  loadPedestalModel(pedestalObj) {
    const { data, modelContainer } = pedestalObj;

    while (modelContainer.children.length > 0) {
      modelContainer.remove(modelContainer.children[0]);
    }

    if (data.modelUrl) {
      this.gltfLoader.load(
        data.modelUrl,
        (gltf) => {
          const model = gltf.scene;
          this.normalizeAndCenterModel(model, data.scale || 1.0, data.yOffset || 0);
          modelContainer.add(model);
          pedestalObj.currentModel = model;
        },
        undefined,
        (err) => {
          console.warn(`Lỗi tải model GLB ${data.modelUrl}, chuyển sang dùng tượng thủ công:`, err);
          this.createProceduralSculpture(pedestalObj);
        }
      );
    } else {
      this.createProceduralSculpture(pedestalObj);
    }
  }

  normalizeAndCenterModel(model, targetScale = 1.0, yOffset = 0) {
    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    model.position.x = -center.x;
    model.position.z = -center.z;
    model.position.y = -box.min.y + yOffset;

    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const scaleFactor = (1.1 / maxDim) * targetScale;
      model.scale.set(scaleFactor, scaleFactor, scaleFactor);
    }
  }

  // TẠO MÔ HÌNH 3D HIỆN VẬT VĂN HÓA CƠ TU
  createProceduralSculpture(pedestalObj) {
    const { data, modelContainer } = pedestalObj;
    const type = data.proceduralType || 'zonua_pillar';
    let meshGroup = new THREE.Group();

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x42281a, roughness: 0.7, metalness: 0.1 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x8a632c, roughness: 0.35, metalness: 0.8 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xa8281e, roughness: 0.6 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4eee4, roughness: 0.5 });

    switch (type) {
      case 'zonua_pillar': {
        // 1. CỘT TẾ XƠ-NUA CƠ TU (Zơ-nua Ritual Pillar) chi tiết cao
        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.14, 8), woodMat);
        plinth.position.y = 0.07;
        meshGroup.add(plinth);

        const trunkGeo = new THREE.CylinderGeometry(0.09, 0.13, 1.32, 16);
        const trunk = new THREE.Mesh(trunkGeo, woodMat);
        trunk.position.y = 0.72;
        trunk.castShadow = true;
        meshGroup.add(trunk);

        // Các vòng đai hoa văn đen đỏ trắng & đồng quanh cột
        for (let i = 0; i < 5; i++) {
          const ring = new THREE.Mesh(
            new THREE.CylinderGeometry(0.132, 0.132, 0.06, 16),
            i % 3 === 0 ? redMat : (i % 3 === 1 ? whiteMat : bronzeMat)
          );
          ring.position.y = 0.28 + i * 0.2;
          meshGroup.add(ring);
        }

        // Bông lau xòe 2 tầng trên đỉnh cột + 4 tua rua rủ xuống
        const crown = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.44, 12, 1, true), redMat);
        crown.position.y = 1.38;
        meshGroup.add(crown);

        const crownInner = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.34, 12, 1, true), whiteMat);
        crownInner.position.y = 1.44;
        meshGroup.add(crownInner);

        for (let t = 0; t < 4; t++) {
          const a = (t * Math.PI) / 2;
          const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.008, 0.26, 6), redMat);
          tassel.position.set(Math.cos(a) * 0.36, 1.12, Math.sin(a) * 0.36);
          meshGroup.add(tassel);
        }

        // Đỉnh cột: Hình tượng Chim Trơ-đưng chi tiết (thân, đuôi, đầu, mỏ, cánh 2 tầng)
        const birdBody = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), bronzeMat);
        birdBody.scale.set(0.85, 0.85, 1.6);
        birdBody.position.y = 1.66;
        meshGroup.add(birdBody);

        const birdHead = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), bronzeMat);
        birdHead.position.set(0, 1.74, 0.14);
        meshGroup.add(birdHead);

        const beak = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.09, 6), whiteMat);
        beak.rotation.x = Math.PI / 2;
        beak.position.set(0, 1.73, 0.22);
        meshGroup.add(beak);

        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 6), redMat);
        tail.rotation.x = -Math.PI / 2.2;
        tail.position.set(0, 1.64, -0.22);
        meshGroup.add(tail);

        const wings = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.14), bronzeMat);
        wings.position.y = 1.68;
        meshGroup.add(wings);

        // Cặp sừng trâu khắc nổi trên thân cột tế
        const hornGeo = new THREE.TorusGeometry(0.18, 0.025, 8, 16, Math.PI * 0.75);
        [-0.14, 0.14].forEach((hx, idx) => {
          const h = new THREE.Mesh(hornGeo, whiteMat);
          h.position.set(hx, 1.12, 0.08);
          h.rotation.z = idx === 0 ? Math.PI * 0.85 : -Math.PI * 0.85;
          meshGroup.add(h);
        });
        break;
      }

      case 'gongs': {
        // 2. TRỐNG TU-VƠ & BỘ CỒNG CHIÊNG TRÊN GIÁ GỖ
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.21, 0.68, 24), woodMat);
        drum.position.set(-0.26, 0.42, 0);
        drum.rotation.z = Math.PI / 8;
        drum.castShadow = true;
        meshGroup.add(drum);

        // Dây mây chằng quanh thân trống
        for (let r = 0; r < 3; r++) {
          const drumRing = new THREE.Mesh(new THREE.TorusGeometry(0.25 - r * 0.015, 0.012, 6, 20), bronzeMat);
          drumRing.rotation.x = Math.PI / 2;
          drumRing.rotation.y = Math.PI / 8;
          drumRing.position.set(-0.22 - r * 0.06, 0.24 + r * 0.2, 0);
          meshGroup.add(drumRing);
        }

        const skinMat = new THREE.MeshStandardMaterial({ color: 0xd2b48c, roughness: 0.75 });
        const skin = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.04, 24), skinMat);
        skin.position.set(-0.38, 0.72, 0);
        skin.rotation.z = Math.PI / 8;
        meshGroup.add(skin);

        // Giá gỗ treo 2 chiêng đồng
        [-0.02, 0.62].forEach(gx => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.98, 8), woodMat);
          leg.position.set(gx, 0.49, 0.05);
          meshGroup.add(leg);
        });
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 8), woodMat);
        bar.rotation.z = Math.PI / 2;
        bar.position.set(0.3, 0.96, 0.05);
        meshGroup.add(bar);

        // Chiêng núm đồng thau lớn + vòng đồng tâm
        const gong = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 28), bronzeMat);
        gong.position.set(0.3, 0.56, 0.05);
        gong.rotation.x = Math.PI / 2;
        gong.castShadow = true;
        meshGroup.add(gong);

        const gongRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.018, 8, 24), bronzeMat);
        gongRim.position.set(0.3, 0.56, 0.07);
        meshGroup.add(gongRim);

        const boss = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), bronzeMat);
        boss.position.set(0.3, 0.56, 0.08);
        meshGroup.add(boss);

        const malletStick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 8), woodMat);
        malletStick.position.set(0.1, 0.14, 0.25);
        malletStick.rotation.set(Math.PI / 2, 0, 0.4);
        meshGroup.add(malletStick);
        const malletHead = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), redMat);
        malletHead.position.set(0.24, 0.14, 0.25);
        meshGroup.add(malletHead);
        break;
      }

      case 'backpack': {
        // 3. CHIẾC GÙI BA NGĂN (T'đoóc)
        const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc89d66, roughness: 0.6 });
        const rattanMat = new THREE.MeshStandardMaterial({ color: 0x5a3d28, roughness: 0.7 });

        // Ngăn chính ở giữa
        const mainPouch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.75, 0.22), bambooMat);
        mainPouch.position.y = 0.45;
        mainPouch.castShadow = true;
        meshGroup.add(mainPouch);

        // Hai ngăn phụ hai bên
        const sidePouch1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 0.18), bambooMat);
        sidePouch1.position.set(-0.22, 0.38, 0);
        meshGroup.add(sidePouch1);

        const sidePouch2 = sidePouch1.clone();
        sidePouch2.position.set(0.22, 0.38, 0);
        meshGroup.add(sidePouch2);

        // Nắp gùi vát cong
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.34, 16, 1, false, 0, Math.PI), rattanMat);
        lid.rotation.z = Math.PI / 2;
        lid.position.set(0, 0.83, 0);
        meshGroup.add(lid);

        // Quai đeo bện bằng vỏ cây rừng
        const strapGeo = new THREE.TorusGeometry(0.24, 0.02, 8, 24, Math.PI);
        const strap1 = new THREE.Mesh(strapGeo, redMat);
        strap1.rotation.y = Math.PI / 2;
        strap1.position.set(0.08, 0.45, -0.15);
        meshGroup.add(strap1);
        const strap2 = strap1.clone();
        strap2.position.set(-0.08, 0.45, -0.15);
        meshGroup.add(strap2);
        break;
      }

      case 'wine_urn': {
        // 4. CHÉ RƯỢU CẦN TÀ-VẠT & ỐNG TRÚC
        const potMat = new THREE.MeshStandardMaterial({ color: 0x3d271d, roughness: 0.3, metalness: 0.2 });
        const points = [];
        for (let i = 0; i < 20; i++) {
          const t = i / 19;
          const x = 0.14 + Math.sin(t * Math.PI) * 0.28 - t * 0.08;
          const y = t * 0.85;
          points.push(new THREE.Vector2(x, y));
        }
        const urnGeo = new THREE.LatheGeometry(points, 24);
        const urn = new THREE.Mesh(urnGeo, potMat);
        urn.position.y = 0.05;
        urn.castShadow = true;
        meshGroup.add(urn);

        // Đai mây đan & viền đồng quanh cổ ché
        const urnCollar = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.022, 8, 24), bronzeMat);
        urnCollar.rotation.x = Math.PI / 2;
        urnCollar.position.y = 0.52;
        meshGroup.add(urnCollar);

        const urnRim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 8, 20), potMat);
        urnRim.rotation.x = Math.PI / 2;
        urnRim.position.y = 0.9;
        meshGroup.add(urnRim);

        // 3 cần hút rượu bằng trúc cắm chéo từ miệng ché
        const reedMat = new THREE.MeshStandardMaterial({ color: 0xd4b26f, roughness: 0.5 });
        for (let r = 0; r < 3; r++) {
          const reed = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.1, 8), reedMat);
          reed.position.set(Math.cos(r * 2) * 0.08, 0.85, Math.sin(r * 2) * 0.08);
          reed.rotation.set(0.3, r * 2, -0.2);
          meshGroup.add(reed);
        }
        break;
      }

      case 'wood_statue': {
        // 5. CỤM TƯỢNG GỖ DÂN GIAN CƠ TU (Phụ nữ giã gạo & Chàng trai thổi khèn)
        const statueBase = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.12, 16), woodMat);
        statueBase.position.y = 0.06;
        meshGroup.add(statueBase);

        // Tượng 1: Người phụ nữ đứng giã cối gạo
        const womanBody = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.58, 12), woodMat);
        womanBody.position.set(-0.15, 0.41, 0);
        womanBody.castShadow = true;
        meshGroup.add(womanBody);

        const womanSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.28, 12), redMat);
        womanSkirt.position.set(-0.15, 0.26, 0);
        meshGroup.add(womanSkirt);

        const womanHead = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), woodMat);
        womanHead.position.set(-0.15, 0.78, 0);
        meshGroup.add(womanHead);

        const womanBand = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), redMat);
        womanBand.position.set(-0.15, 0.82, 0);
        meshGroup.add(womanBand);

        // Cối gỗ & chày giã gạo ở giữa
        const mortar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.28, 12), woodMat);
        mortar.position.set(0.12, 0.26, 0.05);
        meshGroup.add(mortar);

        const pestle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.65, 8), bronzeMat);
        pestle.position.set(0.06, 0.48, 0.05);
        pestle.rotation.z = -0.25;
        meshGroup.add(pestle);
        break;
      }

      case 'bamboo_flutes':
      default: {
        // 6. KHÈN BÈ & NỎ ĐI RỪNG CƠ TU
        const reedMat = new THREE.MeshStandardMaterial({ color: 0xd8b572, roughness: 0.4 });
        // Dàn ống trúc khèn ghép thành 2 hàng
        for (let p = 0; p < 8; p++) {
          const pipeH = 0.5 + p * 0.08;
          const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, pipeH, 10), reedMat);
          pipe.position.set((p - 4) * 0.035, pipeH / 2 + 0.15, (p % 2) * 0.03);
          pipe.castShadow = true;
          meshGroup.add(pipe);
        }
        // Bầu khèn bằng gỗ
        const gourd = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.18, 12), woodMat);
        gourd.position.set(-0.02, 0.35, 0.01);
        meshGroup.add(gourd);

        // Cánh cung nỏ gỗ gụ bắt chéo
        const bowCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.45, 0.65, 0.15),
          new THREE.Vector3(0, 0.8, 0.1),
          new THREE.Vector3(0.45, 0.65, 0.15)
        ]);
        const bow = new THREE.Mesh(new THREE.TubeGeometry(bowCurve, 20, 0.025, 8, false), woodMat);
        meshGroup.add(bow);
        break;
      }
    }

    modelContainer.add(meshGroup);
    pedestalObj.currentModel = meshGroup;
  }

  // ==========================================
  // XÂY DỰNG KHUNG TRANH TREO TƯỜNG (FRAMES)
  // ==========================================
  buildFrames() {
    this.config.frames.forEach(fData => {
      const group = new THREE.Group();
      group.position.set(fData.position.x, fData.position.y, fData.position.z);
      group.rotation.y = fData.rotationY;

      const fW = fData.width || 4.0;
      const fH = fData.height || 2.6;
      const border = 0.14;
      const depth = 0.08;

      // 1. Khung gỗ chạm khắc Nhà Gươl ngoài cùng + viền chỉ đồng trong
      const frameMat = this.frameWoodMat;
      const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(fW + border * 2, fH + border * 2, depth), frameMat);
      frameOuter.castShadow = true;
      group.add(frameOuter);

      const innerFillet = new THREE.Mesh(
        new THREE.BoxGeometry(fW + 0.08, fH + 0.08, depth + 0.005),
        this.brassTrimMat
      );
      group.add(innerFillet);

      // 2. Viền bo giấy dó / thổ cẩm nhạt (Passe-partout)
      const matBoard = new THREE.Mesh(new THREE.BoxGeometry(fW + 0.04, fH + 0.04, depth + 0.01), this.passePartoutMat);
      group.add(matBoard);

      // 3. Mặt Toan Tranh (Canvas)
      const canvasGeo = new THREE.PlaneGeometry(fW, fH);
      const canvasMat = new THREE.MeshStandardMaterial({
        roughness: 0.45,
        metalness: 0.05
      });
      const canvasMesh = new THREE.Mesh(canvasGeo, canvasMat);
      canvasMesh.position.z = depth / 2 + 0.012;
      group.add(canvasMesh);

      // 4. Đèn rọi tranh gắn tường (Wall-Mounted Picture Light)
      const lampArmGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.6, 8);
      const lampArm = new THREE.Mesh(lampArmGeo, this.brassTrimMat);
      lampArm.rotation.x = Math.PI / 4;
      lampArm.position.set(0, fH / 2 + border + 0.25, 0.35);
      group.add(lampArm);

      const lampHeadGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.8, 12);
      const lampHead = new THREE.Mesh(lampHeadGeo, this.brassTrimMat);
      lampHead.rotation.z = Math.PI / 2;
      lampHead.position.set(0, fH / 2 + border + 0.45, 0.55);
      group.add(lampHead);

      const bulbGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.025, 0.04),
        new THREE.MeshBasicMaterial({ color: 0xffe6b3 })
      );
      bulbGlow.position.set(0, fH / 2 + border + 0.41, 0.55);
      group.add(bulbGlow);

      // 5. Bảng thông tin tác phẩm gắn tường
      const plaqueCanvas = TextureGenerator.createPlaqueCanvas(fData.title, fData.artist, fData.year, fData.medium);
      const plaqueTex = new THREE.CanvasTexture(plaqueCanvas);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.56, 0.28),
        new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.35, metalness: 0.65 })
      );
      plaqueMesh.position.set(fW / 2 + border + 0.45, -fH / 2 + 0.1, 0.02);
      group.add(plaqueMesh);

      this.scene.add(group);

      const frameObj = {
        data: fData,
        group: group,
        canvasMesh: canvasMesh,
        plaqueMesh: plaqueMesh,
        type: 'frame',
        position: new THREE.Vector3(fData.position.x, fData.position.y, fData.position.z),
        name: fData.title
      };

      this.loadFrameImage(frameObj);

      this.frames.push(frameObj);
      this.interactiveObjects.push(frameObj);
    });
  }

  loadFrameImage(frameObj) {
    const { data, canvasMesh } = frameObj;

    if (data.imageUrl) {
      this.textureLoader.load(
        data.imageUrl,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          canvasMesh.material.map = tex;
          canvasMesh.material.needsUpdate = true;
        },
        undefined,
        (err) => {
          console.warn(`Lỗi tải ảnh tranh ${data.imageUrl}, chuyển sang tranh vẽ mẫu:`, err);
          this.setProceduralArt(frameObj);
        }
      );
    } else {
      this.setProceduralArt(frameObj);
    }
  }

  setProceduralArt(frameObj) {
    const { data, canvasMesh } = frameObj;
    const artCanvas = TextureGenerator.createArtwork(data.proceduralArtType || 'abstract_sunset', 1024, 768);
    const tex = new THREE.CanvasTexture(artCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    canvasMesh.material.map = tex;
    canvasMesh.material.needsUpdate = true;
  }

  updateExhibitMetadata(exhibitObj, title, artist, year, desc, medium = "") {
    exhibitObj.data.title = title;
    exhibitObj.data.artist = artist;
    exhibitObj.data.year = year;
    exhibitObj.data.description = desc;
    if (medium) exhibitObj.data.medium = medium;
    exhibitObj.name = title;

    const sub = exhibitObj.type === 'pedestal' ? "HIỆN VẬT VĂN HÓA CƠ TU" : (medium || "Tác phẩm trưng bày");
    const newCanvas = TextureGenerator.createPlaqueCanvas(title, artist, year, sub);
    const newTex = new THREE.CanvasTexture(newCanvas);
    exhibitObj.plaqueMesh.material.map = newTex;
    exhibitObj.plaqueMesh.material.needsUpdate = true;
  }

  setCustomModelFromBlob(pedestalObj, gltfScene, title = "") {
    const { data, modelContainer } = pedestalObj;
    while (modelContainer.children.length > 0) {
      modelContainer.remove(modelContainer.children[0]);
    }

    this.normalizeAndCenterModel(gltfScene, data.scale || 1.0, data.yOffset || 0);
    modelContainer.add(gltfScene);
    pedestalObj.currentModel = gltfScene;

    if (title) {
      this.updateExhibitMetadata(pedestalObj, title, "Nghệ nhân Tùy Biến", "2026", data.description);
    }
  }

  setCustomImageFromDataUrl(frameObj, dataUrl, title = "") {
    const { canvasMesh } = frameObj;
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      const tex = new THREE.Texture(img);
      tex.needsUpdate = true;
      tex.colorSpace = THREE.SRGBColorSpace;
      canvasMesh.material.map = tex;
      canvasMesh.material.needsUpdate = true;

      if (title) {
        this.updateExhibitMetadata(frameObj, title, "Tác giả Tùy Biến", "2026", frameObj.data.description);
      }
    };
  }

  update(delta) {
    this.pedestals.forEach(p => {
      if (p.currentModel && p.data.rotationSpeed !== 0) {
        p.currentModel.rotation.y += p.data.rotationSpeed || 0.008;
      }
    });
  }

  getNearestExhibit(playerPosition, maxDistance = 5.5) {
    let nearest = null;
    let minDist = maxDistance;
    const inSideRoom = playerPosition.x > 16.2 || playerPosition.x < -16.2 || playerPosition.z < -24.2;

    for (const obj of this.interactiveObjects) {
      if (inSideRoom && Math.abs(obj.position.x) <= 16.0 && obj.position.z >= -24.0) continue;
      const dist = playerPosition.distanceTo(obj.position);
      if (dist < minDist) {
        minDist = dist;
        nearest = obj;
      }
    }
    return nearest;
  }
}
