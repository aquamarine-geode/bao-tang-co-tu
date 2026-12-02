// Generator tạo Texture thủ công & Hoa văn Dân Tộc Cơ Tu
// Tái hiện sắc thái mộc mạc, linh thiêng của văn hóa Trường Sơn

export class TextureGenerator {
  // Tạo hoa văn thổ cẩm & viền kỷ hà đặc trưng Cơ Tu (Đỏ, Đen, Trắng, Vàng)
  static createCotuPatternTexture(width = 512, height = 512) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Nền chàm đen truyền thống
    ctx.fillStyle = '#181514';
    ctx.fillRect(0, 0, width, height);

    // Các dải hoa văn ngang
    const bandHeight = 64;
    for (let y = 0; y < height; y += bandHeight) {
      const isRedBand = (y / bandHeight) % 2 === 0;
      ctx.fillStyle = isRedBand ? '#8a1c14' : '#1e1c1b';
      ctx.fillRect(0, y, width, bandHeight);

      // Viền vàng kim
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(0, y, width, 4);
      ctx.fillRect(0, y + bandHeight - 4, width, 4);

      // Họa tiết răng cưa / hình thoi thổ cẩm Cơ Tu
      const step = 32;
      for (let x = 0; x < width; x += step) {
        // Hình thoi (Mắt chim Trơ-đưng)
        ctx.fillStyle = isRedBand ? '#f5e6c8' : '#c92a2a';
        ctx.beginPath();
        ctx.moveTo(x + step / 2, y + 10);
        ctx.lineTo(x + step - 4, y + bandHeight / 2);
        ctx.lineTo(x + step / 2, y + bandHeight - 10);
        ctx.lineTo(x + 4, y + bandHeight / 2);
        ctx.closePath();
        ctx.fill();

        // Chấm hạt cườm trắng ở giữa
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x + step / 2, y + bandHeight / 2, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    return canvas;
  }

  // Tạo texture sàn gỗ mun & đá cẩm thạch kết hợp hoa văn Cơ Tu
  static createMarbleTexture(isDark = true, width = 1024, height = 1024) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Nền đá sẫm màu gỗ mun lim già
    const baseColor = isDark ? '#161412' : '#e8e2d5';
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);

    // Lớp vân khói tự nhiên
    const numClouds = 35;
    for (let i = 0; i < numClouds; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = 90 + Math.random() * 220;
      const grad = ctx.createRadialGradient(x, y, 10, x, y, radius);
      
      if (isDark) {
        grad.addColorStop(0, 'rgba(50, 42, 36, 0.4)');
        grad.addColorStop(1, 'rgba(22, 20, 18, 0)');
      } else {
        grad.addColorStop(0, 'rgba(215, 205, 190, 0.5)');
        grad.addColorStop(1, 'rgba(232, 226, 213, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Các đường vân gỗ mun sọc tinh tế
    for (let v = 0; v < 18; v++) {
      ctx.beginPath();
      let startX = Math.random() * width;
      let startY = Math.random() * height;
      ctx.moveTo(startX, startY);

      let curX = startX;
      let curY = startY;
      for (let s = 0; s < 10; s++) {
        curX += (Math.random() - 0.48) * 110;
        curY += (Math.random() - 0.48) * 110;
        ctx.lineTo(curX, curY);
      }
      ctx.lineWidth = 1 + Math.random() * 2.2;
      ctx.strokeStyle = isDark ? 'rgba(212, 175, 55, 0.18)' : 'rgba(140, 120, 100, 0.2)';
      ctx.stroke();
    }

    // Viền họa tiết gạch thổ cẩm
    ctx.strokeStyle = isDark ? 'rgba(212, 175, 55, 0.35)' : 'rgba(160, 130, 80, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, width, height);

    // Viền hoa văn kỷ hà trong
    ctx.strokeStyle = isDark ? 'rgba(180, 50, 40, 0.35)' : 'rgba(180, 50, 40, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, width - 56, height - 56);

    return canvas;
  }

  // Tạo texture sàn ván gỗ lim / kiền kiền Nhà Gươl
  static createPlankFloorTexture(width = 1024, height = 1024) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#2d1c11';
    ctx.fillRect(0, 0, width, height);

    const numPlanks = 8;
    const plankW = width / numPlanks;

    for (let i = 0; i < numPlanks; i++) {
      const x = i * plankW;
      const toneShift = (Math.random() - 0.5) * 18;
      const r = Math.min(255, Math.max(0, 54 + toneShift));
      const g = Math.min(255, Math.max(0, 33 + toneShift * 0.6));
      const b = Math.min(255, Math.max(0, 20 + toneShift * 0.4));
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x, 0, plankW, height);

      // Vân gỗ dọc theo từng tấm ván
      for (let v = 0; v < 28; v++) {
        const vx = x + Math.random() * plankW;
        ctx.strokeStyle = `rgba(25, 13, 6, ${0.15 + Math.random() * 0.2})`;
        ctx.lineWidth = 1 + Math.random() * 2;
        ctx.beginPath();
        ctx.moveTo(vx, 0);
        ctx.bezierCurveTo(
          vx + (Math.random() - 0.5) * 14, height * 0.33,
          vx + (Math.random() - 0.5) * 14, height * 0.66,
          vx, height
        );
        ctx.stroke();
      }

      // Khe hở giữa các tấm ván gỗ
      ctx.fillStyle = '#120a05';
      ctx.fillRect(x, 0, 3, height);
    }

    // Mối nối ngang so le giữa các thanh ván
    ctx.fillStyle = '#140b06';
    for (let i = 0; i < numPlanks; i++) {
      const jointY = ((i * 317) % (height - 100)) + 50;
      ctx.fillRect(i * plankW, jointY, plankW, 3);
    }

    return canvas;
  }

