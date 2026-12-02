import * as THREE from 'three';
import { COTU_COSTUMES, buildCotuCharacterMesh } from './costumes.js';
import { COTU_SPIRITS, buildCotuSpiritMesh } from './spirits.js';

export class GachaShopManager {
  constructor(controls, curator, architecture, audio) {
    this.controls = controls;
    this.curator = curator;
    this.architecture = architecture;
    this.audio = audio;

    this.activeTab = 'costumes'; // 'costumes' | 'spirits'
    this.playerGender = 'male'; // 'male' | 'female'
    this.bonusStars = 3; // Tặng 3 sao chào mừng để người chơi thử quay Gacha ngay
    this.spentStars = 0;

    // Trạng thái Trang phục
    this.unlockedIds = new Set(['default_villager']);
    this.unlockedColors = { default_villager: 1 };
    this.selectedColorMap = { default_villager: 0 };
    this.equippedId = 'default_villager';
    this.previewCostumeId = 'default_villager';

    // Trạng thái Tinh Linh
    this.unlockedSpiritIds = new Set();
    this.unlockedSpiritColors = {};
    this.selectedSpiritColorMap = {};
    this.equippedSpiritId = null;
    this.previewSpiritId = COTU_SPIRITS[0].id;

    this.previewRenderer = null;
    this.previewScene = null;
    this.previewCamera = null;
    this.previewModel = null;
    this.previewSpiritAnim = null;
    this.previewAnimId = null;

    this.loadState();
    this.applyEquippedCostume();
    this.applyEquippedSpirit();
    this.initDOM();
    this.initPreview3D();
  }

  loadState() {
    try {
      const savedSpent = localStorage.getItem('cotu_spent_stars');
      if (savedSpent !== null) this.spentStars = parseInt(savedSpent, 10) || 0;

      const savedUnlocked = localStorage.getItem('cotu_unlocked_costumes');
      if (savedUnlocked) {
        this.unlockedIds = new Set(['default_villager', ...JSON.parse(savedUnlocked)]);
      }

      const savedColors = localStorage.getItem('cotu_unlocked_colors');
      if (savedColors) {
        this.unlockedColors = { default_villager: 1, ...JSON.parse(savedColors) };
      } else {
        this.unlockedIds.forEach(id => {
          if (!this.unlockedColors[id]) this.unlockedColors[id] = 1;
        });
      }

      const savedSelectedColors = localStorage.getItem('cotu_selected_colors');
      if (savedSelectedColors) {
        this.selectedColorMap = { default_villager: 0, ...JSON.parse(savedSelectedColors) };
      }

      const savedEquipped = localStorage.getItem('cotu_equipped_costume');
      if (savedEquipped && this.unlockedIds.has(savedEquipped)) {
        this.equippedId = savedEquipped;
        this.previewCostumeId = savedEquipped;
      }

      const savedGender = localStorage.getItem('cotu_player_gender');
      if (savedGender === 'male' || savedGender === 'female') {
        this.playerGender = savedGender;
      }

      // Tinh Linh
      const savedSpirits = localStorage.getItem('cotu_unlocked_spirits');
      if (savedSpirits) {
        this.unlockedSpiritIds = new Set(JSON.parse(savedSpirits));
      }

      const savedSpiritColors = localStorage.getItem('cotu_unlocked_spirit_colors');
      if (savedSpiritColors) {
        this.unlockedSpiritColors = JSON.parse(savedSpiritColors);
      }

      const savedSelectedSpiritColors = localStorage.getItem('cotu_selected_spirit_colors');
      if (savedSelectedSpiritColors) {
        this.selectedSpiritColorMap = JSON.parse(savedSelectedSpiritColors);
      }

      const savedEquippedSpirit = localStorage.getItem('cotu_equipped_spirit');
      if (savedEquippedSpirit && this.unlockedSpiritIds.has(savedEquippedSpirit)) {
        this.equippedSpiritId = savedEquippedSpirit;
        this.previewSpiritId = savedEquippedSpirit;
      }
    } catch (e) {
      console.warn('Lỗi đọc dữ liệu Shop Gacha:', e);
    }
  }

