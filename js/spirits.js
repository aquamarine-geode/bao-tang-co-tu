import * as THREE from 'three';

export const COTU_SPIRITS = [
  {
    id: 'forest_firefly',
    name: 'Tinh Linh Đom Đóm Rừng Già',
    rarity: 'common',
    rarityLabel: 'Phổ Thông',
    description: 'Đom đóm ánh sáng xanh vàng dẫn lối trong đêm đại ngàn Trường Sơn.',
    type: 'firefly',
    colorVariants: [
      { name: 'Ánh Lân Vàng', primary: 0xffd166, secondary: 0x80ed99, glow: 0xffb703 },
      { name: 'Lam Ngọc Suối Đêm', primary: 0x48cae4, secondary: 0x90e0ef, glow: 0x00b4d8 },
      { name: 'Hồng Hoa Rừng', primary: 0xff758f, secondary: 0xffb3c1, glow: 0xff4d6d },
      { name: 'Tử Đằng Huyền Ảo', primary: 0xc77dff, secondary: 0xe0aaff, glow: 0x9d4edd }
    ]
  },
  {
    id: 'trodung_bird',
    name: 'Linh Điểu Chim Trơ-Đưng',
    rarity: 'common',
    rarityLabel: 'Phổ Thông',
    description: 'Loài chim thiêng biểu tượng hòa bình và thủy chung trong văn hóa Cơ Tu.',
    type: 'bird',
    colorVariants: [
      { name: 'Trơ-Đưng Đỏ Trắng', primary: 0xf5e6c8, secondary: 0xc92a2a, glow: 0xffaa44 },
      { name: 'Phượng Hoàng Lửa', primary: 0xff9f1c, secondary: 0xd62828, glow: 0xff5400 },
      { name: 'Thanh Tước Rừng Xanh', primary: 0x2ec4b6, secondary: 0x011627, glow: 0x48cae4 },
      { name: 'Bạch Điểu Tuyết Sơn', primary: 0xffffff, secondary: 0x94a3b8, glow: 0xe2e8f0 }
    ]
  },
  {
    id: 'bamboo_flute_spirit',
    name: 'Tinh Linh Sáo Trúc Suối Nguồn',
    rarity: 'rare',
    rarityLabel: 'Hiếm',
    description: 'Linh hồn của tiếng khèn bè và sáo trúc vang vọng bên bờ suối mát lành.',
    type: 'flute',
    colorVariants: [
      { name: 'Trúc Vàng Suối Mát', primary: 0x90be6d, secondary: 0xf9c74f, glow: 0x43aa8b },
      { name: 'Ngọc Bích Đại Ngàn', primary: 0x2a9d8f, secondary: 0xe9c46a, glow: 0x2ec4b6 },
      { name: 'Hổ Phách Nắng Chiều', primary: 0xf4a261, secondary: 0xe76f51, glow: 0xff9f1c },
      { name: 'Thủy Tinh Trăng Rằm', primary: 0x64dfdf, secondary: 0xffffff, glow: 0x80ffdb }
    ]
  },
  {
    id: 'hearth_flame_spirit',
    name: 'Tiểu Thần Lửa Bếp Gươl',
    rarity: 'rare',
    rarityLabel: 'Hiếm',
    description: 'Ngọn lửa thiêng ấm áp luôn cháy rực giữa gian chính Nhà Gươl.',
    type: 'flame',
    colorVariants: [
      { name: 'Hỏa Diệm Đỏ Cam', primary: 0xff6b1a, secondary: 0xffd166, glow: 0xff4500 },
      { name: 'Thanh Hỏa Huyền Bí', primary: 0x00b4d8, secondary: 0xcaf0f8, glow: 0x0077b6 },
      { name: 'Tử Hỏa Linh Khí', primary: 0x9d4edd, secondary: 0xff9ebb, glow: 0x7b2cbf },
      { name: 'Bạch Kim Thái Dương', primary: 0xfff3b0, secondary: 0xffffff, glow: 0xffd166 }
    ]
  },
  {
    id: 'gong_resonance_spirit',
    name: 'Linh Hồn Cồng Chiêng Cổ',
    rarity: 'epic',
    rarityLabel: 'Sử Thi',
    description: 'Tinh linh mang âm vang trầm hùng của bộ cồng chiêng cổ dẫn nhịp Tân Tung Da Dă.',
    type: 'gong',
    colorVariants: [
      { name: 'Đồng Cổ Hoàng Kim', primary: 0xd4af37, secondary: 0x9b1c1c, glow: 0xffb703 },
      { name: 'Xích Đồng Lửa Thiêng', primary: 0xe76f51, secondary: 0x264653, glow: 0xf4a261 },
      { name: 'Hàn Băng Thanh Âm', primary: 0x38bdf8, secondary: 0x1e3a8a, glow: 0x7dd3fc },
      { name: 'Bạch Ngân Cổ Tự', primary: 0xe2e8f0, secondary: 0x475569, glow: 0xffffff }
    ]
  },
  {
    id: 'giang_guardian_spirit',
    name: 'Thần Rừng Giàng Trường Sơn',
    rarity: 'legendary',
    rarityLabel: 'Huyền Thoại',
    description: 'Tinh linh hộ mệnh tối cao của núi rừng Trường Sơn với cặp sừng trâu và hào quang thần thánh.',
    type: 'guardian',
    colorVariants: [
      { name: 'Thánh Quang Trường Sơn', primary: 0xffd166, secondary: 0xb8281a, glow: 0xff9f1c },
      { name: 'Ngọc Lục Thần Rừng', primary: 0x10b981, secondary: 0xfef08a, glow: 0x34d399 },
      { name: 'Tử Quang Đế Vương', primary: 0xc084fc, secondary: 0xfde047, glow: 0xa855f7 },
      { name: 'Thiên Sứ Bạch Kim', primary: 0xffffff, secondary: 0x38bdf8, glow: 0xe0f2fe }
    ]
  }
];

