import * as THREE from 'three';
import { TextureGenerator } from './textures.js';

export const COTU_COSTUMES = [
  {
    id: 'default_villager',
    name: 'Trang Phục Thường Ngày',
    rarity: 'common',
    rarityLabel: 'Phổ Thông',
    description: 'Trang phục chàm đen giản dị hàng ngày của đồng bào Cơ Tu với khăn chít đầu đỏ truyền thống.',
    colors: {
      skin: 0xc68b59,
      tunic: 0x1c1a19,
      accent: 0x9b1c1c,
      trim: 0xd4af37,
      pants: 0x181615,
      headband: 0xa61e1e
    },
    colorVariants: [
      { name: 'Chàm Đen Gốc', tunic: 0x1c1a19, accent: 0x9b1c1c, trim: 0xd4af37, pants: 0x181615, headband: 0xa61e1e },
      { name: 'Rừng Xanh Trường Sơn', tunic: 0x1e3528, accent: 0xc87d28, trim: 0xf5e6c8, pants: 0x16241c, headband: 0xc87d28 },
      { name: 'Đất Đỏ Bazan', tunic: 0x4a2218, accent: 0xd4af37, trim: 0xfff0d4, pants: 0x2b1610, headband: 0xd4af37 },
      { name: 'Lam Chiều Đại Ngàn', tunic: 0x1c2c44, accent: 0xd63c3c, trim: 0xe2e8f0, pants: 0x141e2e, headband: 0xd63c3c }
    ],
    hasBeadNecklace: false,
    hasBackpack: false,
    hasFeathers: false,
    hasShoulderArmor: false,
    hasAura: false
  },
  {
    id: 'zeng_weaver',
    name: 'Thổ Cẩm Dệt Dèng Truyền Thống',
    rarity: 'common',
    rarityLabel: 'Phổ Thông',
    description: 'Áo vải bông nhuộm chàm đen dệt chèn hạt cườm trắng-đỏ tinh xảo, kèm chuỗi vòng cườm cổ.',
    colors: {
      skin: 0xc68b59,
      tunic: 0x161414,
      accent: 0xb82924,
      trim: 0xf5e6c8,
      pants: 0x1b1716,
      headband: 0x8a1c14
    },
    colorVariants: [
      { name: 'Chàm Cườm Đỏ', tunic: 0x161414, accent: 0xb82924, trim: 0xf5e6c8, pants: 0x1b1716, headband: 0x8a1c14 },
      { name: 'Thổ Cẩm Vàng Nghệ', tunic: 0x382612, accent: 0xe09f2d, trim: 0xffffff, pants: 0x24180b, headband: 0xe09f2d },
      { name: 'Chàm Ngọc Lục', tunic: 0x122b29, accent: 0x2a9d8f, trim: 0xf4e8c1, pants: 0x0e1f1e, headband: 0x2a9d8f },
      { name: 'Bạch Kim Tơ Trắng', tunic: 0x3b3836, accent: 0xc92a2a, trim: 0xffffff, pants: 0x22201f, headband: 0xf5e6c8 }
    ],
    hasBeadNecklace: true,
    hasBackpack: false,
    hasFeathers: false,
    hasShoulderArmor: false,
    hasAura: false
  },
  {
    id: 'dada_dancer',
    name: 'Vũ Điệu Dâng Trời (Da Dă)',
    rarity: 'rare',
    rarityLabel: 'Hiếm',
    description: 'Bộ lễ phục rực rỡ sắc đỏ - vàng - trắng dành cho điệu múa Da Dă đón lộc trời đại ngàn.',
    colors: {
      skin: 0xc88d5b,
      tunic: 0x8f1d18,
      accent: 0xd4af37,
      trim: 0xffffff,
      pants: 0x221816,
      headband: 0xd4af37
    },
    colorVariants: [
      { name: 'Đỏ Son Dâng Trời', tunic: 0x8f1d18, accent: 0xd4af37, trim: 0xffffff, pants: 0x221816, headband: 0xd4af37 },
      { name: 'Ánh Dương Rực Rỡ', tunic: 0xb5651d, accent: 0xffd166, trim: 0xfff8e7, pants: 0x2e1c0e, headband: 0xffd166 },
      { name: 'Tím Hoàng Hôn', tunic: 0x4b1d52, accent: 0xe0aaff, trim: 0xffffff, pants: 0x210f24, headband: 0xe0aaff },
      { name: 'Thanh Thiên Suối Nguồn', tunic: 0x164e63, accent: 0x38bdf8, trim: 0xf0f9ff, pants: 0x0f2936, headband: 0x38bdf8 }
    ],
    hasBeadNecklace: true,
    hasBackpack: false,
    hasFeathers: true,
    hasShoulderArmor: false,
    hasAura: false
  },
  {
    id: 'tantung_warrior',
    name: 'Tráng Sĩ Tân Tung Đại Ngàn',
    rarity: 'rare',
    rarityLabel: 'Hiếm',
    description: 'Khố thổ cẩm chơ-đooh đỏ thẫm, dải băng chéo ngực dệt cườm và gùi mây tre sau lưng.',
    colors: {
      skin: 0xbe7e4c,
      tunic: 0x3a2016,
      accent: 0xb5241e,
      trim: 0xd4af37,
      pants: 0x7c1915,
      headband: 0x9b1c1c
    },
    colorVariants: [
      { name: 'Huyết Chiến Chơ-Đooh', tunic: 0x3a2016, accent: 0xb5241e, trim: 0xd4af37, pants: 0x7c1915, headband: 0x9b1c1c },
      { name: 'Hắc Ưng Bóng Đêm', tunic: 0x171717, accent: 0x52525b, trim: 0xfbbf24, pants: 0x27272a, headband: 0xfbbf24 },
      { name: 'Lục Lâm Dũng Sĩ', tunic: 0x1b3b2b, accent: 0x15803d, trim: 0xfde047, pants: 0x142b1f, headband: 0x22c55e },
      { name: 'Đồng Hun Cổ Đại', tunic: 0x5c3a21, accent: 0xd97706, trim: 0xfef3c7, pants: 0x3b2313, headband: 0xd97706 }
    ],
    hasBeadNecklace: true,
    hasBackpack: true,
    hasFeathers: true,
    hasShoulderArmor: false,
    hasAura: false
  },
  {
    id: 'hatly_artisan',
    name: 'Nghệ Nhân Hát Lý & Đánh Chiêng',
    rarity: 'epic',
    rarityLabel: 'Sử Thi',
    description: 'Áo choàng zơ-rơ viền vàng kim, hoa văn kỷ hà tinh xảo cùng vòng tay đồng cổ và gùi lễ hội.',
    colors: {
      skin: 0xc48856,
      tunic: 0x1a1514,
      accent: 0xc92a2a,
      trim: 0xffd166,
      pants: 0x151211,
      headband: 0xc92a2a
    },
    colorVariants: [
      { name: 'Huyền Kim Zơ-Rơ', tunic: 0x1a1514, accent: 0xc92a2a, trim: 0xffd166, pants: 0x151211, headband: 0xc92a2a },
      { name: 'Lam Ngọc Thanh Âm', tunic: 0x0f2942, accent: 0x0284c7, trim: 0xfde047, pants: 0x0b1c2e, headband: 0x38bdf8 },
      { name: 'Chu Sa Lễ Hội', tunic: 0x7f1d1d, accent: 0xf59e0b, trim: 0xffffff, pants: 0x450a0a, headband: 0xf59e0b },
      { name: 'Bạch Ngân Trăng Rằm', tunic: 0x334155, accent: 0x94a3b8, trim: 0xf8fafc, pants: 0x1e293b, headband: 0xe2e8f0 }
    ],
    hasBeadNecklace: true,
    hasBackpack: true,
    hasFeathers: true,
    hasShoulderArmor: true,
    hasAura: false
  },
  {
    id: 'village_elder',
    name: 'Già Làng Truyền Thuyết Xứ Cơ Tu',
    rarity: 'legendary',
    rarityLabel: 'Huyền Thoại',
    description: 'Đại lễ phục tối cao với mũ lông chim Trơ-đưng uy nghi, giáp vai đồng hun và hào quang linh thiêng.',
    colors: {
      skin: 0xc08250,
      tunic: 0x7a1411,
      accent: 0xd4af37,
      trim: 0xfff3cc,
      pants: 0x1a1210,
      headband: 0xd4af37
    },
    colorVariants: [
      { name: 'Hoàng Kim Lửa Thiêng', tunic: 0x7a1411, accent: 0xd4af37, trim: 0xfff3cc, pants: 0x1a1210, headband: 0xd4af37 },
      { name: 'Ngọc Bích Trường Tồn', tunic: 0x064e3b, accent: 0x10b981, trim: 0xfef08a, pants: 0x042f2e, headband: 0x34d399 },
      { name: 'Tử Kim Đế Vương', tunic: 0x3b0764, accent: 0xc084fc, trim: 0xfde047, pants: 0x1e0536, headband: 0xd8b4fe },
      { name: 'Bạch Hổ Huyền Thoại', tunic: 0x475569, accent: 0xfbbf24, trim: 0xffffff, pants: 0x0f172a, headband: 0xffffff }
    ],
    hasBeadNecklace: true,
    hasBackpack: true,
    hasFeathers: true,
    hasShoulderArmor: true,
    hasAura: true
  }
];

