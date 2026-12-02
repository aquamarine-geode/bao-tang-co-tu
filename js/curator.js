import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CuratorManager {
  constructor(exhibitManager, playerControls, museumAudio) {
    this.exhibits = exhibitManager;
    this.controls = playerControls;
    this.audio = museumAudio;

    this.currentInspectedExhibit = null;
    this.inspectorScene = null;
    this.inspectorCamera = null;
    this.inspectorRenderer = null;
    this.inspectorOrbit = null;
    this.inspectorAnimFrame = null;
    this.isInspectorActive = false; // Tối ưu: Chỉ chạy render loop khi đang mở modal!

    // HỆ THỐNG ĐIỂM SAO & CÂU HỎI TRẮC NGHIỆM
    this.earnedStars = 0;
    this.answeredQuestions = new Set();
    this.totalQuestionsCount = 42;

    this.initStarSystem();
    this.initDOM();
    this.initInspector3D();
    this.updateStarUI();
  }

  // Khởi tạo hệ thống Điểm Sao từ LocalStorage
  initStarSystem() {
    try {
      const savedStars = localStorage.getItem('cotu_earned_stars');
      if (savedStars !== null) {
        this.earnedStars = parseInt(savedStars, 10) || 0;
      }
      const savedAnswered = localStorage.getItem('cotu_answered_questions');
      if (savedAnswered) {
        const arr = JSON.parse(savedAnswered);
        this.answeredQuestions = new Set(arr);
      }
    } catch (e) {
      console.warn("Lỗi đọc LocalStorage điểm sao:", e);
    }
  }

  saveStarSystem() {
    try {
      localStorage.setItem('cotu_earned_stars', this.earnedStars.toString());
      localStorage.setItem('cotu_answered_questions', JSON.stringify([...this.answeredQuestions]));
    } catch (e) {
      console.warn("Lỗi ghi LocalStorage điểm sao:", e);
    }
  }

  updateStarUI() {
    const starCountEl = document.getElementById('star-count');
    const starRankEl = document.getElementById('star-rank-badge');
    if (starCountEl) starCountEl.innerText = this.earnedStars;

    let rank = "Khách Tham Quan";
    if (this.earnedStars >= 36) {
      rank = "Già Làng Danh Dự Xứ Cơ Tu 🎖️";
    } else if (this.earnedStars >= 20) {
      rank = "Nhà Nghiên Cứu Đại Ngàn";
    } else if (this.earnedStars >= 8) {
      rank = "Người Tìm Hiểu Văn Hóa";
    }

    if (starRankEl) starRankEl.innerText = rank;
  }

  initDOM() {
    this.inspectModal = document.getElementById('inspect-modal');
    this.curatorModal = document.getElementById('curator-modal');
    this.hudPrompt = document.getElementById('hud-prompt');
    this.curatorBtn = document.getElementById('curator-toggle-btn');
    this.audioBtn = document.getElementById('audio-toggle-btn');
    this.helpBtn = document.getElementById('help-toggle-btn');

    if (this.hudPrompt) {
      this.hudPrompt.style.cursor = 'pointer';
      const handleHudClick = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (window.museum && window.museum.shop) {
      const altarType = window.museum.shop.getNearAltarType();
      if (altarType === 'spirits') {
        this.hudPrompt.innerHTML = `<span class="hud-key">E</span> Mở Gacha Tinh Linh Cơ Tu`;
        this.hudPrompt.classList.add('visible');
        return;
      } else if (altarType === 'costumes') {
        this.hudPrompt.innerHTML = `<span class="hud-key">E</span> Mở Gacha Trang Phục Cơ Tu`;
        this.hudPrompt.classList.add('visible');
        return;
      }
    }

    const nearest = this.exhibits.getNearestExhibit(this.controls.getPlayerPosition(), 5.5);
        if (nearest) {
          this.openInspectModal(nearest);
        }
      };
      this.hudPrompt.addEventListener('click', handleHudClick);
      this.hudPrompt.addEventListener('pointerdown', handleHudClick);
    }

    if (this.audioBtn) {
      this.audioBtn.addEventListener('click', () => {
        const isMuted = this.audio.toggleMute();
        this.audioBtn.innerHTML = isMuted ? '🔇 <span class="btn-text">Bật Tiếng</span>' : '🔊 <span class="btn-text">Âm Thanh</span>';
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.code === 'KeyA') {
        e.preventDefault();
        this.earnedStars += 5;
        this.saveStarSystem();
        this.updateStarUI();
        if (window.museum && window.museum.shop) {
          window.museum.shop.updateShopUI();
        }
        return;
      }

      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.code === 'KeyE') {
        if (window.museum && window.museum.shop) {
          const altarType = window.museum.shop.getNearAltarType();
          if (altarType) {
            window.museum.shop.openShopModal();
            window.museum.shop.switchTab(altarType);
            return;
          }
        }
        if (window.museum && window.museum.shop) {
      const altarType = window.museum.shop.getNearAltarType();
      if (altarType === 'spirits') {
        this.hudPrompt.innerHTML = `<span class="hud-key">E</span> Mở Gacha Tinh Linh Cơ Tu`;
        this.hudPrompt.classList.add('visible');
        return;
      } else if (altarType === 'costumes') {
        this.hudPrompt.innerHTML = `<span class="hud-key">E</span> Mở Gacha Trang Phục Cơ Tu`;
        this.hudPrompt.classList.add('visible');
        return;
      }
    }

    const nearest = this.exhibits.getNearestExhibit(this.controls.getPlayerPosition(), 5.5);
        if (nearest) {
          this.openInspectModal(nearest);
        } else {
          this.showStarToast("💡 Hãy di chuyển lại gần một bức tranh, bục 3D hoặc Trụ Gacha để khám phá!");
        }
      } else if (e.code === 'Escape') {
        this.closeAllModals();
      }
    });

    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', () => this.closeAllModals());
    });
  }

  initInspector3D() {
    const canvas = document.getElementById('inspector-canvas');
    if (!canvas) return;

    this.inspectorScene = new THREE.Scene();
    this.inspectorScene.background = new THREE.Color(0x151210);

    this.inspectorCamera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 50);
    this.inspectorCamera.position.set(0, 0.6, 2.8);

    // Tối ưu: Dùng pixelRatio 1.0 cho phòng xem 3D, tắt shadow
    this.inspectorRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.inspectorRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
    this.inspectorRenderer.setPixelRatio(1.0);

    this.inspectorOrbit = new OrbitControls(this.inspectorCamera, canvas);
    this.inspectorOrbit.enableDamping = true;
    this.inspectorOrbit.dampingFactor = 0.08;
    this.inspectorOrbit.minDistance = 0.8;
    this.inspectorOrbit.maxDistance = 6.0;

    const amb = new THREE.AmbientLight(0xffeed8, 0.9);
    this.inspectorScene.add(amb);

    const dir1 = new THREE.DirectionalLight(0xfffaed, 2.0);
    dir1.position.set(3, 4, 3);
    this.inspectorScene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0xb87333, 1.2);
    dir2.position.set(-3, -2, -2);
    this.inspectorScene.add(dir2);

    this.inspectorModelContainer = new THREE.Group();
    this.inspectorScene.add(this.inspectorModelContainer);
  }

  // TỐI ƯU VƯỢT TRỘI: Chỉ khởi động Render Loop 3D khi modal mở ra
  startInspectorLoop() {
    if (this.isInspectorActive) return;
    this.isInspectorActive = true;

    const loop = () => {
      if (!this.isInspectorActive) return;
      this.inspectorAnimFrame = requestAnimationFrame(loop);
      this.inspectorOrbit.update();
      if (this.inspectorRenderer && this.inspectorScene && this.inspectorCamera) {
        this.inspectorRenderer.render(this.inspectorScene, this.inspectorCamera);
      }
    };
    loop();
  }

  // Dừng render loop 3D ngay khi đóng modal để tiết kiệm 100% GPU
  stopInspectorLoop() {
    this.isInspectorActive = false;
    if (this.inspectorAnimFrame) {
      cancelAnimationFrame(this.inspectorAnimFrame);
      this.inspectorAnimFrame = null;
    }
  }

  // ==========================================
  // CHI TIẾT HIỆN VẬT & BỘ CÂU HỎI NHẬN SAO ⭐
  // ==========================================
  openInspectModal(exhibitObj) {
    this.currentInspectedExhibit = exhibitObj;
    this.controls.controls.unlock();

    if (this.audio) this.audio.playInspectSound();

    const { data, type } = exhibitObj;
    document.getElementById('inspect-title').innerText = data.title;
    document.getElementById('inspect-artist').innerText = data.artist || 'Nghệ nhân Cơ Tu';
    document.getElementById('inspect-year').innerText = data.year || 'Di sản văn hóa';
    document.getElementById('inspect-type-badge').innerText = type === 'pedestal' ? 'Mô hình 3D (Hiện vật)' : 'Ảnh Tư Liệu Văn Hóa';
    document.getElementById('inspect-medium').innerText = data.medium || (type === 'pedestal' ? 'Hiện vật điêu khắc & mây tre' : 'Ảnh chụp thực địa');
    document.getElementById('inspect-desc').innerText = data.description;

    const viewer3D = document.getElementById('inspector-3d-wrapper');
    const viewer2D = document.getElementById('inspector-2d-wrapper');
    const imgPreview = document.getElementById('inspect-img-preview');

    if (type === 'pedestal') {
      viewer3D.style.display = 'block';
      viewer2D.style.display = 'none';

      while (this.inspectorModelContainer.children.length > 0) {
        this.inspectorModelContainer.remove(this.inspectorModelContainer.children[0]);
      }

      if (exhibitObj.currentModel) {
        const clone = exhibitObj.currentModel.clone(true);
        clone.rotation.set(0, 0, 0);
        this.inspectorModelContainer.add(clone);
      }

      this.inspectorCamera.position.set(0, 0.6, 2.6);
      this.inspectorOrbit.target.set(0, 0.6, 0);
      this.inspectorOrbit.update();

      setTimeout(() => {
        const canvas = document.getElementById('inspector-canvas');
        if (canvas) {
          this.inspectorRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
          this.inspectorCamera.aspect = canvas.clientWidth / canvas.clientHeight;
          this.inspectorCamera.updateProjectionMatrix();
        }
      }, 50);

      // Kích hoạt render loop cho 3D inspector
      this.startInspectorLoop();
    } else {
      this.stopInspectorLoop();
      viewer3D.style.display = 'none';
      viewer2D.style.display = 'flex';

      if (data.imageUrl) {
        imgPreview.src = data.imageUrl;
      } else if (exhibitObj.canvasMesh && exhibitObj.canvasMesh.material.map) {
        const map = exhibitObj.canvasMesh.material.map;
        if (map.image) {
          if (map.image.toDataURL) {
            imgPreview.src = map.image.toDataURL();
          } else if (map.image.src) {
            imgPreview.src = map.image.src;
          }
        }
      }
    }

    this.renderQuizSection(exhibitObj);

    const editBtn = document.getElementById('inspect-edit-btn');
    if (editBtn) {
      editBtn.style.display = 'none';
    }

    this.inspectModal.classList.add('active');
  }

  renderQuizSection(exhibitObj) {
    let quizContainer = document.getElementById('inspect-quiz-container');
    if (!quizContainer) {
      quizContainer = document.createElement('div');
      quizContainer.id = 'inspect-quiz-container';
      const infoCol = document.querySelector('.inspect-info-col');
      const actions = document.querySelector('.inspect-actions');
      infoCol.insertBefore(quizContainer, actions);
    }

    quizContainer.innerHTML = '';
    const quizList = exhibitObj.data.quiz || [];

    if (quizList.length === 0) {
      quizContainer.style.display = 'none';
      return;
    }

    quizContainer.style.display = 'block';

    const header = document.createElement('div');
    header.className = 'quiz-header';
    header.innerHTML = `
      <div class="quiz-title-badge">⭐ THỬ THÁCH VĂN HÓA CƠ TU</div>
      <div class="quiz-sub">Đọc kỹ tư liệu trên và trả lời đúng để nhận <strong>Sao Tri Thức ⭐</strong>!</div>
    `;
    quizContainer.appendChild(header);

    quizList.forEach((q, qIndex) => {
      if (!q._shuffled && Array.isArray(q.options) && q.options.length > 1) {
        const paired = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex
        }));
        for (let i = paired.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [paired[i], paired[j]] = [paired[j], paired[i]];
        }
        q.options = paired.map(p => p.text);
        q.correctIndex = paired.findIndex(p => p.isCorrect);
        q._shuffled = true;
      }

      const isAlreadyAnswered = this.answeredQuestions.has(q.id);
      const qCard = document.createElement('div');
      qCard.className = `quiz-card ${isAlreadyAnswered ? 'answered' : ''}`;
      qCard.id = `quiz-card-${q.id}`;

      let optionsHtml = '';
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((opt, oIndex) => {
        let optClass = 'quiz-option-btn';
        if (isAlreadyAnswered) {
          if (oIndex === q.correctIndex) {
            optClass += ' correct-selected';
          } else {
            optClass += ' disabled';
          }
        }
        optionsHtml += `
          <button class="${optClass}" data-q="${q.id}" data-opt="${oIndex}">
            <span class="opt-letter">${letters[oIndex]}</span>
            <span class="opt-text">${opt}</span>
          </button>
        `;
      });

      qCard.innerHTML = `
        <div class="q-number">
          <span>Câu hỏi ${qIndex + 1}/${quizList.length}</span>
          <span class="star-badge-item">${isAlreadyAnswered ? '✅ Đã nhận +1 ⭐' : '+1 ⭐'}</span>
        </div>
        <div class="q-text">${q.question}</div>
        <div class="q-options">${optionsHtml}</div>
        <div class="q-feedback" id="feedback-${q.id}" style="${isAlreadyAnswered ? 'display: block;' : 'display: none;'}">
          <div class="feedback-badge">💡 GIẢI NGHĨA VĂN HÓA:</div>
          <div class="feedback-text">${q.explanation}</div>
        </div>
      `;

      if (!isAlreadyAnswered) {
        const optionBtns = qCard.querySelectorAll('.quiz-option-btn');
        optionBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = parseInt(btn.dataset.opt, 10);
            this.handleQuizAnswer(q, chosen, qCard, optionBtns);
          });
        });
      }

      quizContainer.appendChild(qCard);
    });
  }

  handleQuizAnswer(quizData, chosenIndex, cardElement, allOptionBtns) {
    const feedbackBox = cardElement.querySelector(`#feedback-${quizData.id}`);

    if (chosenIndex === quizData.correctIndex) {
      if (this.audio) this.audio.playCorrectSound();

      this.answeredQuestions.add(quizData.id);
      this.earnedStars += (quizData.starReward || 1);
      this.saveStarSystem();
      this.updateStarUI();

      allOptionBtns.forEach((btn, idx) => {
        if (idx === quizData.correctIndex) {
          btn.classList.add('correct-selected');
        } else {
          btn.classList.add('disabled');
        }
        btn.disabled = true;
      });

      cardElement.classList.add('answered');
      cardElement.querySelector('.star-badge-item').innerHTML = '✅ Đã nhận +1 ⭐';

      feedbackBox.style.display = 'block';
      feedbackBox.className = 'q-feedback success-fade';

      this.showStarToast(`🎉 Xuất sắc! Bạn đã nhận được +1 ⭐ Tri Thức!`);
    } else {
      if (this.audio) this.audio.playIncorrectSound();

      const clickedBtn = allOptionBtns[chosenIndex];
      clickedBtn.classList.add('wrong-shake');
      setTimeout(() => clickedBtn.classList.remove('wrong-shake'), 600);

      this.showStarToast(`Tiếc quá, chưa chính xác! Hãy đọc kỹ chú thích bên trên và chọn lại nhé!`, true);
    }
  }

  showStarToast(msg, isError = false) {
    let toast = document.getElementById('star-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'star-toast';
      document.body.appendChild(toast);
    }

    toast.className = isError ? 'error-toast show' : 'success-toast show';
    toast.innerHTML = msg;

    setTimeout(() => {
      toast.className = toast.className.replace('show', '');
    }, 2800);
  }

  // ==========================================
  // BẢNG QUẢN LÝ TRIỂN LÃM (CURATOR MANAGER)
  // ==========================================
  toggleCuratorModal() {
    if (this.curatorModal.classList.contains('active')) {
      this.closeAllModals();
    } else {
      this.controls.controls.unlock();
      this.renderCuratorList();
      this.curatorModal.classList.add('active');
    }
  }

  closeAllModals() {
    this.stopInspectorLoop(); // Dừng render loop 3D ngay lập tức!
    this.inspectModal.classList.remove('active');
    if (this.curatorModal) this.curatorModal.classList.remove('active');
    const helpModal = document.getElementById('help-modal');
    if (helpModal) helpModal.classList.remove('active');
    if (window.museum && window.museum.shop) {
      window.museum.shop.closeShopModal();
    }
  }

  openCuratorForExhibit(exhibitObj) {
    this.toggleCuratorModal();
    const tabName = exhibitObj.type === 'pedestal' ? 'pedestals' : 'frames';
    this.switchCuratorTab(tabName);
    setTimeout(() => {
      const el = document.getElementById(`curator-item-${exhibitObj.data.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('highlight-pulse');
        setTimeout(() => el.classList.remove('highlight-pulse'), 2000);
      }
    }, 100);
  }

  setupCuratorUI() {
    const tabBtns = document.querySelectorAll('.curator-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.switchCuratorTab(btn.dataset.tab);
      });
    });

    const exportBtn = document.getElementById('curator-export-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportConfig());
    }

    const importInput = document.getElementById('curator-import-input');
    if (importInput) {
      importInput.addEventListener('change', (e) => this.importConfig(e));
    }

    const resetAllBtn = document.getElementById('curator-reset-all-btn');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', () => {
        if (confirm("Bạn có chắc chắn muốn đặt lại tất cả bục, tranh và điểm sao về trạng thái ban đầu?")) {
          localStorage.removeItem('museum_custom_state');
          localStorage.removeItem('cotu_earned_stars');
          localStorage.removeItem('cotu_answered_questions');
          location.reload();
        }
      });
    }
  }

  switchCuratorTab(tabName) {
    const pView = document.getElementById('curator-pedestals-view');
    const fView = document.getElementById('curator-frames-view');
    if (tabName === 'pedestals') {
      pView.style.display = 'grid';
      fView.style.display = 'none';
    } else {
      pView.style.display = 'none';
      fView.style.display = 'grid';
    }
  }

  renderCuratorList() {
    this.renderPedestalCards();
    this.renderFrameCards();
  }

  renderPedestalCards() {
    const container = document.getElementById('curator-pedestals-view');
    container.innerHTML = '';

    this.exhibits.pedestals.forEach((pObj, idx) => {
      const { data } = pObj;
      const card = document.createElement('div');
      card.className = 'curator-card';
      card.id = `curator-item-${data.id}`;

      card.innerHTML = `
        <div class="card-header">
          <span class="card-badge">Bục ${idx + 1}</span>
          <h4 class="card-title">${data.name || data.title}</h4>
        </div>
        <div class="card-body">
          <div class="field-group">
            <label>Tên Hiện Vật:</label>
            <input type="text" class="input-title" value="${data.title}">
          </div>
          <div class="field-row">
            <div class="field-group">
              <label>Nghệ nhân / Xuất xứ:</label>
              <input type="text" class="input-artist" value="${data.artist}">
            </div>
            <div class="field-group">
              <label>Thời kỳ:</label>
              <input type="text" class="input-year" style="width: 100px;" value="${data.year}">
            </div>
          </div>
          <div class="field-group">
            <label>Mô tả hiện vật:</label>
            <textarea rows="2" class="input-desc">${data.description}</textarea>
          </div>

          <div class="upload-zone" id="drop-zone-${data.id}">
            <div class="upload-icon">📦</div>
            <div class="upload-text"><strong>Nhấp hoặc Kéo thả Model 3D</strong> (.glb, .gltf)</div>
            <input type="file" accept=".glb,.gltf" class="file-model-input" style="display: none;">
            <button type="button" class="btn-sm btn-upload">Tải file .GLB lên</button>
          </div>

          <div class="slider-group">
            <label>Kích thước (Scale): <span class="val-scale">${(data.scale || 1.0).toFixed(1)}x</span></label>
            <input type="range" class="range-scale" min="0.2" max="3.0" step="0.1" value="${data.scale || 1.0}">
          </div>
          <div class="slider-group">
            <label>Cao độ (Y-Offset): <span class="val-y">${(data.yOffset || 0.85).toFixed(2)}m</span></label>
            <input type="range" class="range-y" min="0.0" max="2.0" step="0.05" value="${data.yOffset || 0.85}">
          </div>

          <div class="card-actions">
            <button class="btn-sm btn-teleport">🎯 Đến xem bục</button>
            <button class="btn-sm btn-save-card">💾 Lưu thay đổi</button>
          </div>
        </div>
      `;

      const fileInput = card.querySelector('.file-model-input');
      const uploadBtn = card.querySelector('.btn-upload');
      uploadBtn.onclick = () => fileInput.click();

      fileInput.onchange = (e) => {
        if (e.target.files.length > 0) {
          this.handleModelUpload(pObj, e.target.files[0], card);
        }
      };

      const dropZone = card.querySelector(`#drop-zone-${data.id}`);
      dropZone.ondragover = (e) => { e.preventDefault(); dropZone.classList.add('drag-active'); };
      dropZone.ondragleave = () => dropZone.classList.remove('drag-active');
      dropZone.ondrop = (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-active');
        if (e.dataTransfer.files.length > 0) {
          this.handleModelUpload(pObj, e.dataTransfer.files[0], card);
        }
      };

      const rangeScale = card.querySelector('.range-scale');
      const valScale = card.querySelector('.val-scale');
      rangeScale.oninput = () => {
        valScale.innerText = `${parseFloat(rangeScale.value).toFixed(1)}x`;
        data.scale = parseFloat(rangeScale.value);
        if (pObj.currentModel) {
          this.exhibits.normalizeAndCenterModel(pObj.currentModel, data.scale, data.yOffset || 0);
        }
      };

      const rangeY = card.querySelector('.range-y');
      const valY = card.querySelector('.val-y');
      rangeY.oninput = () => {
        valY.innerText = `${parseFloat(rangeY.value).toFixed(2)}m`;
        data.yOffset = parseFloat(rangeY.value);
        if (pObj.currentModel) {
          this.exhibits.normalizeAndCenterModel(pObj.currentModel, data.scale || 1.0, data.yOffset);
        }
      };

      card.querySelector('.btn-teleport').onclick = () => {
        this.closeAllModals();
        this.controls.teleportTo(data.position.x, data.position.z + 2.4, data.position.x, data.position.z);
      };

      card.querySelector('.btn-save-card').onclick = () => {
        const title = card.querySelector('.input-title').value.trim();
        const artist = card.querySelector('.input-artist').value.trim();
        const year = card.querySelector('.input-year').value.trim();
        const desc = card.querySelector('.input-desc').value.trim();
        this.exhibits.updateExhibitMetadata(pObj, title, artist, year, desc);
        this.saveCurrentState();
        alert(`Đã cập nhật thông tin cho "${title}" thành công!`);
      };

      container.appendChild(card);
    });
  }

  renderFrameCards() {
    const container = document.getElementById('curator-frames-view');
    container.innerHTML = '';

    this.exhibits.frames.forEach((fObj, idx) => {
      const { data } = fObj;
      const card = document.createElement('div');
      card.className = 'curator-card';
      card.id = `curator-item-${data.id}`;

      card.innerHTML = `
        <div class="card-header">
          <span class="card-badge">Tranh ${idx + 1}</span>
          <h4 class="card-title">${data.name || data.title}</h4>
        </div>
        <div class="card-body">
          <div class="field-group">
            <label>Tên Bức Ảnh / Bức Họa:</label>
            <input type="text" class="input-title" value="${data.title}">
          </div>
          <div class="field-row">
            <div class="field-group">
              <label>Nhiếp ảnh gia / Nghệ nhân:</label>
              <input type="text" class="input-artist" value="${data.artist}">
            </div>
            <div class="field-group">
              <label>Thời gian:</label>
              <input type="text" class="input-year" style="width: 100px;" value="${data.year}">
            </div>
          </div>
          <div class="field-group">
            <label>Thể loại & Chất liệu:</label>
            <input type="text" class="input-medium" value="${data.medium || 'Ảnh tư liệu thực địa'}">
          </div>
          <div class="field-group">
            <label>Mô tả & Chú thích văn hóa:</label>
            <textarea rows="2" class="input-desc">${data.description}</textarea>
          </div>

          <div class="upload-zone" id="drop-zone-${data.id}">
            <div class="upload-icon">🖼️</div>
            <div class="upload-text"><strong>Nhấp hoặc Kéo thả Ảnh</strong> (.jpg, .png, .webp)</div>
            <input type="file" accept="image/*" class="file-img-input" style="display: none;">
            <button type="button" class="btn-sm btn-upload">Tải ảnh tranh lên</button>
          </div>

          <div class="card-actions">
            <button class="btn-sm btn-teleport">🎯 Đến xem ảnh</button>
            <button class="btn-sm btn-save-card">💾 Lưu thay đổi</button>
          </div>
        </div>
      `;

      const fileInput = card.querySelector('.file-img-input');
      const uploadBtn = card.querySelector('.btn-upload');
      uploadBtn.onclick = () => fileInput.click();

      fileInput.onchange = (e) => {
        if (e.target.files.length > 0) {
          this.handleImageUpload(fObj, e.target.files[0], card);
        }
      };

      const dropZone = card.querySelector(`#drop-zone-${data.id}`);
      dropZone.ondragover = (e) => { e.preventDefault(); dropZone.classList.add('drag-active'); };
      dropZone.ondragleave = () => dropZone.classList.remove('drag-active');
      dropZone.ondrop = (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-active');
        if (e.dataTransfer.files.length > 0) {
          this.handleImageUpload(fObj, e.dataTransfer.files[0], card);
        }
      };

      card.querySelector('.btn-teleport').onclick = () => {
        this.closeAllModals();
        const rotY = data.rotationY;
        const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
        const playerPos = new THREE.Vector3(data.position.x, 1.7, data.position.z).add(forward.multiplyScalar(3.2));
        this.controls.teleportTo(playerPos.x, playerPos.z, data.position.x, data.position.z);
      };

      card.querySelector('.btn-save-card').onclick = () => {
        const title = card.querySelector('.input-title').value.trim();
        const artist = card.querySelector('.input-artist').value.trim();
        const year = card.querySelector('.input-year').value.trim();
        const medium = card.querySelector('.input-medium').value.trim();
        const desc = card.querySelector('.input-desc').value.trim();
        this.exhibits.updateExhibitMetadata(fObj, title, artist, year, desc, medium);
        this.saveCurrentState();
        alert(`Đã cập nhật thông tin cho ảnh "${title}" thành công!`);
      };

      container.appendChild(card);
    });
  }

  handleModelUpload(pedestalObj, file, cardElement) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const contents = e.target.result;
      this.exhibits.gltfLoader.parse(
        contents,
        '',
        (gltf) => {
          const modelName = file.name.replace(/\.[^/.]+$/, "");
          this.exhibits.setCustomModelFromBlob(pedestalObj, gltf.scene, modelName);
          if (cardElement) {
            cardElement.querySelector('.input-title').value = modelName;
          }
          this.saveCurrentState();
          alert(`🎉 Đã đưa mô hình 3D "${modelName}" lên bục thành công!`);
        },
        (err) => {
          console.error("Lỗi parse file GLB:", err);
          alert("Lỗi: Không thể phân tích file 3D này. Hãy đảm bảo định dạng .GLB hoặc .GLTF hợp lệ!");
        }
      );
    };
    reader.readAsArrayBuffer(file);
  }

  handleImageUpload(frameObj, file, cardElement) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const imageName = file.name.replace(/\.[^/.]+$/, "");
      this.exhibits.setCustomImageFromDataUrl(frameObj, dataUrl, imageName);
      frameObj.customImageDataUrl = dataUrl;
      frameObj.data.imageUrl = dataUrl;
      if (cardElement) {
        cardElement.querySelector('.input-title').value = imageName;
      }
      this.saveCurrentState();
      alert(`🎉 Đã treo bức ảnh "${imageName}" lên Nhà Gươl thành công!`);
    };
    reader.readAsDataURL(file);
  }

  saveCurrentState() {
    try {
      const state = {
        pedestals: this.exhibits.pedestals.map(p => ({
          id: p.data.id,
          title: p.data.title,
          artist: p.data.artist,
          year: p.data.year,
          description: p.data.description,
          scale: p.data.scale,
          yOffset: p.data.yOffset
        })),
        frames: this.exhibits.frames.map(f => ({
          id: f.data.id,
          title: f.data.title,
          artist: f.data.artist,
          year: f.data.year,
          medium: f.data.medium,
          description: f.data.description,
          customImage: f.customImageDataUrl || null
        }))
      };
      localStorage.setItem('museum_custom_state', JSON.stringify(state));
    } catch (e) {
      console.warn("Không thể lưu đầy đủ LocalStorage:", e);
    }
  }

  loadSavedState() {
    try {
      const saved = localStorage.getItem('museum_custom_state');
      if (!saved) return;
      const state = JSON.parse(saved);

      if (state.pedestals) {
        state.pedestals.forEach(sp => {
          const p = this.exhibits.pedestals.find(item => item.data.id === sp.id);
          if (p) {
            p.data.scale = sp.scale || p.data.scale;
            p.data.yOffset = sp.yOffset || p.data.yOffset;
            this.exhibits.updateExhibitMetadata(p, sp.title, sp.artist, sp.year, sp.description);
          }
        });
      }

      if (state.frames) {
        state.frames.forEach(sf => {
          const f = this.exhibits.frames.find(item => item.data.id === sf.id);
          if (f) {
            this.exhibits.updateExhibitMetadata(f, sf.title, sf.artist, sf.year, sf.description, sf.medium);
            if (sf.customImage) {
              this.exhibits.setCustomImageFromDataUrl(f, sf.customImage);
              f.customImageDataUrl = sf.customImage;
              f.data.imageUrl = sf.customImage;
            }
          }
        });
      }
    } catch (e) {
      console.warn("Lỗi đọc LocalStorage museum_custom_state:", e);
    }
  }

  exportConfig() {
    const config = {
      exportDate: new Date().toISOString(),
      galleryName: "BẢO TÀNG VĂN HÓA DÂN TỘC CƠ TU",
      earnedStars: this.earnedStars,
      pedestals: this.exhibits.pedestals.map(p => ({
        id: p.data.id,
        title: p.data.title,
        artist: p.data.artist,
        year: p.data.year,
        description: p.data.description,
        scale: p.data.scale,
        yOffset: p.data.yOffset
      })),
      frames: this.exhibits.frames.map(f => ({
        id: f.data.id,
        title: f.data.title,
        artist: f.data.artist,
        year: f.data.year,
        medium: f.data.medium,
        description: f.data.description,
        customImage: f.customImageDataUrl || null
      }))
    };

    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'baotang-vantoa-cotu-config.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  importConfig(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target.result);
        localStorage.setItem('museum_custom_state', JSON.stringify(config));
        alert("🎉 Đã nạp cấu hình Nhà Gươl thành công! Đang tải lại...");
        location.reload();
      } catch (err) {
        alert("Lỗi: File JSON cấu hình không hợp lệ!");
      }
    };
    reader.readAsText(file);
  }

  updateHUD() {
    if (window.museum && window.museum.shop) {
      const altarType = window.museum.shop.getNearAltarType();
      if (altarType === 'spirits') {
        this.hudPrompt.innerHTML = `<span class="hud-key">E</span> Mở Gacha Tinh Linh Cơ Tu`;
        this.hudPrompt.classList.add('visible');
        return;
      } else if (altarType === 'costumes') {
        this.hudPrompt.innerHTML = `<span class="hud-key">E</span> Mở Gacha Trang Phục Cơ Tu`;
        this.hudPrompt.classList.add('visible');
        return;
      }
    }

    const nearest = this.exhibits.getNearestExhibit(this.controls.getPlayerPosition(), 5.5);
    const interactBtn = document.getElementById('btn-mv-interact');

    if (nearest && !document.querySelector('.modal-overlay.active')) {
      this.hudPrompt.style.display = 'block';
      this.hudPrompt.innerHTML = `<span class="hud-key">E</span> 👁️ Nhấp xem & Nhận Sao: <strong>${nearest.data.title}</strong>`;
      if (interactBtn) interactBtn.classList.add('ready');
    } else {
      this.hudPrompt.style.display = 'none';
      if (interactBtn) interactBtn.classList.remove('ready');
    }
  }
}