  saveState() {
    try {
      localStorage.setItem('cotu_spent_stars', this.spentStars.toString());
      localStorage.setItem('cotu_unlocked_costumes', JSON.stringify([...this.unlockedIds]));
      localStorage.setItem('cotu_unlocked_colors', JSON.stringify(this.unlockedColors));
      localStorage.setItem('cotu_selected_colors', JSON.stringify(this.selectedColorMap));
      localStorage.setItem('cotu_equipped_costume', this.equippedId);
      localStorage.setItem('cotu_player_gender', this.playerGender);

      localStorage.setItem('cotu_unlocked_spirits', JSON.stringify([...this.unlockedSpiritIds]));
      localStorage.setItem('cotu_unlocked_spirit_colors', JSON.stringify(this.unlockedSpiritColors));
      localStorage.setItem('cotu_selected_spirit_colors', JSON.stringify(this.selectedSpiritColorMap));
      if (this.equippedSpiritId) {
        localStorage.setItem('cotu_equipped_spirit', this.equippedSpiritId);
      } else {
        localStorage.removeItem('cotu_equipped_spirit');
      }
    } catch (e) {
      console.warn('Lỗi lưu dữ liệu Shop Gacha:', e);
    }
  }

  getAvailableStars() {
    const earned = this.curator ? this.curator.earnedStars : 0;
    return Math.max(0, earned + this.bonusStars - this.spentStars);
  }

  getUnlockedColorCount(itemId, isSpirit = false) {
    const unlockedSet = isSpirit ? this.unlockedSpiritIds : this.unlockedIds;
    const colorMap = isSpirit ? this.unlockedSpiritColors : this.unlockedColors;
    if (!unlockedSet.has(itemId)) return 0;
    return Math.min(4, Math.max(1, colorMap[itemId] || 1));
  }

  getSelectedColorIndex(itemId, isSpirit = false) {
    const maxUnlocked = this.getUnlockedColorCount(itemId, isSpirit);
    const selMap = isSpirit ? this.selectedSpiritColorMap : this.selectedColorMap;
    const idx = selMap[itemId] || 0;
    return maxUnlocked > 0 ? Math.min(idx, maxUnlocked - 1) : 0;
  }

  applyEquippedCostume() {
    const costume = COTU_COSTUMES.find(c => c.id === this.equippedId) || COTU_COSTUMES[0];
    const colorIdx = this.getSelectedColorIndex(costume.id, false);
    if (this.controls) {
      this.controls.setCostume(costume, colorIdx, this.playerGender);
    }
  }

  setGender(gender) {
    if (gender !== 'male' && gender !== 'female') return;
    this.playerGender = gender;
    this.saveState();
    this.applyEquippedCostume();
    this.updateGenderButtons();
    if (this.activeTab === 'costumes') {
      this.setPreviewItem(this.previewCostumeId, false);
    }
    if (this.curator) {
      this.curator.showStarToast(gender === 'female' ? '👩 Đã đổi nhân vật sang Nữ Cơ Tu' : '👨 Đã đổi nhân vật sang Nam Cơ Tu');
    }
  }

  updateGenderButtons() {
    const maleBtn = document.getElementById('gender-male-btn');
    const femaleBtn = document.getElementById('gender-female-btn');
    if (maleBtn) maleBtn.classList.toggle('active', this.playerGender === 'male');
    if (femaleBtn) femaleBtn.classList.toggle('active', this.playerGender === 'female');
  }

  applyEquippedSpirit() {
    if (!this.controls) return;
    if (!this.equippedSpiritId) {
      this.controls.setSpirit(null, 0);
      return;
    }
    const spirit = COTU_SPIRITS.find(s => s.id === this.equippedSpiritId);
    const colorIdx = spirit ? this.getSelectedColorIndex(spirit.id, true) : 0;
    this.controls.setSpirit(spirit || null, colorIdx);
  }