  // Tạo texture phên tre nứa đan vách Nhà Gươl
  static createBambooWallTexture(width = 512, height = 512) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#4a3520';
    ctx.fillRect(0, 0, width, height);

    const strip = 32;
    for (let y = 0; y < height; y += strip) {
      for (let x = 0; x < width; x += strip) {
        const isHorizontal = ((x / strip) + (y / strip)) % 2 === 0;
        const shade = (Math.random() - 0.5) * 16;
        if (isHorizontal) {
          ctx.fillStyle = `rgb(${128 + shade}, ${94 + shade * 0.8}, ${52 + shade * 0.5})`;
          ctx.fillRect(x + 1, y + 2, strip - 2, strip - 4);
          ctx.fillStyle = 'rgba(255, 220, 160, 0.14)';
          ctx.fillRect(x + 1, y + 2, strip - 2, 4);
        } else {
          ctx.fillStyle = `rgb(${102 + shade}, ${72 + shade * 0.8}, ${38 + shade * 0.5})`;
          ctx.fillRect(x + 2, y + 1, strip - 4, strip - 2);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
          ctx.fillRect(x + 2, y + 1, 4, strip - 2);
        }
      }
    }

    return canvas;
  }

  // Tạo texture mái lá nón / lá cọ lợp Nhà Gươl
  static createThatchRoofTexture(width = 512, height = 512) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#362717';
    ctx.fillRect(0, 0, width, height);

    // Các lớp lá xếp chồng theo chiều ngang
    for (let y = 0; y < height; y += 24) {
      ctx.fillStyle = 'rgba(20, 12, 6, 0.35)';
      ctx.fillRect(0, y + 20, width, 4);

      for (let x = 0; x < width; x += 5) {
        const len = 18 + Math.random() * 10;
        const tone = Math.floor(Math.random() * 28);
        ctx.strokeStyle = `rgb(${78 + tone}, ${56 + tone * 0.8}, ${32 + tone * 0.5})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (Math.random() - 0.5) * 4, y + len);
        ctx.stroke();
      }
    }

    return canvas;
  }

  // Tạo texture tường mộc ấm bảo tàng văn hóa
  static createPlasterTexture(width = 512, height = 512) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Tông màu đất nung và vách gỗ ấm
    ctx.fillStyle = '#f4ede2';
    ctx.fillRect(0, 0, width, height);

    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 16;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise - 2));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise - 4));
    }
    ctx.putImageData(imgData, 0, 0);
    return canvas;
  }

  // Tạo texture gỗ lim sẫm cho cột và ghế
  static createWoodTexture(width = 512, height = 512) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#2b1b11'; // Gỗ lim Trường Sơn
    ctx.fillRect(0, 0, width, height);

    for (let y = 0; y < height; y += 3) {
      const alpha = 0.08 + Math.random() * 0.16;
      const shade = Math.random() > 0.5 ? 180 : 30;
      ctx.fillStyle = `rgba(${shade}, ${shade * 0.65}, ${shade * 0.35}, ${alpha})`;
      ctx.fillRect(0, y, width, 2 + Math.random() * 4);
    }
    return canvas;
  }

  // Toan tranh nền vải dệt Zèng
  static createCanvasWeaveTexture(width = 256, height = 256) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#4a3d34';
    ctx.fillRect(0, 0, width, height);

    for (let x = 0; x < width; x += 4) {
      for (let y = 0; y < height; y += 4) {
        const val = ((x % 8 === 0) ^ (y % 8 === 0)) ? 140 : 90;
        ctx.fillStyle = `rgba(${val}, ${val * 0.8}, ${val * 0.6}, 0.8)`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
    return canvas;
  }

  // TRANH NGHỆ THUẬT VĂN HÓA DÂN TỘC CƠ TU (Dành cho các khung phụ 6, 7, 8)
  static createArtwork(type, width = 1024, height = 768) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Nền chuyển màu núi rừng Trường Sơn hoàng hôn
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, '#1a1824');
    bg.addColorStop(0.4, '#4a251b');
    bg.addColorStop(0.7, '#8f3e24');
    bg.addColorStop(1, '#d87738');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Vẽ dãy núi Trường Sơn điệp trùng
    ctx.fillStyle = '#1c1718';
    ctx.beginPath();
    ctx.moveTo(0, height * 0.7);
    ctx.lineTo(width * 0.2, height * 0.5);
    ctx.lineTo(width * 0.45, height * 0.62);
    ctx.lineTo(width * 0.7, height * 0.45);
    ctx.lineTo(width, height * 0.68);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fill();

    // Mặt trời đỏ rực sau đỉnh núi
    const sunGrad = ctx.createRadialGradient(width * 0.7, height * 0.45, 10, width * 0.7, height * 0.45, 140);
    sunGrad.addColorStop(0, '#fff4cc');
    sunGrad.addColorStop(0.3, '#ffaa44');
    sunGrad.addColorStop(0.7, 'rgba(230, 80, 30, 0.4)');
    sunGrad.addColorStop(1, 'rgba(200, 50, 20, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(width * 0.7, height * 0.45, 140, 0, Math.PI * 2);
    ctx.fill();

    // Bóng cây Nêu và mái nhà Gươl in bóng lên nền trời
    ctx.fillStyle = '#0f0c0d';
    // Cột Nêu ở giữa
    ctx.fillRect(width * 0.38, height * 0.2, 14, height * 0.8);
    // Bông lau xòe trên cột nêu
    ctx.beginPath();
    ctx.moveTo(width * 0.38, height * 0.2);
    ctx.lineTo(width * 0.3, height * 0.12);
    ctx.lineTo(width * 0.38, height * 0.25);
    ctx.lineTo(width * 0.48, height * 0.12);
    ctx.fill();

    // Mái nhà Gươl mai rùa bên trái
    ctx.beginPath();
    ctx.ellipse(width * 0.2, height * 0.78, 120, 60, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Viền hoa văn thổ cẩm dưới chân tranh
    ctx.fillStyle = '#b83b28';
    ctx.fillRect(0, height - 36, width, 36);
    ctx.fillStyle = '#f5e4b8';
    for (let x = 0; x < width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x + 12, height - 32);
      ctx.lineTo(x + 22, height - 18);
      ctx.lineTo(x + 12, height - 4);
      ctx.lineTo(x + 2, height - 18);
      ctx.fill();
    }

    // Chữ ký nhà Gươl
    ctx.font = 'italic 16px "Playfair Display", Georgia, serif';
    ctx.fillStyle = 'rgba(255, 235, 180, 0.7)';
    ctx.textAlign = 'right';
    ctx.fillText('Nhà Gươl Văn Hóa Cơ Tu', width - 24, height - 45);

    return canvas;
  }

  // TẠO BẢNG TÊN HIỆN VẬT BẰNG ĐỒNG CỔ KHẮC HOA VĂN CƠ TU (Brass Plaque Texture)
  static createPlaqueCanvas(title, artist, year, subtitle = "") {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Nền kim loại phay xước đồng hun sẫm
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, '#1c1916');
    grad.addColorStop(0.5, '#2c251e');
    grad.addColorStop(1, '#181512');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Viền họa tiết thổ cẩm đỏ & vàng
    ctx.strokeStyle = '#c9a85c';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.strokeStyle = 'rgba(180, 45, 30, 0.7)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, 480, 224);

    // 4 đinh tán đồng ở 4 góc
    const rivets = [[24, 24], [488, 24], [24, 232], [488, 232]];
    rivets.forEach(([rx, ry]) => {
      ctx.fillStyle = '#e5c170';
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6e5623';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Chữ Title
    ctx.fillStyle = '#f8ecd5';
    ctx.font = 'bold 22px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    
    const shortTitle = title.length > 34 ? title.substring(0, 32) + '...' : title;
    ctx.fillText(shortTitle, 256, 72);

    // Đường gạch chỉ vàng hoa văn kỷ hà
    ctx.strokeStyle = '#c9a85c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(100, 92);
    ctx.lineTo(412, 92);
    ctx.stroke();

    // Họa tiết hình thoi nhỏ ở giữa đường chỉ
    ctx.fillStyle = '#c92a2a';
    ctx.beginPath();
    ctx.moveTo(256, 86);
    ctx.lineTo(262, 92);
    ctx.lineTo(256, 98);
    ctx.lineTo(250, 92);
    ctx.fill();

    // Nghệ sĩ & Năm
    ctx.fillStyle = '#d4af37';
    ctx.font = 'italic 16px "Playfair Display", Georgia, serif';
    ctx.fillText(`${artist} • ${year}`, 256, 128);

    // Chú thích phụ
    if (subtitle) {
      ctx.fillStyle = '#bbb2a3';
      ctx.font = '14px sans-serif';
      const shortSub = subtitle.length > 42 ? subtitle.substring(0, 40) + '...' : subtitle;
      ctx.fillText(shortSub, 256, 172);
    }

    ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.font = '11px sans-serif';
    ctx.fillText('DI SẢN VĂN HÓA DÂN TỘC CƠ TU', 256, 214);

    return canvas;
  }
}