let sharedBrocadeTexture = null;
function getBrocadeTexture() {
  if (!sharedBrocadeTexture) {
    const canvas = TextureGenerator.createCotuPatternTexture(256, 256);
    sharedBrocadeTexture = new THREE.CanvasTexture(canvas);
    sharedBrocadeTexture.wrapS = THREE.RepeatWrapping;
    sharedBrocadeTexture.wrapT = THREE.RepeatWrapping;
    sharedBrocadeTexture.repeat.set(2, 2);
  }
  return sharedBrocadeTexture;
}

/**
 * Tạo mô hình nhân vật 3D Cơ Tu đồ họa nâng cấp với khớp tay/chân, màu sắc (0..3) và giới tính ('male' | 'female')
 */
export function buildCotuCharacterMesh(costume, colorIndex = 0, gender = 'male') {
  const isFemale = gender === 'female';
  const baseC = costume.colors;
  const variant = costume.colorVariants && costume.colorVariants[colorIndex]
    ? costume.colorVariants[colorIndex]
    : baseC;
  const c = {
    skin: baseC.skin,
    tunic: variant.tunic ?? baseC.tunic,
    accent: variant.accent ?? baseC.accent,
    trim: variant.trim ?? baseC.trim,
    pants: variant.pants ?? baseC.pants,
    headband: variant.headband ?? baseC.headband
  };

  const brocadeTex = getBrocadeTexture();
  const group = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: c.skin, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x141110, roughness: 0.85 });
  const tunicMat = new THREE.MeshStandardMaterial({
    color: c.tunic,
    map: costume.id === 'default_villager' ? null : brocadeTex,
    roughness: 0.72
  });
  const accentMat = new THREE.MeshStandardMaterial({ color: c.accent, roughness: 0.6 });
  const trimMat = new THREE.MeshStandardMaterial({ color: c.trim, roughness: 0.38, metalness: 0.35 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: c.pants, roughness: 0.78 });
  const headbandMat = new THREE.MeshStandardMaterial({ color: c.headband, roughness: 0.6 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.82 });

  // 1. Thân áo (Torso) theo vóc dáng Nam / Nữ
  const torsoTopR = isFemale ? 0.205 : 0.24;
  const torsoBotR = isFemale ? 0.175 : 0.21;
  const torsoScaleX = isFemale ? 1.02 : 1.12;

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(torsoTopR, torsoBotR, 0.56, 12), tunicMat);
  torso.scale.set(torsoScaleX, 1, 0.74);
  torso.position.y = 1.06;
  torso.castShadow = true;
  group.add(torso);

  // Dải thổ cẩm ngang ngực & thắt lưng
  const chestBand = new THREE.Mesh(new THREE.CylinderGeometry(torsoTopR + 0.005, torsoTopR - 0.005, 0.13, 12), accentMat);
  chestBand.scale.set(torsoScaleX + 0.01, 1, 0.76);
  chestBand.position.y = 1.13;
  group.add(chestBand);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(torsoBotR + 0.01, torsoBotR + 0.015, 0.09, 12), trimMat);
  belt.scale.set(torsoScaleX + 0.01, 1, 0.76);
  belt.position.y = 0.8;
  group.add(belt);

  // Tà váy dài (Nữ) hoặc khố thổ cẩm (Nam) + Tấm choàng & tua rua
  if (isFemale) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.31, 0.58, 16), tunicMat);
    skirt.scale.set(1.04, 1, 0.84);
    skirt.position.y = 0.5;
    skirt.castShadow = true;
    group.add(skirt);

    const skirtHem = new THREE.Mesh(new THREE.CylinderGeometry(0.305, 0.315, 0.08, 16), accentMat);
    skirtHem.scale.set(1.04, 1, 0.84);
    skirtHem.position.y = 0.24;
    group.add(skirtHem);
  } else {
    const loincloth = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.28, 12), accentMat);
    loincloth.scale.set(1.12, 1, 0.78);
    loincloth.position.y = 0.66;
    loincloth.castShadow = true;
    group.add(loincloth);
  }

  // Tấm choàng thổ cẩm phía trước & sau
  [0.19, -0.19].forEach(pz => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.17, isFemale ? 0.48 : 0.34, 0.03), trimMat);
    panel.position.set(0, isFemale ? 0.54 : 0.62, isFemale ? pz * 1.18 : pz);
    group.add(panel);
  });

  // Tua rua trang trí gấu áo (Tassels)
  for (let t = -3; t <= 3; t++) {
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.1, 6), trimMat);
    tassel.position.set(t * 0.06, isFemale ? 0.19 : 0.49, isFemale ? 0.23 : 0.19);
    group.add(tassel);
  }

  // Dải băng cườm chéo ngực + mặt đồng hộ mệnh (cho trang phục có hoa văn)
  if (costume.id !== 'default_villager') {
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 0.34), trimMat);
    sash.position.set(0, 1.07, 0);
    sash.rotation.z = 0.48;
    group.add(sash);

    const chestMedallion = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 14), brassMat);
    chestMedallion.rotation.x = Math.PI / 2;
    chestMedallion.position.set(0, 1.12, 0.19);
    group.add(chestMedallion);
  }

  // Áo choàng lưng zơ-rơ (cho Sử Thi / Huyền Thoại)
  if (costume.rarity === 'epic' || costume.rarity === 'legendary') {
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.04), accentMat);
    cape.position.set(0, 0.96, -0.2);
    cape.rotation.x = 0.08;
    cape.castShadow = true;
    group.add(cape);

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.018, 8, 24),
      new THREE.MeshBasicMaterial({ color: c.trim, transparent: true, opacity: 0.7 })
    );
    haloRing.position.set(0, 1.48, -0.22);
    group.add(haloRing);
  }

  // Vòng cườm ngũ sắc đeo cổ (kết hạt cườm 3D nổi khối)
  if (costume.hasBeadNecklace) {
    const neckColors = [c.accent, c.trim, 0xf1faee];
    neckColors.forEach((col, idx) => {
      const beadMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.25 });
      const radius = 0.145 + idx * 0.026;
      const beadCount = 12 + idx * 2;
      for (let b = 0; b < beadCount; b++) {
        const ang = (b / beadCount) * Math.PI * 2;
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 6), beadMat);
        bead.position.set(
          Math.sin(ang) * radius,
          1.31 - idx * 0.032 - Math.cos(ang) * 0.03,
          Math.cos(ang) * radius * 0.78 + 0.03
        );
        group.add(bead);
      }
    });
  }

  // Giáp vai đồng hun (cho Sử Thi / Huyền Thoại)
  if (costume.hasShoulderArmor) {
    [-0.27, 0.27].forEach(sx => {
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), brassMat);
      pauldron.position.set(sx, 1.32, 0);
      pauldron.castShadow = true;
      group.add(pauldron);
    });
  }

  // Cổ áo thổ cẩm chữ V (tạo chiều sâu trang phục)
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.028, 8, 16),
    trimMat
  );
  collar.rotation.x = Math.PI / 2 + 0.15;
  collar.position.set(0, 1.33, 0.01);
  group.add(collar);

  // 2. Cổ & Đầu chi tiết (lông mày, mũi, miệng, khuyên tai, tóc búi, khăn chít đầu, lông chim)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 10), skinMat);
  neck.position.y = 1.38;
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), skinMat);
  head.position.y = 1.56;
  head.castShadow = true;
  group.add(head);

  // Mái tóc & búi tóc sau gáy
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.172, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hairMat
  );
  hairCap.position.y = 1.57;
  hairCap.rotation.x = -0.2;
  group.add(hairCap);

  if (isFemale) {
    // Tóc dài buông sau lưng + trâm cài đầu
    const longHair = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.1), hairMat);
    longHair.position.set(0, 1.38, -0.16);
    longHair.rotation.x = 0.1;
    group.add(longHair);

    const hairPin = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.26, 6), brassMat);
    hairPin.rotation.z = Math.PI / 3;
    hairPin.position.set(0.06, 1.62, -0.15);
    group.add(hairPin);
  } else {
    const hairBun = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), hairMat);
    hairBun.position.set(0, 1.54, -0.17);
    group.add(hairBun);
  }

  // Đôi mắt, lông mày, sống mũi & miệng cười nhẹ
  const eyeGeo = new THREE.SphereGeometry(0.018, 6, 6);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const browGeo = new THREE.BoxGeometry(0.045, 0.012, 0.014);
  [-0.055, 0.055].forEach(ex => {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(ex, 1.57, 0.148);
    group.add(eye);

    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.position.set(ex, 1.605, 0.152);
    group.add(brow);
  });

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.04, 6), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 1.545, 0.168);
  group.add(nose);

  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.01, 0.01), new THREE.MeshBasicMaterial({ color: 0x6e2c23 }));
  mouth.position.set(0, 1.495, 0.153);
  group.add(mouth);

  // Khuyên tai đồng/ngà truyền thống
  [-0.168, 0.168].forEach(earX => {
    const earring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 10), brassMat);
    earring.rotation.y = Math.PI / 2;
    earring.position.set(earX, 1.53, 0);
    group.add(earring);
  });

  // Khăn chít đầu thổ cẩm 2 tầng
  const headband = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.085, 16), headbandMat);
  headband.position.y = 1.62;
  group.add(headband);

  const headbandTrim = new THREE.Mesh(new THREE.TorusGeometry(0.178, 0.014, 6, 18), trimMat);
  headbandTrim.rotation.x = Math.PI / 2;
  headbandTrim.position.y = 1.62;
  group.add(headbandTrim);

  // Lông chim Trơ-đưng xòe quạt trên khăn đầu
  if (costume.hasFeathers) {
    const featherMat1 = new THREE.MeshStandardMaterial({ color: c.trim, roughness: 0.55, side: THREE.DoubleSide });
    const featherMat2 = new THREE.MeshStandardMaterial({ color: c.accent, roughness: 0.55, side: THREE.DoubleSide });
    const angles = (costume.rarity === 'epic' || costume.rarity === 'legendary')
      ? [-0.45, -0.2, 0, 0.2, 0.45]
      : [-0.25, 0.25];
    angles.forEach((ang, i) => {
      const feather = new THREE.Mesh(
        new THREE.ConeGeometry(0.032, 0.32, 5),
        i % 2 === 0 ? featherMat1 : featherMat2
      );
      feather.position.set(Math.sin(ang) * 0.14, 1.78 + (ang === 0 ? 0.04 : 0), -0.05);
      feather.rotation.z = -ang;
      feather.rotation.x = -0.2;
      group.add(feather);
    });
  }

  // 3. Tay trái & Tay phải chi tiết (bắp tay, khuỷu tay, vòng đồng & bàn tay)
  const createArm = (side) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * (isFemale ? 0.25 : 0.29), 1.3, 0);

    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), skinMat);
    armPivot.add(shoulderCap);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.24, 10), skinMat);
    upperArm.position.y = -0.12;
    upperArm.castShadow = true;
    armPivot.add(upperArm);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.042, 0.23, 10), skinMat);
    forearm.position.y = -0.34;
    forearm.castShadow = true;
    armPivot.add(forearm);

    const bracelet = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.013, 6, 12), brassMat);
    bracelet.rotation.x = Math.PI / 2;
    bracelet.position.y = -0.39;
    armPivot.add(bracelet);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), skinMat);
    hand.scale.set(0.85, 1.15, 0.75);
    hand.position.y = -0.47;
    armPivot.add(hand);

    return armPivot;
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  group.add(leftArm);
  group.add(rightArm);

  // Gậy / Giáo nghi lễ cầm tay cho Chiến Binh, Nghệ Nhân & Già Làng
  if (costume.id === 'tantung_warrior' || costume.id === 'village_elder' || costume.id === 'hatly_artisan') {
    const staff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.02, 1.55, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a2c16, roughness: 0.7 })
    );
    staff.position.set(0.02, -0.12, 0.08);
    staff.rotation.x = 0.25;
    rightArm.add(staff);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.14, 6), brassMat);
    tip.position.set(0.02, 0.68, 0.28);
    tip.rotation.x = 0.25;
    rightArm.add(tip);
  }

  // 4. Chân trái & Chân phải chi tiết (đùi, đầu gối, xà cạp thổ cẩm, vòng chân & dép mây)
  const createLeg = (side) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.12, 0.72, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.064, 0.34, 10), pantsMat);
    thigh.position.y = -0.17;
    thigh.castShadow = true;
    legPivot.add(thigh);

    const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.052, 0.34, 10), skinMat);
    calf.position.y = -0.5;
    calf.castShadow = true;
    legPivot.add(calf);

    const legWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.06, 0.22, 10), accentMat);
    legWrap.position.y = -0.5;
    legPivot.add(legWrap);

    const ankleRing = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.01, 6, 12), brassMat);
    ankleRing.rotation.x = Math.PI / 2;
    ankleRing.position.y = -0.63;
    legPivot.add(ankleRing);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.065, 0.2), new THREE.MeshStandardMaterial({ color: 0x4a2c16 }));
    foot.position.set(0, -0.685, 0.03);
    legPivot.add(foot);

    return legPivot;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  group.add(leftLeg);
  group.add(rightLeg);

  // 5. Gùi mây tre đan đeo sau lưng
  if (costume.hasBackpack) {
    const basketMat = new THREE.MeshStandardMaterial({ color: 0x7c5329, roughness: 0.8 });
    const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.36, 10), basketMat);
    basket.position.set(0, 1.08, -0.22);
    basket.rotation.x = 0.12;
    basket.castShadow = true;
    group.add(basket);

    const basketRim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.018, 6, 12), trimMat);
    basketRim.rotation.x = Math.PI / 2 + 0.12;
    basketRim.position.set(0, 1.26, -0.2);
    group.add(basketRim);
  }

  // 6. Hào quang vàng cho trang phục Huyền Thoại
  if (costume.hasAura) {
    const auraRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.55, 24),
      new THREE.MeshBasicMaterial({ color: c.accent, transparent: true, opacity: 0.48, side: THREE.DoubleSide })
    );
    auraRing.rotation.x = -Math.PI / 2;
    auraRing.position.y = 0.03;
    group.add(auraRing);
  }

  return {
    group,
    limbs: { leftArm, rightArm, leftLeg, rightLeg }
  };
}