  initDOM() {
    this.shopModal = document.getElementById('shop-modal');
    const shopBtn = document.getElementById('shop-toggle-btn');
    if (shopBtn) {
      shopBtn.addEventListener('click', () => this.openShopModal());
    }

    const tabCostumes = document.getElementById('shop-tab-costumes');
    const tabSpirits = document.getElementById('shop-tab-spirits');
    if (tabCostumes) tabCostumes.addEventListener('click', () => this.switchTab('costumes'));
    if (tabSpirits) tabSpirits.addEventListener('click', () => this.switchTab('spirits'));

    const maleBtn = document.getElementById('gender-male-btn');
    const femaleBtn = document.getElementById('gender-female-btn');
    if (maleBtn) maleBtn.addEventListener('click', () => this.setGender('male'));
    if (femaleBtn) femaleBtn.addEventListener('click', () => this.setGender('female'));
    this.updateGenderButtons();

    const roll1Btn = document.getElementById('gacha-roll-1-btn');
    if (roll1Btn) roll1Btn.addEventListener('click', () => this.rollGacha(1, 2));

    const roll3Btn = document.getElementById('gacha-roll-3-btn');
    if (roll3Btn) roll3Btn.addEventListener('click', () => this.rollGacha(3, 5));

    const equipBtn = document.getElementById('shop-equip-btn');
    if (equipBtn) equipBtn.addEventListener('click', () => this.equipPreviewItem());

    const tpsBtn = document.getElementById('shop-try-tps-btn');
    if (tpsBtn) {
      tpsBtn.addEventListener('click', () => {
        this.closeShopModal();
        if (this.controls && !this.controls.isThirdPerson) {
          this.controls.toggleThirdPerson();
        }
        if (this.curator) {
          this.curator.showStarToast('🎥 Đang ở Góc Nhìn Thứ 3 — chiêm ngưỡng trang phục & tinh linh của bạn!');
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.code === 'KeyG') {
        if (this.shopModal && this.shopModal.classList.contains('active')) {
          this.closeShopModal();
        } else {
          this.openShopModal();
        }
      }
    });
  }

  switchTab(tab) {
    this.activeTab = tab;
    const tabCostumes = document.getElementById('shop-tab-costumes');
    const tabSpirits = document.getElementById('shop-tab-spirits');
    if (tabCostumes) tabCostumes.classList.toggle('active', tab === 'costumes');
    if (tabSpirits) tabSpirits.classList.toggle('active', tab === 'spirits');

    const resultBox = document.getElementById('gacha-result-banner');
    if (resultBox) resultBox.style.display = 'none';

    if (tab === 'costumes') {
      this.setPreviewItem(this.equippedId, false);
    } else {
      this.setPreviewItem(this.equippedSpiritId || this.previewSpiritId || COTU_SPIRITS[0].id, true);
    }
  }

  initPreview3D() {
    const canvas = document.getElementById('shop-preview-canvas');
    if (!canvas) return;

    this.previewScene = new THREE.Scene();
    this.previewScene.background = new THREE.Color(0x1a110b);

    this.previewCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
    this.previewCamera.position.set(0, 1.35, 3.1);
    this.previewCamera.lookAt(0, 1.0, 0);

    this.previewRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.previewRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.previewRenderer.toneMappingExposure = 1.12;

    this.previewScene.add(new THREE.AmbientLight(0xffe6cc, 0.85));

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.45);
    keyLight.position.set(2.5, 4, 3);
    this.previewScene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffd28a, 0.65);
    fillLight.position.set(-2.5, 2, 2);
    this.previewScene.add(fillLight);