/**
 * Tạo mô hình 3D Tinh Linh đồng hành Cơ Tu (kèm dữ liệu anim để vỗ cánh / xoay)
 */
export function buildCotuSpiritMesh(spirit, colorIndex = 0) {
  const v = spirit.colorVariants?.[colorIndex] || spirit.colorVariants[0];
  const group = new THREE.Group();

  const mainMat = new THREE.MeshStandardMaterial({
    color: v.primary,
    emissive: v.glow,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.35
  });

  const secMat = new THREE.MeshStandardMaterial({
    color: v.secondary,
    emissive: v.glow,
    emissiveIntensity: 0.25,
    roughness: 0.4,
    side: THREE.DoubleSide
  });

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const animParts = { leftWing: null, rightWing: null, orbitRing: null };

  // Thân chính tùy theo loại Tinh Linh (chi tiết cao)
  if (spirit.type === 'bird' || spirit.type === 'guardian') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), mainMat);
    body.scale.set(0.95, 1.05, 1.28);
    group.add(body);

    const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), secMat);
    chestGem.position.set(0, -0.02, 0.21);
    group.add(chestGem);

    // Mào đầu + mỏ hoặc sừng trâu hộ mệnh
    if (spirit.type === 'bird') {
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 5), secMat);
      crest.position.set(0, 0.22, 0.04);
      crest.rotation.x = -0.35;
      group.add(crest);

      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.13, 6), secMat);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.02, 0.25);
      group.add(beak);
    } else {
      [-0.14, 0.14].forEach((hx, i) => {
        const horn = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.022, 8, 14, Math.PI * 0.72), secMat);
        horn.position.set(hx, 0.19, 0.02);
        horn.rotation.z = i === 0 ? Math.PI * 0.85 : -Math.PI * 0.85;
        group.add(horn);
      });
      const crownGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), secMat);
      crownGem.position.set(0, 0.22, 0.08);
      group.add(crownGem);
    }

    // Đôi cánh 2 tầng vỗ được
    const makeWing = (side) => {
      const wPivot = new THREE.Group();
      wPivot.position.set(side * 0.18, 0.04, 0);
      const primary = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, 0.15), secMat);
      primary.position.set(side * 0.14, 0, 0);
      wPivot.add(primary);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 4), mainMat);
      tip.rotation.z = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      tip.position.set(side * 0.32, 0, -0.02);
      wPivot.add(tip);
      return wPivot;
    };

    const leftWing = makeWing(-1);
    const rightWing = makeWing(1);
    group.add(leftWing);
    group.add(rightWing);

    animParts.leftWing = leftWing;
    animParts.rightWing = rightWing;
  } else if (spirit.type === 'gong') {
    const gong = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24), mainMat);
    gong.rotation.x = Math.PI / 2;
    group.add(gong);

    const gongRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 8, 24), secMat);
    gongRim.position.z = 0.025;
    group.add(gongRim);

    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), secMat);
    boss.position.z = 0.035;
    group.add(boss);

    [-0.1, 0.1].forEach(tx => {
      const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.008, 0.16, 6), secMat);
      tassel.position.set(tx, -0.3, 0);
      group.add(tassel);
    });
  } else if (spirit.type === 'flame') {
    const core = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 12), mainMat);
    group.add(core);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 10), secMat);
    inner.position.y = -0.04;
    group.add(inner);
    [-0.12, 0.12].forEach((fx, i) => {
      const sideFlame = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 8), mainMat);
      sideFlame.position.set(fx, -0.06, 0);
      sideFlame.rotation.z = i === 0 ? 0.28 : -0.28;
      group.add(sideFlame);
    });
  } else if (spirit.type === 'flute') {
    for (let i = -2; i <= 2; i++) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.38 - Math.abs(i) * 0.05, 8), mainMat);
      pipe.position.set(i * 0.062, 0, 0);
      group.add(pipe);
    }
    const bindBand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.07), secMat);
    bindBand.position.y = -0.04;
    group.add(bindBand);
  } else {
    // Firefly
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), mainMat);
    group.add(orb);
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), secMat);
    tail.position.set(0, -0.08, -0.15);
    group.add(tail);
    const wingMat = new THREE.MeshBasicMaterial({ color: v.secondary, transparent: true, opacity: 0.65, side: THREE.DoubleSide });
    const leftWing = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.1), wingMat);
    leftWing.position.set(-0.18, 0.08, -0.02);
    group.add(leftWing);
    const rightWing = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.1), wingMat);
    rightWing.position.set(0.18, 0.08, -0.02);
    group.add(rightWing);
    animParts.leftWing = leftWing;
    animParts.rightWing = rightWing;
  }

  // Đôi mắt dễ thương
  [-0.06, 0.06].forEach(ex => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), eyeMat);
    eye.position.set(ex, 0.05, 0.16);
    group.add(eye);
  });

  // Vòng hào quang xoay quanh tinh linh + 3 hạt linh khí vệ tinh
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.015, 8, 24),
    new THREE.MeshBasicMaterial({ color: v.glow, transparent: true, opacity: 0.78 })
  );
  ring.rotation.x = Math.PI / 2.4;
  group.add(ring);

  const moteGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const moteMat = new THREE.MeshBasicMaterial({ color: v.secondary });
  for (let m = 0; m < 3; m++) {
    const a = (m * Math.PI * 2) / 3;
    const mote = new THREE.Mesh(moteGeo, moteMat);
    mote.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0);
    ring.add(mote);
  }

  // Đuôi lông vũ cho Chim Trơ-Đưng & Thần Rừng
  if (spirit.type === 'bird' || spirit.type === 'guardian') {
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 6), secMat);
    tail.rotation.x = -Math.PI / 2.3;
    tail.position.set(0, -0.04, -0.26);
    group.add(tail);
  }
  animParts.orbitRing = ring;

  return { group, animParts };
}