    const rimLight = new THREE.PointLight(0xff9f1c, 1.4, 8);
    rimLight.position.set(-1.5, 2.4, -2.2);
    this.previewScene.add(rimLight);

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.72, 0.16, 20),
      new THREE.MeshStandardMaterial({ color: 0x3b2214, roughness: 0.55 })
    );
    plinth.position.y = -0.08;
    this.previewScene.add(plinth);

    const plinthRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.63, 0.018, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 })
    );
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.y = 0.0;
    this.previewScene.add(plinthRing);
  }

  setPreviewItem(itemId, isSpirit = (this.activeTab === 'spirits'), overrideColorIdx = null) {
    if (isSpirit) {
      this.previewSpiritId = itemId;
      const spirit = COTU_SPIRITS.find(s => s.id === itemId) || COTU_SPIRITS[0];
      const colorIdx = overrideColorIdx !== null ? overrideColorIdx : this.getSelectedColorIndex(spirit.id, true);

      if (this.previewScene) {
        if (this.previewModel) this.previewScene.remove(this.previewModel);
        const { group, animParts } = buildCotuSpiritMesh(spirit, colorIdx);
        group.position.set(0, 0.95, 0);
        group.scale.setScalar(1.65);
        this.previewModel = group;
        this.previewSpiritAnim = animParts;
        this.previewScene.add(this.previewModel);
      }
    } else {
      this.previewCostumeId = itemId;
      const costume = COTU_COSTUMES.find(c => c.id === itemId) || COTU_COSTUMES[0];
      const colorIdx = overrideColorIdx !== null ? overrideColorIdx : this.getSelectedColorIndex(costume.id, false);

      if (this.previewScene) {
        if (this.previewModel) this.previewScene.remove(this.previewModel);
        const { group } = buildCotuCharacterMesh(costume, colorIdx, this.playerGender);
        this.previewModel = group;
        this.previewSpiritAnim = null;
        this.previewScene.add(this.previewModel);
      }
    }

    this.updateShopUI();
  }

  selectColorVariant(itemId, colorIdx) {
    const isSpirit = this.activeTab === 'spirits';
    const unlockedCount = this.getUnlockedColorCount(itemId, isSpirit);
    if (colorIdx >= unlockedCount) return;

    if (isSpirit) {
      this.selectedSpiritColorMap[itemId] = colorIdx;
      this.saveState();
      this.setPreviewItem(itemId, true, colorIdx);
      if (this.equippedSpiritId === itemId) {
        this.applyEquippedSpirit();
      }
    } else {
      this.selectedColorMap[itemId] = colorIdx;
      this.saveState();
      this.setPreviewItem(itemId, false, colorIdx);
      if (this.equippedId === itemId) {
        this.applyEquippedCostume();
      }
    }
  }

  startPreviewLoop() {
    if (this.previewAnimId) cancelAnimationFrame(this.previewAnimId);
    const canvas = document.getElementById('shop-preview-canvas');
    if (canvas && this.previewRenderer) {
      const w = canvas.clientWidth || 300;
      const h = canvas.clientHeight || 320;
      this.previewRenderer.setSize(w, h, false);
      this.previewCamera.aspect = w / h;
      this.previewCamera.updateProjectionMatrix();
    }

    let t = 0;
    const animate = () => {
      if (!this.shopModal || !this.shopModal.classList.contains('active')) return;
      this.previewAnimId = requestAnimationFrame(animate);
      t += 0.03;
      if (this.previewModel) {
        this.previewModel.rotation.y += 0.014;
        if (this.previewSpiritAnim) {
          this.previewModel.position.y = 0.95 + Math.sin(t * 1.5) * 0.08;
          if (this.previewSpiritAnim.leftWing && this.previewSpiritAnim.rightWing) {
            const flap = Math.sin(t * 4) * 0.4;
            this.previewSpiritAnim.leftWing.rotation.z = flap;
            this.previewSpiritAnim.rightWing.rotation.z = -flap;
          }
        }
      }
      if (this.previewRenderer && this.previewScene && this.previewCamera) {
        this.previewRenderer.render(this.previewScene, this.previewCamera);
      }
    };
    animate();
  }

  openShopModal() {
    if (!this.shopModal) return;
    if (this.controls && this.controls.controls.isLocked) {
      this.controls.controls.unlock();
    }
    this.shopModal.classList.add('active');
    if (this.activeTab === 'spirits') {
      this.setPreviewItem(this.equippedSpiritId || this.previewSpiritId || COTU_SPIRITS[0].id, true);
    } else {
      this.setPreviewItem(this.equippedId, false);
    }
    this.startPreviewLoop();
  }

  closeShopModal() {
    if (this.shopModal) {
      this.shopModal.classList.remove('active');
    }
    if (this.previewAnimId) {
      cancelAnimationFrame(this.previewAnimId);
      this.previewAnimId = null;
    }
  }

  pickRandomItem(poolList) {
    const roll = Math.random();
    let targetRarity = 'common';
    if (roll < 0.08) targetRarity = 'legendary';
    else if (roll < 0.25) targetRarity = 'epic';
    else if (roll < 0.60) targetRarity = 'rare';
    else targetRarity = 'common';

    const pool = poolList.filter(c => c.rarity === targetRarity);
    return pool[Math.floor(Math.random() * pool.length)] || poolList[0];
  }

  rollGacha(times, cost) {
    const available = this.getAvailableStars();
    if (available < cost) {
      if (this.curator) {
        this.curator.showStarToast(`⚠️ Cần ${cost} ⭐ để quay! Hãy trả lời câu hỏi ở các hiện vật để kiếm thêm Sao.`);
      }
      return;
    }

    const isSpirit = this.activeTab === 'spirits';
    const poolList = isSpirit ? COTU_SPIRITS : COTU_COSTUMES;
    const unlockedSet = isSpirit ? this.unlockedSpiritIds : this.unlockedIds;
    const colorCountMap = isSpirit ? this.unlockedSpiritColors : this.unlockedColors;
    const selectedMap = isSpirit ? this.selectedSpiritColorMap : this.selectedColorMap;

    this.spentStars += cost;
    const results = [];
    let refundStars = 0;

    for (let i = 0; i < times; i++) {
      const picked = this.pickRandomItem(poolList);
      const isNewItem = !unlockedSet.has(picked.id);
      let statusText = '';

      if (isNewItem) {
        unlockedSet.add(picked.id);
        colorCountMap[picked.id] = 1;
        selectedMap[picked.id] = 0;
        statusText = 'Mới!';
      } else {
        const curColors = this.getUnlockedColorCount(picked.id, isSpirit);
        if (curColors < 4) {
          const newCount = curColors + 1;
          colorCountMap[picked.id] = newCount;
          selectedMap[picked.id] = newCount - 1;
          const vName = picked.colorVariants?.[newCount - 1]?.name || `Màu ${newCount}`;
          statusText = `Mở Màu ${newCount}/4: ${vName}`;
        } else {
          refundStars += 1;
          statusText = 'Đủ 4 màu • +1⭐';
        }
      }

      results.push({ item: picked, isNewItem, statusText });
    }

    if (refundStars > 0) {
      this.spentStars = Math.max(0, this.spentStars - refundStars);
    }

    this.saveState();

    const rarityOrder = { legendary: 4, epic: 3, rare: 2, common: 1 };
    const sorted = [...results].sort((a, b) => rarityOrder[b.item.rarity] - rarityOrder[a.item.rarity]);
    const best = sorted[0].item;

    const firstNew = results.find(r => r.isNewItem);
    if (isSpirit) {
      if (firstNew) {
        this.equippedSpiritId = firstNew.item.id;
        this.saveState();
        this.applyEquippedSpirit();
      } else if (results.some(r => r.item.id === this.equippedSpiritId)) {
        this.applyEquippedSpirit();
      }
      this.setPreviewItem(best.id, true);
    } else {
      if (firstNew) {
        this.equippedId = firstNew.item.id;
        this.saveState();
        this.applyEquippedCostume();
      } else if (results.some(r => r.item.id === this.equippedId)) {
        this.applyEquippedCostume();
      }
      this.setPreviewItem(best.id, false);
    }

    const resultBox = document.getElementById('gacha-result-banner');
    if (resultBox) {
      const names = results.map(r => `${r.item.name} (${r.statusText})`).join(' • ');
      resultBox.innerHTML = `✨ Kết quả quay: <strong>${names}</strong>`;
      resultBox.style.display = 'block';
    }

    if (this.audio && this.audio.playSuccessChime) {
      this.audio.playSuccessChime();
    }
  }

  equipPreviewItem() {
    const isSpirit = this.activeTab === 'spirits';
    if (isSpirit) {
      if (!this.unlockedSpiritIds.has(this.previewSpiritId)) return;
      if (this.equippedSpiritId === this.previewSpiritId) {
        // Bỏ trang bị tinh linh
        this.equippedSpiritId = null;
        this.saveState();
        this.applyEquippedSpirit();
        this.updateShopUI();
        return;
      }
      this.equippedSpiritId = this.previewSpiritId;
      this.saveState();
      this.applyEquippedSpirit();
      this.updateShopUI();
      if (this.curator) {
        const spirit = COTU_SPIRITS.find(s => s.id === this.equippedSpiritId);
        const colorIdx = this.getSelectedColorIndex(this.equippedSpiritId, true);
        const vName = spirit?.colorVariants?.[colorIdx]?.name || '';
        this.curator.showStarToast(`✨ Đã triệu hồi Tinh Linh: ${spirit ? spirit.name : ''} (${vName})`);
      }
    } else {
      if (!this.unlockedIds.has(this.previewCostumeId)) return;
      this.equippedId = this.previewCostumeId;
      this.saveState();
      this.applyEquippedCostume();
      this.updateShopUI();
      if (this.curator) {
        const costume = COTU_COSTUMES.find(c => c.id === this.equippedId);
        const colorIdx = this.getSelectedColorIndex(this.equippedId, false);
        const vName = costume?.colorVariants?.[colorIdx]?.name || '';
        this.curator.showStarToast(`👘 Đã mặc: ${costume ? costume.name : ''} (${vName})`);
      }
    }
  }

  renderColorPicker(item, isSpirit) {
    const picker = document.getElementById('shop-color-picker');
    if (!picker) return;

    const variants = item.colorVariants || [];
    const unlockedCount = this.getUnlockedColorCount(item.id, isSpirit);
    const activeIdx = this.getSelectedColorIndex(item.id, isSpirit);
    const activeVariantName = variants[activeIdx]?.name || 'Mặc định';

    picker.innerHTML = `<div class="color-picker-label">🎨 Màu sắc (${unlockedCount}/4 đã mở — trùng để mở thêm): <strong>${activeVariantName}</strong></div>`;
    const row = document.createElement('div');
    row.className = 'color-swatches-row';

    variants.forEach((v, idx) => {
      const isUnlocked = idx < unlockedCount;
      const isActive = isUnlocked && idx === activeIdx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `color-swatch-btn ${isActive ? 'active' : ''} ${isUnlocked ? '' : 'locked'}`;
      const c1 = '#' + (isSpirit ? v.primary : v.tunic).toString(16).padStart(6, '0');
      const c2 = '#' + (isSpirit ? v.secondary : v.accent).toString(16).padStart(6, '0');
      btn.style.background = `linear-gradient(135deg, ${c1} 55%, ${c2} 55%)`;
      btn.title = isUnlocked ? v.name : `${v.name} (Quay trùng để mở khóa)`;
      btn.disabled = !isUnlocked;
      btn.innerText = isUnlocked ? `${idx + 1}` : '🔒';
      btn.addEventListener('click', () => this.selectColorVariant(item.id, idx));
      row.appendChild(btn);
    });

    picker.appendChild(row);
  }

  updateShopUI() {
    const availEl = document.getElementById('shop-available-stars');
    if (availEl) availEl.innerText = this.getAvailableStars();

    const isSpirit = this.activeTab === 'spirits';
    const itemList = isSpirit ? COTU_SPIRITS : COTU_COSTUMES;
    const previewId = isSpirit ? this.previewSpiritId : this.previewCostumeId;
    const equippedId = isSpirit ? this.equippedSpiritId : this.equippedId;
    const unlockedSet = isSpirit ? this.unlockedSpiritIds : this.unlockedIds;

    const item = itemList.find(c => c.id === previewId) || itemList[0];
    const isUnlocked = unlockedSet.has(item.id);
    const isEquipped = equippedId === item.id;

    const nameEl = document.getElementById('shop-preview-name');
    const rarityEl = document.getElementById('shop-preview-rarity');
    const descEl = document.getElementById('shop-preview-desc');
    const equipBtn = document.getElementById('shop-equip-btn');
    const wardrobeTitle = document.getElementById('shop-wardrobe-title');

    if (wardrobeTitle) {
      wardrobeTitle.innerText = isSpirit
        ? 'Bộ Sưu Tập Tinh Linh Cơ Tu (6 Linh Vật)'
        : 'Tủ Đồ Trang Phục Cơ Tu (6 Bộ)';
    }

    if (nameEl) nameEl.innerText = item.name;
    if (rarityEl) {
      rarityEl.innerText = item.rarityLabel;
      rarityEl.className = `rarity-badge rarity-${item.rarity}`;
    }
    if (descEl) descEl.innerText = item.description;

    this.renderColorPicker(item, isSpirit);

    if (equipBtn) {
      if (!isUnlocked) {
        equipBtn.innerText = '🔒 Chưa Mở Khóa (Quay Gacha)';
        equipBtn.disabled = true;
      } else if (isEquipped) {
        equipBtn.innerText = isSpirit ? '🔄 Cất Tinh Linh' : '✅ Đang Mặc Trang Phục Này';
        equipBtn.disabled = !isSpirit;
      } else {
        equipBtn.innerText = isSpirit ? '✨ Triệu Hồi Tinh Linh Này' : '👘 Mặc Trang Phục Này';
        equipBtn.disabled = false;
      }
    }

    const grid = document.getElementById('shop-costumes-grid');
    if (grid) {
      grid.innerHTML = '';
      itemList.forEach(c => {
        const unlocked = unlockedSet.has(c.id);
        const equipped = equippedId === c.id;
        const selected = previewId === c.id;
        const colorCount = this.getUnlockedColorCount(c.id, isSpirit);

        const card = document.createElement('div');
        card.className = `costume-card ${unlocked ? 'unlocked' : 'locked'} ${selected ? 'selected' : ''}`;
        card.innerHTML = `
          <div class="costume-card-top">
            <span class="rarity-badge rarity-${c.rarity}">${c.rarityLabel}</span>
            ${equipped ? `<span class="equipped-tag">${isSpirit ? 'Đang đi cùng' : 'Đang mặc'}</span>` : (unlocked ? `<span class="equipped-tag" style="background:rgba(255,209,102,0.18);color:#ffd166;">🎨 ${colorCount}/4</span>` : '')}
          </div>
          <div class="costume-card-title">${unlocked ? c.name : '🔒 ' + c.name}</div>
        `;
        card.addEventListener('click', () => this.setPreviewItem(c.id, isSpirit));
        grid.appendChild(card);
      });
    }
  }

  getNearAltarType() {
    if (!this.controls || !this.architecture) return null;
    const pPos = this.controls.getPlayerPosition();
    if (this.architecture.gachaStationPos && pPos.distanceTo(this.architecture.gachaStationPos) <= 3.6) {
      return 'costumes';
    }
    if (this.architecture.spiritGachaStationPos && pPos.distanceTo(this.architecture.spiritGachaStationPos) <= 3.6) {
      return 'spirits';
    }
    return null;
  }

  isNearGachaAltar() {
    return this.getNearAltarType() !== null;
  }
}
