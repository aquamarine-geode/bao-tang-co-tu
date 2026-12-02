// ===================================================================
// CẤU HÌNH NHÀ GƯƠL VĂN HÓA DÂN TỘC CƠ TU (CƠ TU GUOL HOUSE)
// Lưu giữ & Tôn vinh Trang phục, Kiến trúc, Phong tục & Tín ngưỡng
// ===================================================================

export const DEFAULT_GALLERY_CONFIG = {
  settings: {
    galleryName: "NHÀ GƯƠL VĂN HÓA DÂN TỘC CƠ TU",
    subtitle: "Di Sản Văn Hóa & Nghệ Thuật Đại Ngàn Trường Sơn",
    lightingTheme: "cultural_warm",
    walkSpeed: 4.8,
    runSpeed: 8.5
  },

  // =================================================================
  // 5 BỨC ẢNH GỐC CỦA NGƯỜI DÙNG + CÁC BỨC HỌA VĂN HÓA CƠ TU
  // Đi kèm thông tin chuyên sâu, chú thích và BỘ CÂU HỎI NHẬN SAO ⭐
  // =================================================================
  frames: [
    {
      id: "frame-1",
      name: "Ảnh 1: Lễ Hội Ăn Trâu & Cột Tế Xơ-Nua",
      position: { x: -6, y: 2.8, z: -23.95 },
      rotationY: 0,
      width: 4.2,
      height: 2.7,
      title: "Lễ Hội Ăn Trâu & Cột Tế Xơ-Nua Linh Thiêng",
      artist: "Nhiếp ảnh Di sản Văn hóa",
      year: "Nghi lễ cổ truyền",
      medium: "Ảnh tư liệu thực địa • Bản làng vùng cao",
      imageUrl: "assets/images/kt1.jpg",
      description: "Lễ hội ăn trâu (người Cơ Tu gọi là Bhuôl Châu hoặc Kêtu) là nghi lễ hiến sinh và tạ ơn quan trọng bậc nhất của đồng bào Cơ Tu. Tại sân nhà Gươl, con trâu tế được buộc vào Cột tế Xơ-nua (Zơ-nua) - công trình điêu khắc gỗ tinh xảo vươn thẳng lên trời, đỉnh khắc hình chim Trơ-đưng huyền thoại. Các tráng sĩ Cơ Tu đóng khố thổ cẩm (chơ-đooh), mình trần vạm vỡ, tay vung gươm giáo, đánh cồng chiêng và hòa vào nhịp bước Tân tung dũng mãnh để tạ ơn Giàng (Trời, Thần Núi, Thần Rừng) đã ban cho buôn làng mưa thuận gió hòa, ấm no và xua tan dịch bệnh.",
      // Bộ câu hỏi đố vui nhận sao
      quiz: [
        {
          id: "q1_1",
          question: "Cột tế bằng gỗ chạm khắc hoa văn tinh xảo dựng giữa sân để buộc trâu tế có tên gọi truyền thống là gì?",
          options: [
            "Cột Xơ-nua (hoặc Zơ-nua)",
            "Cột Cờ Buôn",
            "Cột Chống Gió Bão",
            "Cột Treo Cồng Chiêng"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cột Xơ-nua (Zơ-nua) là cột tế linh thiêng được ví như trục nối đất với trời, đỉnh cột khắc chim Trơ-đưng mang khát vọng hòa bình và kết nối với đấng thần linh Giàng."
        },
        {
          id: "q1_2",
          question: "Trong thế giới quan tâm linh của người Cơ Tu, con trâu tế đóng vai trò thiêng liêng nào?",
          options: [
            "Sứ giả chở theo lời thỉnh cầu, ước vọng của buôn làng dâng lên Giàng (Thần linh)",
            "Chỉ là phần thưởng để thi đấu vật giữa các tráng sĩ",
            "Dùng để kéo gỗ dựng nhà sàn cho già làng",
            "Dùng để trao đổi bạc nén với thương nhân miền xuôi"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Người Cơ Tu coi con trâu là con vật linh thiêng và giàu có nhất. Việc hiến tế trâu là hành động trang trọng nhất để gửi thông điệp tri ân và ước vọng no ấm lên thần linh."
        },
        {
          id: "q1_3",
          question: "Trong lễ hội ăn trâu, các tráng sĩ Cơ Tu thường mặc trang phục truyền thống gì khi múa quanh cột tế?",
          options: [
            "Đóng khố thổ cẩm (chơ-đooh), mình trần, tay cầm khiên giáo hoặc cồng chiêng",
            "Áo dài gấm thêu rồng phượng",
            "Áo vest đen thắt cà vạt",
            "Áo giáp sắt thời phong kiến"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Các tráng sĩ đóng khố thổ cẩm chơ-đooh, khoe vẻ đẹp khỏe khoắn và hòa mình vào nhịp múa Tân tung dũng mãnh."
        }
      ]
    },
    {
      id: "frame-2",
      name: "Ảnh 2: Đêm Hội Lửa Thiêng & Vòng Múa Quanh Lửa",
      position: { x: 6, y: 2.8, z: -23.95 },
      rotationY: 0,
      width: 4.2,
      height: 2.7,
      title: "Đêm Hội Lửa Thiêng & Vòng Múa Đại Ngàn",
      artist: "Nhiếp ảnh Lễ hội Dân gian",
      year: "Không gian Đêm hội",
      medium: "Ảnh nghệ thuật đêm • Quảng trường văn hóa Cơ Tu",
      imageUrl: "assets/images/kt2.jpg",
      description: "Khi màn đêm buông xuống đại ngàn Trường Sơn, đống lửa thiêng được thắp sáng rực rỡ giữa quảng trường trung tâm. Toàn thể già trẻ gái trai, dân bản và du khách tay trong tay kết thành những vòng xòe tròn bất tận quanh ánh lửa bập bùng. Tiếng cồng chiêng, tiếng khèn và tiếng hát lý vang vọng núi rừng. Vòng tròn ấy không có điểm đầu cũng không có điểm cuối, tượng trưng cho khối đại đoàn kết keo sơn, lòng hiếu khách nồng hậu và khát vọng sống mãnh liệt của cộng đồng người Cơ Tu.",
      quiz: [
        {
          id: "q2_1",
          question: "Loài chim thiêng liêng thường được chạm khắc trên đỉnh cổng vòm và biểu tượng lễ hội Cơ Tu là loài chim nào?",
          options: [
            "Chim Trơ-đưng (loài chim huyền thoại tượng trưng cho tình nghĩa thủy chung và hòa bình)",
            "Chim Đại bàng biển khơi",
            "Chim Én mùa xuân",
            "Chim Cú vọ bóng đêm"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Chim Trơ-đưng (hay chim Tring) là linh điểu trong văn hóa Cơ Tu, xuất hiện trên khắp các hoa văn kiến trúc, trang phục và điêu khắc nhà Gươl."
        },
        {
          id: "q2_2",
          question: "Vòng người nắm tay nhau múa quanh đống lửa thiêng của người Cơ Tu biểu thị ý nghĩa gì?",
          options: [
            "Sự gắn kết bền chặt của cộng đồng, sự hòa hợp giữa con người với thiên nhiên",
            "Cuộc thi ai chạy nhanh nhất quanh đống lửa",
            "Nghi thức chia đều ruộng bậc thang",
            "Trò chơi trốn tìm đêm trăng"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Vòng tròn múa quanh lửa biểu trưng cho sự bình đẳng, gắn bó keo sơn máu thịt giữa mọi thành viên trong làng, không phân biệt giàu nghèo hay lạ quen."
        },
        {
          id: "q2_3",
          question: "Âm thanh nhạc cụ nào thường vang vọng cùng tiếng hát lý trong đêm hội lửa thiêng của người Cơ Tu?",
          options: [
            "Tiếng cồng chiêng, trống Tu-vơ và khèn bè đại ngàn",
            "Tiếng đàn piano và violin giao hưởng",
            "Tiếng đàn bầu và đàn nguyệt miền xuôi",
            "Tiếng kèn saxophone hiện đại"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Tiếng cồng chiêng, trống Tu-vơ và khèn bè hòa quyện tạo nên không khí thiêng liêng, rộn ràng khắp núi rừng Trường Sơn."
        }
      ]
    },
    {
      id: "frame-3",
      name: "Ảnh 3: Nhà Gươl Truyền Thống - Trái Tim Buôn Làng",
      position: { x: -6, y: 2.8, z: 23.95 },
      rotationY: Math.PI,
      width: 4.2,
      height: 2.7,
      title: "Nhà Gươl Truyền Thống - Linh Hồn Xứ Cơ Tu",
      artist: "Tư liệu Viện Văn hóa Dân tộc",
      year: "Kiến trúc Cổ truyền",
      medium: "Kiến trúc gỗ mây tre nứa độc bản",
      imageUrl: "assets/images/kt3.jpg",
      description: "Nhà Gươl (nhà làng truyền thống) là công trình kiến trúc trung tâm, linh hồn và biểu tượng cho sức mạnh, quyền uy của mỗi ngôi làng Cơ Tu. Được xây dựng hoàn toàn từ gỗ quý, nứa, mây và lợp lá nón kiên cố hình mai rùa cong vút, nhà Gươl đứng vững vàng qua mưa nắng đại ngàn. Đây là nơi già làng cùng các bô lão họp bàn việc hệ trọng, xét xử luật tục, tiếp đón khách quý phương xa, lưu giữ các báu vật cộng đồng (cồng chiêng, sừng trâu, đầu thú săn) và tổ chức các lễ hội lớn của buôn làng.",
      quiz: [
        {
          id: "q3_1",
          question: "Mái nhà Gươl truyền thống của người Cơ Tu có hình dáng đặc trưng mô phỏng hình tượng nào?",
          options: [
            "Hình mai rùa (tượng trưng cho sự trường tồn, vững chãi)",
            "Hình mũi thuyền buồm vượt sóng",
            "Hình kim tự tháp nhọn hoắt",
            "Hình mái vòm tròn kiểu La Mã"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Mái nhà Gươl có hình mai rùa khum tròn cong vút, giúp cản gió bão rừng núi hiệu quả và tượng trưng cho sự trường thọ, bền vững ngàn đời."
        },
        {
          id: "q3_2",
          question: "Theo phong tục ngàn đời của người Cơ Tu, ai là những người được phép ngủ qua đêm tại Nhà Gươl?",
          options: [
            "Các chàng trai chưa vợ của làng và khách nam giới phương xa đến thăm",
            "Phụ nữ và trẻ nhỏ trong làng",
            "Chỉ có thầy cúng của buôn làng",
            "Bất kỳ ai thích đều được ngủ tự do"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nhà Gươl mang tính tôn nghiêm của nam giới. Trai tráng chưa vợ ngủ lại tại Gươl để nghe các già làng truyền dạy kinh nghiệm săn bắn, đan lát, đánh cồng chiêng và sẵn sàng ứng trực bảo vệ làng khi có biến."
        },
        {
          id: "q3_3",
          question: "Trong kết cấu Nhà Gươl, bộ phận nào được ví như 'xương sống' hay linh hồn giữ vững toàn bộ ngôi nhà?",
          options: [
            "Cây cột cái (cột chủ) bằng gỗ quý dựng ở trung tâm",
            "Cánh cửa sổ bằng kính cường lực",
            "Ống khói bằng gạch nung",
            "Bậc tam cấp lát đá hoa cương"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cột cái bằng gỗ quý chạm khắc tinh xảo là biểu tượng cho sức mạnh, sự đoàn kết và linh hồn của cả ngôi làng Cơ Tu."
        }
      ]
    },
    {
      id: "frame-4",
      name: "Ảnh 4: Thổ Cẩm Dệt Cườm & Hát Lý Giao Duyên",
      position: { x: 6, y: 2.8, z: 23.95 },
      rotationY: Math.PI,
      width: 4.2,
      height: 2.7,
      title: "Trang Phục Thổ Cẩm Dệt Cườm & Nghệ Thuật Hát Lý",
      artist: "Nghệ nhân Dân gian Cơ Tu",
      year: "Di sản Phi vật thể",
      medium: "Thổ cẩm dệt hạt cườm chì & Vải bông nhuộm chàm",
      imageUrl: "assets/images/kt4.jpg",
      description: "Bức ảnh ghi lại nét đẹp rực rỡ của trang phục truyền thống Cơ Tu bên nghệ thuật Hát lý - Nói lý (Bh'nooch). Điểm độc đáo trứ danh chỉ có ở người Cơ Tu là nghề dệt Zèng (Dèng) chèn hạt cườm chì hoặc cườm thủy tinh trực tiếp vào sợi chỉ dệt, tạo nên các dải hoa văn hình học, động vật lấp lánh và trang trọng. Các già làng và nghệ nhân mặc áo dệt cườm (zơ-rơ), đầu chít khăn đỏ, đeo chuỗi vòng cườm ngũ sắc trước ngực, say sưa đối đáp những câu hát lý giàu triết lý nhân sinh, trong khi các thiếu nữ thể hiện điệu múa Da dă duyên dáng.",
      quiz: [
        {
          id: "q4_1",
          question: "Nghề thủ công trứ danh của phụ nữ Cơ Tu đã được vinh danh là Di sản văn hóa phi vật thể Quốc gia là nghề gì?",
          options: [
            "Nghề dệt thổ cẩm chèn cườm (Dệt Dèng / Zèng)",
            "Nghề gốm nung củi men ngọc",
            "Nghề thêu ren xuất khẩu",
            "Nghề đúc chuông đồng"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Kỹ thuật luồn từng hạt cườm nhỏ li ti vào sợi chỉ trong lúc dệt trên khung dệt nguyên sơ đòi hỏi sự kiên nhẫn và hoa tay tột bậc, tạo nên thương hiệu Thổ cẩm dệt Dèng độc bản của vùng Trường Sơn."
        },
        {
          id: "q4_2",
          question: "Nghệ thuật 'Hát lý - Nói lý' (Bh'nooch) của người Cơ Tu được thể hiện qua phương thức nào?",
          options: [
            "Dùng thơ ca, hình tượng ví von ẩn dụ dân gian sâu sắc để phân xử, khuyên răn và giao duyên",
            "Hát theo nhạc pop điện tử hiện đại",
            "Chỉ dùng tiếng huýt sáo không có lời",
            "Nói to tiếng để lấn át người đối thoại"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Hát lý - nói lý là đỉnh cao trí tuệ dân gian Cơ Tu, dùng lời thơ mượt mà giàu hình ảnh thiên nhiên để phân giải xích mích một cách thấu tình đạt lý hoặc gửi gắm tâm tình đôi lứa."
        },
        {
          id: "q4_3",
          question: "Phụ nữ Cơ Tu thường sử dụng loại khung dệt nào để tạo nên những tấm thổ cẩm Dèng tinh xảo?",
          options: [
            "Khung dệt thô sơ buộc ngang lưng (khung dệt không bàn đạp)",
            "Máy dệt công nghiệp chạy điện tự động",
            "Khung thêu tròn cầm tay nhỏ",
            "Máy dệt jacquard điều khiển bằng máy tính"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Người phụ nữ Cơ Tu dùng khung dệt buộc ngang lưng kết hợp đôi chân căng sợi và đôi tay khéo léo luồn từng hạt cườm vào sợi chỉ."
        }
      ]
    },
    {
      id: "frame-5",
      name: "Ảnh 5: Đại Vũ Điệu Tân Tung Da Dă",
      position: { x: 15.95, y: 2.8, z: -6 },
      rotationY: -Math.PI / 2,
      width: 4.2,
      height: 2.7,
      title: "Vũ Điệu Dâng Trời (Tân Tung Da Dă) - Di Sản Quốc Gia",
      artist: "Đoàn Nghệ thuật Dân gian Cơ Tu",
      year: "Di sản Quốc gia",
      medium: "Nghệ thuật Diễn xướng & Múa Lễ hội",
      imageUrl: "assets/images/kt5.jpg",
      description: "Toàn cảnh vòng múa Tân tung Da dă quy mô hàng trăm nghệ nhân quanh cây Nêu trung tâm tại lễ hội truyền thống. 'Tân tung' (nghĩa là vươn cao, vững vàng) dành riêng cho phái nam: các tráng sĩ đóng khố, ngực trần vạm vỡ, tay nắm khiên giáo hoặc gõ cồng chiêng, bước chân dứt khoát hùng dũng biểu trưng cho sức mạnh chinh phục thiên nhiên và chở che buôn làng. 'Da dă' (nghĩa là đón nhận, dâng lên) dành cho nữ giới: các cô gái Cơ Tu trong váy áo thổ cẩm rực rỡ, hai tay dâng ngang vai hướng lên cao, nhịp chân uyển chuyển thể hiện lòng tri ân sâu sắc trước ân huệ của Giàng và cầu mong sự sinh sôi nảy nở của giống nòi.",
      quiz: [
        {
          id: "q5_1",
          question: "Trong điệu múa 'Tân tung Da dă', động tác hai tay dâng ngang vai hướng lên trời của người phụ nữ mang thông điệp gì?",
          options: [
            "Đón nhận lộc trời, sinh khí đại ngàn và bày tỏ lòng biết ơn vô hạn đối với Giàng (Thần linh)",
            "Động tác với hái trái rừng trên cây cao",
            "Mô phỏng động tác gánh nước từ khe suối về làng",
            "Tập thể dục chào cờ buổi sáng"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! 'Da dă' nghĩa là tấm lòng rộng mở đón nhận ơn lành của trời đất. Đôi bàn tay dâng cao là cầu nối tâm linh giữa người phụ nữ Cơ Tu với đấng tạo hóa."
        },
        {
          id: "q5_2",
          question: "Đội hình di chuyển của điệu múa Tân tung Da dă quanh cây Nêu luôn tuân theo quy tắc nào?",
          options: [
            "Di chuyển theo vòng tròn ngược chiều kim đồng hồ quanh cây Nêu",
            "Di chuyển theo đường zigzag thẳng hàng",
            "Đứng yên một chỗ không được bước đi",
            "Chạy hỗn loạn tự do"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Người Cơ Tu múa vòng tròn ngược chiều kim đồng hồ quanh cây Nêu, vừa mô phỏng sự vận động của mặt trời và vũ trụ, vừa biểu thị dòng chảy bất tận của thời gian và đời người."
        },
        {
          id: "q5_3",
          question: "Trong tên gọi 'Tân tung Da dă', phần múa 'Tân tung' dành cho đối tượng nào và mang ý nghĩa gì?",
          options: [
            "Dành cho nam giới, biểu trưng cho sức mạnh vươn cao, dũng mãnh bảo vệ buôn làng",
            "Dành cho trẻ em chơi trò đuổi bắt",
            "Dành riêng cho người thổi sáo trúc ngồi một chỗ",
            "Nghi thức chèo thuyền vượt thác"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! 'Tân tung' là điệu múa mạnh mẽ, dứt khoát của các chàng trai Cơ Tu, thể hiện khí phách hiên ngang giữa đại ngàn."
        }
      ]
    },
    {
      id: "frame-6",
      name: "Ảnh 6: Điêu Khắc Gỗ Dân Gian & Tượng Nhà Mồ",
      position: { x: 15.95, y: 2.8, z: 6 },
      rotationY: -Math.PI / 2,
      width: 3.8,
      height: 2.5,
      title: "Nghệ Thuật Điêu Khắc Gỗ & Tượng Nhà Mồ Cơ Tu",
      artist: "Tư liệu Wikimedia Commons",
      year: "Di sản Mỹ thuật",
      medium: "Ảnh tư liệu • Gỗ rừng đẽo bằng rìu và dao quắm",
      imageUrl: "assets/images/kt6.png",
      proceduralArtType: "abstract_sunset",
      description: "Bên cạnh nhà Gươl, nghệ thuật điêu khắc gỗ nhà mồ (Ping) của người Cơ Tu là một kho tàng mỹ thuật tạo hình độc đáo. Bằng những dụng cụ thô sơ như cây rìu và con dao quắm, người nghệ nhân đã thổi hồn vào những thân gỗ thô ráp thành các bức tượng sinh động: người mẹ bồng con, tráng sĩ đánh chiêng, người ngồi chống cằm trầm tư hay hình ảnh thú rừng Trường Sơn, gửi gắm triết lý sâu sắc về sự luân hồi của sự sống và cái chết.",
      quiz: [
        {
          id: "q6_1",
          question: "Nghệ nhân Cơ Tu chạm khắc tượng gỗ dân gian chủ yếu bằng công cụ thô sơ nào?",
          options: [
            "Cây rìu đẽo và con dao quắm truyền thống",
            "Máy cưa điện và máy mài hiện đại",
            "Khuôn đúc kim loại tự động",
            "Dao khắc laser công nghệ cao"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Chỉ với cây rìu đẽo và con dao đi rừng mộc mạc, bàn tay tài hoa của nghệ nhân Cơ Tu đã tạo nên những nhát đẽo gọt dứt khoát, mộc mạc mà tràn đầy sức sống nguyên sơ."
        },
        {
          id: "q6_2",
          question: "Nhà mồ (Ping) của người Cơ Tu thường được trang trí các tượng gỗ và phù điêu nhằm mục đích gì?",
          options: [
            "Bầu bạn với người đã khuất và thể hiện tình cảm, triết lý luân hồi của người sống",
            "Để bán đấu giá cho khách du lịch",
            "Làm biển chỉ đường trong rừng sâu",
            "Dùng làm kho chứa thóc lúa"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Tượng nhà mồ thể hiện sự gắn bó không tách rời giữa thế giới người sống và tổ tiên đã khuất."
        },
        {
          id: "q6_3",
          question: "Hình tượng nào thường xuyên xuất hiện trong điêu khắc gỗ nhà Gươl và nhà mồ Cơ Tu?",
          options: [
            "Người đánh chiêng, mẹ bồng con, chim Trơ-đưng và các loài thú rừng Trường Sơn",
            "Tàu thủy và máy bay hiện đại",
            "Kim tự tháp và tượng nhân sư",
            "Các tòa nhà chọc trời"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nghệ nhân Cơ Tu khắc họa chân thực đời sống sinh hoạt buôn làng và thiên nhiên núi rừng xung quanh họ."
        }
      ]
    },
    {
      id: "frame-7",
      name: "Ảnh 7: Nghệ Thuật Đan Lát Gùi Mây Tre Cơ Tu",
      position: { x: -15.95, y: 2.8, z: -6 },
      rotationY: Math.PI / 2,
      width: 3.8,
      height: 2.5,
      title: "Nghệ Thuật Đan Lát Gùi Mây Tre Truyền Thống Cơ Tu",
      artist: "Bảo tàng Phụ nữ Việt Nam (Wikimedia)",
      year: "Thủ công Truyền thống",
      medium: "Ảnh tư liệu • Mây, tre, nứa gác bếp",
      imageUrl: "assets/images/kt7.jpg",
      proceduralArtType: "golden_hanoi",
      description: "Nghề đan lát mây tre nứa là niềm tự hào của đàn ông Cơ Tu. Từ những sợi mây rừng và nan tre được vót chuốt tỉ mỉ, hun khói bếp cho bền chắc chống mối mọt, người thợ tạo nên chiếc gùi có quai đeo vai vững chãi (như chiếc gùi Cơ Tu vùng A Lưới). Gùi dùng để gùi lúa rẫy, măng rừng, củi khô và là thước đo sự khéo léo, cần cù của người đàn ông trước khi lập gia đình.",
      quiz: [
        {
          id: "q7_1",
          question: "Người Cơ Tu thường xử lý nan mây, tre đan gùi bằng cách nào để bền chắc và chống mối mọt?",
          options: [
            "Gác lên giàn bếp để hun khói tự nhiên lâu ngày",
            "Ngâm vào nước biển mặn trong 3 tháng",
            "Phun sơn công nghiệp bóng loáng",
            "Phơi trong tủ lạnh âm độ"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Khói bếp giúp nan mây tre lên màu nâu bóng đẹp mắt, dẻo dai và tránh được mối mọt suốt hàng chục năm."
        },
        {
          id: "q7_2",
          question: "Trong phân công lao động truyền thống của người Cơ Tu, ai là người đảm nhiệm chính việc đan gùi mây tre?",
          options: [
            "Đàn ông và thanh niên trai tráng trong làng",
            "Chỉ có trẻ em dưới 5 tuổi",
            "Thương nhân từ miền biển lên đan thuê",
            "Chỉ có phụ nữ cao tuổi"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nếu phụ nữ Cơ Tu nổi tiếng với nghề dệt thổ cẩm Dèng thì đàn ông Cơ Tu lại khẳng định tài hoa qua nghề đan lát mây tre."
        },
        {
          id: "q7_3",
          question: "Bên cạnh gùi đi rẫy, nghề đan lát Cơ Tu còn nổi tiếng với loại sản phẩm tinh xảo nào?",
          options: [
            "Gùi ba ngăn (T'đoóc), mâm mây, hộp đựng trang sức và nơm cá",
            "Lọ hoa bằng pha lê cắt gọt",
            "Chảo gang đúc nguyên khối",
            "Giày da khâu máy"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Đôi tay tài hoa của người thợ Cơ Tu tạo ra rất nhiều vật dụng từ gùi ba ngăn đến mâm, hộp, dụng cụ đánh bắt cá."
        }
      ]
    },
    {
      id: "frame-8",
      name: "Ảnh 8: Trang Phục Thổ Cẩm Dệt Cườm Quảng Nam",
      position: { x: -15.95, y: 2.8, z: 6 },
      rotationY: Math.PI / 2,
      width: 3.8,
      height: 2.5,
      title: "Trang Phục Thổ Cẩm Dệt Cườm & Hoa Văn Kỷ Hà Cơ Tu",
      artist: "Bảo tàng Phụ nữ Việt Nam (Wikimedia)",
      year: "Hiện vật 1980 • Quảng Nam",
      medium: "Ảnh tư liệu • Vải bông nhuộm chàm, dệt cườm chì",
      imageUrl: "assets/images/kt8.jpg",
      proceduralArtType: "starry_night",
      description: "Mẫu trang phục truyền thống của người Cơ Tu vùng Quảng Nam với nền vải bông nhuộm chàm đen tự nhiên, kết hợp dải hoa văn hình học dệt trực tiếp cùng hạt cườm trắng lấp lánh trên sợi ngang. Mỗi họa tiết trên vải thổ cẩm đều là một ngôn ngữ biểu đạt thế giới quan: hình thoi (mắt chim Tring), răng cưa (dãy núi Trường Sơn) và bốn gam màu chủ đạo Đỏ - Đen - Trắng - Vàng.",
      quiz: [
        {
          id: "q8_1",
          question: "Bốn gam màu chủ đạo luôn hiện diện trên trang phục thổ cẩm và cột tế của người Cơ Tu là gì?",
          options: [
            "Đỏ, Đen, Trắng và Vàng",
            "Tím, Hồng, Xanh nõn chuối và Cam",
            "Chỉ duy nhất một màu Xám tro",
            "Xanh da trời và Hồng cánh sen"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Màu Đỏ, Đen, Trắng và Vàng là bảng màu triết học biểu tượng của người Cơ Tu, phản ánh sự tôn kính đối với đất, lửa, ánh sáng và sự tinh khiết của tự nhiên."
        },
        {
          id: "q8_2",
          question: "Họa tiết hình thoi trên thổ cẩm Cơ Tu thường tượng trưng cho hình ảnh nào?",
          options: [
            "Mắt chim Trơ-đưng (linh điểu) và hạt lúa ấm no",
            "Bánh xe ô tô hiện đại",
            "Ngọn hải đăng ngoài khơi",
            "Sóng wifi công nghệ"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Hoa văn hình thoi là biểu tượng mắt chim Trơ-đưng thiêng liêng và ước vọng mùa màng bội thu."
        },
        {
          id: "q8_3",
          question: "Màu nền chàm đen truyền thống trên vải bông Cơ Tu được nhuộm từ nguyên liệu gì?",
          options: [
            "Từ lá cây chàm, vỏ cây và bùn suối tự nhiên trong rừng",
            "Từ mực in công nghiệp nhập khẩu",
            "Từ sơn dầu pha xăng",
            "Từ phẩm màu hóa học tổng hợp"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Người Cơ Tu dùng lá chàm, vỏ cây và rễ cây rừng để nhuộm sợi bông thủ công, tạo màu sắc bền đẹp và thân thiện với thiên nhiên."
        }
      ]
    },
    {
      id: "frame-9",
      name: "Phòng Dệt Zèng - Ảnh 1: Nghệ Nhân Cơ Tu Dệt Thổ Cẩm",
      position: { x: -25.95, y: 2.8, z: -15 },
      rotationY: Math.PI / 2,
      width: 3.4,
      height: 2.3,
      title: "Nghệ Nhân Cơ Tu Dệt Thổ Cẩm Trên Khung Dệt Lưng",
      artist: "Tư liệu Wikimedia Commons",
      year: "Phòng Chuyên Đề Dệt Zèng",
      medium: "Ảnh tư liệu • Khung dệt cổ truyền Cơ Tu",
      imageUrl: "assets/images/kt9.jpg",
      description: "Tại phòng chuyên đề Nghề Dệt Thổ Cẩm Dèng, du khách có thể quan sát cận cảnh từng dải hoa văn kỷ hà được phụ nữ Cơ Tu luồn hạt cườm trực tiếp vào sợi dệt trên khung dệt buộc ngang lưng.",
      quiz: [
        {
          id: "q9_1",
          question: "Hạt cườm được người phụ nữ Cơ Tu đưa vào tấm vải Dèng ở công đoạn nào?",
          options: ["Luồn trực tiếp vào sợi chỉ ngay trong lúc dệt trên khung", "Khâu đính bằng keo dán sau khi may xong áo", "Vẽ bằng sơn màu lên bề mặt vải", "In chuyển nhiệt bằng máy"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Hạt cườm được xâu trực tiếp vào sợi dệt nên cực kỳ bền chắc và tạo hoa văn nổi bật."
        },
        {
          id: "q9_2",
          question: "Trang phục thổ cẩm Dèng thường được mặc vào những dịp nào quan trọng?",
          options: ["Lễ hội ăn trâu, lễ cưới hỏi, đón khách quý và ngày hội buôn làng", "Chỉ mặc khi đi ngủ ban đêm", "Chỉ mặc khi lội suối bắt cá", "Không bao giờ được mặc"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Thổ cẩm Dèng là niềm tự hào và lễ phục trang trọng nhất của đồng bào Cơ Tu."
        },
        {
          id: "q9_3",
          question: "Sợi vải truyền thống để dệt thổ cẩm Cơ Tu xưa kia được làm từ cây gì?",
          options: ["Cây bông tự nhiên trồng trên nương rẫy", "Sợi ni-lông tổng hợp", "Sợi thủy tinh công nghiệp", "Vỏ cây thông khô"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Đồng bào trồng bông, se sợi và nhuộm màu hoàn toàn bằng nguyên liệu tự nhiên."
        }
      ]
    },
    {
      id: "frame-10",
      name: "Phòng Dệt Zèng - Ảnh 2: Cận Cảnh Sợi Dệt & Hoa Văn",
      position: { x: -21, y: 2.8, z: -10.05 },
      rotationY: Math.PI,
      width: 3.4,
      height: 2.3,
      title: "Kỹ Thuật Căng Sợi & Tạo Hoa Văn Thổ Cẩm Cơ Tu",
      artist: "Tư liệu Wikimedia Commons",
      year: "Phòng Chuyên Đề Dệt Zèng",
      medium: "Ảnh tư liệu • Thủ công Truyền thống",
      imageUrl: "assets/images/kt10.jpg",
      description: "Những tấm áo zơ-rơ và váy thổ cẩm rực rỡ giúp nghệ nhân Cơ Tu tỏa sáng trong các buổi hát lý giao duyên và lễ hội truyền thống.",
      quiz: [
        {
          id: "q10_1",
          question: "Ai là người truyền dạy kỹ thuật dệt thổ cẩm Dèng cho thế hệ trẻ Cơ Tu?",
          options: ["Các bà, các mẹ truyền tay cho con gái từ nhỏ", "Các kỹ sư dệt may nước ngoài", "Các thợ rèn trong làng", "Học qua sách giáo khoa toán học"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nghề dệt Dèng được truyền nối bền bỉ qua các thế hệ phụ nữ Cơ Tu."
        },
        {
          id: "q10_2",
          question: "Nghề dệt thổ cẩm truyền thống của người Cơ Tu đã được công nhận danh hiệu gì?",
          options: ["Di sản văn hóa phi vật thể Quốc gia", "Kỷ lục công nghiệp nặng", "Giải thưởng kiến trúc hiện đại", "Không có danh hiệu nào"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nghề dệt thổ cẩm Cơ Tu là Di sản văn hóa phi vật thể Quốc gia quý giá."
        },
        {
          id: "q10_3",
          question: "Hoa văn đường lượn sóng trên vải Dèng biểu trưng cho yếu tố thiên nhiên nào?",
          options: ["Những dòng sông, con suối mát lành của Trường Sơn", "Đường cao tốc hiện đại", "Sóng biển khơi xa", "Đám mây bão tố"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Đường lượn sóng tượng trưng cho dòng sông, con suối nuôi sống buôn làng."
        }
      ]
    },
    {
      id: "frame-11",
      name: "Phòng Nhạc Cụ - Ảnh 1: Bộ Cồng Chiêng Cổ Truyền",
      position: { x: -25.95, y: 2.8, z: 15 },
      rotationY: Math.PI / 2,
      width: 3.4,
      height: 2.3,
      title: "Bộ Cồng Chiêng Đồng Đúc - Bảo Vật Nhà Gươl",
      artist: "Tư liệu Wikimedia Commons",
      year: "Phòng Chuyên Đề Nhạc Cụ",
      medium: "Ảnh tư liệu • Di sản Không gian Cồng Chiêng",
      imageUrl: "assets/images/kt11.jpg",
      description: "Trong không gian phòng chuyên đề Âm Nhạc & Vũ Điệu, tiếng cồng chiêng, trống Tu-vơ và khèn bè hòa quyện dẫn dắt bước chân vòng múa Tân tung Da dă bất tận.",
      quiz: [
        {
          id: "q11_1",
          question: "Nhạc cụ nào giữ vai trò lĩnh xướng nhịp điệu chính trong vũ điệu Tân tung Da dă?",
          options: ["Bộ cồng chiêng đồng và trống Tu-vơ", "Đàn guitar điện", "Kèn harmonica", "Đàn tranh 16 dây"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cồng chiêng và trống Tu-vơ tạo nên âm hưởng hào hùng dẫn nhịp toàn bộ vòng múa."
        },
        {
          id: "q11_2",
          question: "Động tác vung tay mạnh mẽ, dứt khoát của nam giới trong điệu Tân tung mô phỏng điều gì?",
          options: ["Sức mạnh chinh phục núi rừng, bảo vệ buôn làng", "Động tác chèo thuyền trên biển", "Động tác ngủ gật", "Động tác viết chữ"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Tân tung thể hiện khí phách anh hùng của tráng sĩ Cơ Tu."
        },
        {
          id: "q11_3",
          question: "Động tác hai tay nâng ngang vai hướng lên trời của nữ giới (Da dă) thể hiện tâm thế nào?",
          options: ["Thành kính đón nhận ơn lành của trời đất Giàng", "Che nắng buổi trưa", "Đuổi ong rừng", "Vẫy chào xe khách"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Da dă là điệu múa dâng trời đầy lòng biết ơn và duyên dáng."
        }
      ]
    },
    {
      id: "frame-12",
      name: "Phòng Nhạc Cụ - Ảnh 2: Diễn Tấu Cồng Chiêng Đại Ngàn",
      position: { x: -21, y: 2.8, z: 10.05 },
      rotationY: 0,
      width: 3.4,
      height: 2.3,
      title: "Nghệ Nhân Diễn Tấu Cồng Chiêng Trong Lễ Hội",
      artist: "Tư liệu Wikimedia Commons",
      year: "Phòng Chuyên Đề Nhạc Cụ",
      medium: "Ảnh tư liệu • Diễn xướng Lễ hội",
      imageUrl: "assets/images/kt12.jpg",
      description: "Khi ánh lửa thiêng bùng sáng, các nghệ nhân đánh chiêng, gõ trống và thổi khèn bè tạo nên bản hòa tấu vang vọng khắp đại ngàn Trường Sơn.",
      quiz: [
        {
          id: "q12_1",
          question: "Trong bộ cồng chiêng Cơ Tu, chiếc chiêng có núm ở giữa thường tạo ra âm thanh như thế nào?",
          options: ["Âm trầm vang xa, ngân dài làm nền cho bản nhạc", "Tiếng kêu chói tai như còi tàu", "Không phát ra tiếng", "Tiếng tách tách như gõ mõ"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Chiêng núm có âm sắc trầm ấm, ngân vang sâu lắng giữa núi rừng."
        },
        {
          id: "q12_2",
          question: "Ngoài cồng chiêng và trống, chàng trai Cơ Tu thường dùng nhạc cụ hơi nào để tỏ tình?",
          options: ["Khèn bè và sáo trúc", "Kèn trumpet đồng", "Đàn organ điện tử", "Trống jazz"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Khèn bè và sáo trúc là những nhạc cụ tâm tình gắn bó với tuổi trẻ Cơ Tu."
        },
        {
          id: "q12_3",
          question: "Đội hình vòng múa quanh đống lửa thiêng mang ý nghĩa biểu tượng gì?",
          options: ["Sự đoàn kết, bình đẳng và gắn bó cộng đồng", "Thi chạy tiếp sức", "Phân chia ranh giới đất", "Xếp hàng mua vé"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Vòng tròn đoàn kết gắn kết mọi thành viên trong buôn làng."
        }
      ]
    },
    {
      id: "frame-13",
      name: "Phòng Ẩm Thực - Ảnh 1: Cơm Lam Nướng Ống Nứa",
      position: { x: 0, y: 2.8, z: -33.95 },
      rotationY: 0,
      width: 3.4,
      height: 2.3,
      title: "Cơm Lam Nướng Ống Nứa - Hương Vị Đại Ngàn",
      artist: "Tư liệu Wikimedia Commons",
      year: "Phòng Chuyên Đề Ẩm Thực",
      medium: "Ảnh tư liệu • Ẩm thực Truyền thống",
      imageUrl: "assets/images/kt13.jpg",
      description: "Phòng chuyên đề Ẩm Thực & Rượu Tà-Vạt tái hiện không khí quây quần bên mâm cơm lam, thịt nướng ống tre và những ché rượu cần đậm đà tình anh em.",
      quiz: [
        {
          id: "q13_1",
          question: "Món cơm truyền thống được người Cơ Tu nấu trong ống nứa tươi trên than hồng gọi là gì?",
          options: ["Cơm lam", "Cơm tấm sườn bì", "Cơm chiên dương châu", "Bánh chưng rán"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cơm lam nướng ống nứa có hương thơm dẻo ngọt đặc trưng của núi rừng."
        },
        {
          id: "q13_2",
          question: "Thức uống tự nhiên chiết xuất từ đọt cây đoác rừng ủ vỏ cây chuồn của người Cơ Tu là gì?",
          options: ["Rượu Tà-vạt", "Trà sữa trân châu", "Cà phê sữa đá", "Nước mía ép"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Rượu Tà-vạt có vị ngọt thanh, hơi cay nồng tự nhiên rất được yêu thích."
        },
        {
          id: "q13_3",
          question: "Cá suối đặc sản vùng cao Trường Sơn thường được người Cơ Tu nướng than hồng là loại cá nào?",
          options: ["Cá niêng", "Cá hồi Na Uy", "Cá ngừ đại dương", "Cá mập trắng"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cá niêng sống ở khe suối đá chảy xiết, thịt thơm ngọt là đặc sản quý đãi khách."
        }
      ]
    },
    {
      id: "frame-14",
      name: "Phòng Ẩm Thực - Ảnh 2: Ché Rượu Cần Ủ Men Lá",
      position: { x: -4.95, y: 2.8, z: -29 },
      rotationY: Math.PI / 2,
      width: 3.4,
      height: 2.3,
      title: "Ché Rượu Cần & Cần Hút Trúc Đãi Khách Quý",
      artist: "Tư liệu Wikimedia Commons",
      year: "Phòng Chuyên Đề Ẩm Thực",
      medium: "Ảnh tư liệu • Men lá & Rượu cần cổ truyền",
      imageUrl: "assets/images/kt14.jpg",
      description: "Chiếc gùi mây tre bền chắc theo chân đồng bào Cơ Tu lên rẫy hái lúa nếp than, măng rừng, tiêu rừng và thảo mộc làm men rượu cần.",
      quiz: [
        {
          id: "q14_1",
          question: "Loại gia vị đặc trưng từ rừng Trường Sơn giúp món nướng Cơ Tu dậy mùi thơm nồng là gì?",
          options: ["Tiêu rừng (hạt dổi / mắc khén vùng cao) và ớt sim", "Phô mai bột nhập khẩu", "Sốt mayonnaise", "Mù tạt vàng"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Tiêu rừng và ớt sim mang lại hương vị cay thơm khó quên của ẩm thực Cơ Tu."
        },
        {
          id: "q14_2",
          question: "Món thịt nướng trong ống lồ ô (ống tre non) của người Cơ Tu thường được gọi là gì?",
          options: ["Thịt nướng ống t'roong", "Bò bít tết chảo gang", "Gà rán giòn cay", "Xúc xích xông khói"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Thịt ướp gia vị rừng cho vào ống lồ ô nướng trên than giúp giữ trọn nước ngọt."
        },
        {
          id: "q14_3",
          question: "Men ủ rượu cần (A-rắc) của người Cơ Tu được làm từ nguyên liệu gì?",
          options: ["Các loại lá, rễ cây thuốc quý trong rừng giã cùng bột gạo", "Men nở làm bánh mì công nghiệp", "Đường hóa học", "Nước ngọt có ga"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Men lá rừng tạo nên hương thơm thảo mộc dịu ngọt và không gây đau đầu."
        }
      ]
    }
  ],

  // =================================================================
  // 6 BỤC TRƯNG BÀY HIỆN VẬT 3D CỦA ĐỒNG BÀO CƠ TU
  // Sẵn sàng nhận Model GLB/GLTF từ người dùng HOẶC hiển thị hiện vật mẫu
  // =================================================================
  pedestals: [
    {
      id: "pedestal-1",
      name: "Bục Trung Tâm 1: Cột Tế Xơ-Nua Thần Linh",
      position: { x: -4, y: 0, z: 0 },
      title: "Cột Tế Xơ-Nua Linh Thiêng (Sacred Zơ-nua Pillar)",
      artist: "Nghệ nhân Điêu khắc Gỗ Buôn Làng",
      year: "Biểu tượng Tâm linh",
      description: "Cột tế bằng thân gỗ dổi nguyên khối cao vút, phần trên xòe ra hình bông lau đón gió ngàn và khắc hình linh điểu Trơ-đưng dang rộng cánh. Cột được trang trí hoa văn kỷ hà đen - trắng - đỏ tinh tế, là nơi hội tụ linh khí của đất trời trong ngày hội ăn trâu.",
      modelUrl: null,
      proceduralType: "zonua_pillar",
      scale: 1.0,
      yOffset: 0.85,
      rotationSpeed: 0.006,
      hasVitrine: false,
      hasRopeBarrier: true,
      quiz: [
        {
          id: "qp_1",
          question: "Cột tế Xơ-nua trong lễ hội Cơ Tu được xem là biểu tượng kết nối giữa:",
          options: [
            "Mặt đất (Con người) với Bầu trời (Thần linh Giàng)",
            "Các ngôi nhà sàn với nhau",
            "Người thợ săn với con thú rừng",
            "Hai bờ sông đối diện"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cột tế Xơ-nua là chiếc cầu nối thiêng liêng đưa lời nguyện cầu của toàn bộ buôn làng lên các đấng siêu nhiên."
        },
        {
          id: "qp_1_2",
          question: "Trên đỉnh cột tế Xơ-nua thường được chạm khắc hình tượng loài vật linh thiêng nào?",
          options: [
            "Chim Trơ-đưng dang rộng cánh (biểu tượng hòa bình và thủy chung)",
            "Cá chép hóa rồng",
            "Sư tử đá phương Tây",
            "Chim công múa quạt"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Hình tượng chim Trơ-đưng trên đỉnh cột tế mang khát vọng bình yên và kết nối với thần linh Giàng."
        },
        {
          id: "qp_1_3",
          question: "Cột tế Xơ-nua thường được chế tác từ loại vật liệu nào của núi rừng Trường Sơn?",
          options: [
            "Thân gỗ dổi hoặc gỗ rừng nguyên khối đẽo gọt và sơn hoa văn tự nhiên",
            "Bê tông cốt thép đúc sẵn",
            "Ống thép không gỉ mạ kẽm",
            "Đá cẩm thạch nhập khẩu"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nghệ nhân Cơ Tu chọn thân gỗ dổi thẳng, đẹp từ rừng già để tạc nên cột tế Xơ-nua."
        }
      ]
    },
    {
      id: "pedestal-2",
      name: "Bục Trung Tâm 2: Trống Tu-Vơ & Bộ Cồng Chiêng",
      position: { x: 4, y: 0, z: 0 },
      title: "Trống Sấm Tu-Vơ & Bộ Cồng Chiêng Cổ",
      artist: "Bảo vật Thiêng Buôn Làng",
      year: "Nhạc khí Cổ truyền",
      description: "Trống Tu-vơ được đục từ một khúc gỗ bưng nguyên khối bịt da trâu già, tiếng trống rền vang như sấm dậy núi rừng kêu gọi dân làng tụ hội. Đi cùng trống là bộ chiêng bằng đồng thau đúc cổ kính, linh hồn của các bản hòa tấu trong ngày đại lễ.",
      modelUrl: null,
      proceduralType: "gongs",
      scale: 1.0,
      yOffset: 0.85,
      rotationSpeed: 0.008,
      hasVitrine: false,
      hasRopeBarrier: true,
      quiz: [
        {
          id: "qp_2",
          question: "Nhịp cồng chiêng và tiếng trống Tu-vơ của người Cơ Tu đóng vai trò cốt lõi nào?",
          options: [
            "Giữ nhịp điệu cho bước chân múa Tân tung Da dă và đánh thức hồn thiêng núi rừng",
            "Dùng để xua đuổi đàn chim sẻ ăn lúa",
            "Chỉ dùng vào những ngày mưa to gió lớn",
            "Dùng làm tín hiệu giờ ăn cơm trưa"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nhạc khí cồng chiêng và trống Tu-vơ là linh hồn sống của mọi lễ hội, dẫn dắt từng nhịp chân khoan thai, hùng dũng của điệu múa dâng trời."
        },
        {
          id: "qp_2_2",
          question: "Mặt trống Tu-vơ truyền thống của người Cơ Tu được làm từ chất liệu gì để có âm thanh vang rền như sấm?",
          options: [
            "Da trâu già căng trên thân gỗ bưng nguyên khối",
            "Màng nhựa tổng hợp",
            "Vải bạt dệt công nghiệp",
            "Lá chuối rừng phơi khô"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Da trâu già có độ dày và đàn hồi cao giúp tiếng trống Tu-vơ vang vọng khắp núi rừng."
        },
        {
          id: "qp_2_3",
          question: "Bộ cồng chiêng quý của người Cơ Tu thường được cất giữ trang trọng ở đâu trong buôn làng?",
          options: [
            "Tại Nhà Gươl hoặc nhà của già làng trưởng tộc",
            "Ngoài bờ suối đầu làng",
            "Trong hang đá trên đỉnh núi cao",
            "Chôn dưới gốc cây đa"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Cồng chiêng là báu vật cộng đồng nên luôn được lưu giữ trang trọng tại Nhà Gươl."
        }
      ]
    },
    {
      id: "pedestal-3",
      name: "Bục Cánh Đông 1: Gùi Ba Ngăn (T'đoóc)",
      position: { x: 10, y: 0, z: -10 },
      title: "Chiếc Gùi Ba Ngăn Danh Dự (T'đoóc Nam Giới)",
      artist: "Nghệ nhân Đan lát Mây tre",
      year: "Vật dụng Tiêu biểu",
      description: "Chiếc gùi T'đoóc ba ngăn là vật bất ly thân của các trượng phu Cơ Tu khi đi rừng, săn bắn hay đi sứ buôn làng khác. Được đan bằng mây rừng xử lý qua khói bếp dẻo dai tuyệt đối, các ngăn phân bố khoa học để đựng tên nỏ, cơm lam và chiến lợi phẩm.",
      modelUrl: null,
      proceduralType: "backpack",
      scale: 1.0,
      yOffset: 0.85,
      rotationSpeed: 0.01,
      hasVitrine: true,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_3_1",
          question: "Chiếc gùi ba ngăn (T'đoóc) truyền thống là vật dụng đặc trưng dành cho ai?",
          options: [
            "Nam giới Cơ Tu khi đi rừng, săn bắn hoặc đi sứ buôn làng khác",
            "Chỉ dùng để đựng hoa cưới trong phòng",
            "Dành cho thợ lặn bắt ngọc trai ngoài biển",
            "Chỉ dùng để trang trí trên mái nhà"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Gùi ba ngăn T'đoóc là vật bất ly thân của người đàn ông Cơ Tu khi vào rừng hay đi xa."
        },
        {
          id: "qp_3_2",
          question: "Cấu tạo 3 ngăn của chiếc gùi T'đoóc giúp người đi rừng phân chia đồ dùng như thế nào?",
          options: [
            "Ngăn đựng cơm lam, ngăn đựng tên nỏ/dao đi rừng và ngăn đựng sản vật",
            "Ngăn đựng sách vở, ngăn đựng laptop và ngăn đựng bút",
            "Cả 3 ngăn đều chỉ dùng để chứa nước uống",
            "Ngăn đựng vàng bạc, ngăn đựng lụa là và ngăn đựng gốm sứ"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Thiết kế 3 ngăn khoa học giúp bảo quản đồ ăn, vũ khí săn bắn và sản vật rừng gọn gàng."
        },
        {
          id: "qp_3_3",
          question: "Nguyên liệu chính để đan chiếc gùi T'đoóc dẻo dai bền bỉ suốt nhiều năm là gì?",
          options: [
            "Sợi mây rừng và nan tre nứa đã qua xử lý khói bếp",
            "Dây kẽm và lưới sắt",
            "Sợi ni-lông tái chế",
            "Vỏ cây dừa khô"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Mây rừng và tre nứa hun khói bếp giúp chiếc gùi chịu lực tốt và chống ẩm mốc, mối mọt."
        }
      ]
    },
    {
      id: "pedestal-4",
      name: "Bục Cánh Đông 2: Ché Rượu Cần Hoàng Gia & Khèn A-hắt",
      position: { x: 10, y: 0, z: 10 },
      title: "Ché Rượu Cần Cổ & Cần Hút Bằng Trúc",
      artist: "Bảo vật Lưu truyền",
      year: "Gia bảo Buôn làng",
      description: "Chiếc ché cổ bằng gốm da lươn tráng men sẫm màu, dùng để ủ rượu cần dâng cúng tổ tiên trong dịp mừng lúa mới. Cắm vào ché là các ống cần hút bằng trúc rừng thanh mảnh, mời gọi mọi người cùng sẻ chia từng giọt men nồng ấm áp.",
      modelUrl: null,
      proceduralType: "wine_urn",
      scale: 1.0,
      yOffset: 0.85,
      rotationSpeed: 0.007,
      hasVitrine: true,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_4_1",
          question: "Cần hút rượu cần của người Cơ Tu thường được làm từ loại cây nào trong rừng?",
          options: [
            "Ống trúc rừng nhỏ, thẳng và rỗng ruột",
            "Ống đồng đúc nguyên khối",
            "Ống nhựa dẻo công nghiệp",
            "Cành cây sồi đặc ruột"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Ống trúc rừng thanh mảnh giúp giữ trọn hương vị thơm nồng của men lá rượu cần."
        },
        {
          id: "qp_4_2",
          question: "Bên cạnh rượu cần ủ trong ché, người Cơ Tu còn nổi tiếng với loại rượu tự nhiên nào lấy từ đọt cây rừng?",
          options: [
            "Rượu Tà-vạt chiết từ đọt cây đoác ủ với vỏ cây chuồn",
            "Rượu vang nho lên men trong thùng gỗ sồi",
            "Rượu sake ủ từ gạo Nhật",
            "Rượu táo mèo Tây Bắc"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Rượu Tà-vạt là đặc sản trứ danh của đồng bào Cơ Tu vùng núi Trường Sơn."
        },
        {
          id: "qp_4_3",
          question: "Việc mời khách quý cùng uống chung một ché rượu cần trong Nhà Gươl thể hiện điều gì?",
          options: [
            "Lòng hiếu khách nồng hậu, sự tin cậy và tình đoàn kết gắn bó như anh em",
            "Cuộc thi uống rượu xem ai say trước",
            "Nghi thức tính tiền bữa ăn",
            "Cách để thử độc tố trong nước"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Quây quần bên ché rượu cần là biểu tượng đẹp của tình bằng hữu và sự gắn kết cộng đồng Cơ Tu."
        }
      ]
    },
    {
      id: "pedestal-5",
      name: "Bục Cánh Tây 1: Tượng Điêu Khắc Gỗ Dân Gian",
      position: { x: -10, y: 0, z: -10 },
      title: "Tượng Gỗ Người Phụ Nữ Giã Gạo & Tráng Sĩ Thổi Khèn",
      artist: "Nghệ nhân Tạc tượng Dân gian",
      year: "Nghệ thuật Tạo hình",
      description: "Tác phẩm điêu khắc mộc mạc từ thân gỗ rừng già, đặc tả hình tượng người phụ nữ Cơ Tu lưng gùi con tay giã cối gạo và chàng trai nghiêng mình thổi khèn bè tỏ tình trong đêm trăng.",
      modelUrl: null,
      proceduralType: "wood_statue",
      scale: 1.0,
      yOffset: 0.85,
      rotationSpeed: 0.009,
      hasVitrine: false,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_5_1",
          question: "Hình tượng người phụ nữ giã gạo trong điêu khắc gỗ Cơ Tu ca ngợi phẩm chất gì?",
          options: [
            "Sự cần cù, tảo tần nuôi dưỡng buôn làng và tình mẫu tử thiêng liêng",
            "Kỹ năng chiến đấu trên chiến trường",
            "Nghề đi biển đánh bắt cá xa bờ",
            "Nghệ thuật viết thư pháp"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Tượng người phụ nữ giã gạo tôn vinh vai trò trụ cột gia đình và sự chịu thương chịu khó của mẹ, của chị."
        },
        {
          id: "qp_5_2",
          question: "Chàng trai Cơ Tu trong tượng gỗ thường thổi khèn bè vào dịp nào?",
          options: [
            "Những đêm trăng tỏ tình giao duyên hoặc trong các buổi lễ hội buôn làng",
            "Khi đi ngủ một mình trong rừng",
            "Khi đang chèo thuyền vượt thác",
            "Khi đang đẽo tượng gỗ"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Tiếng khèn bè réo rắt là cầu nối tâm tình của các chàng trai cô gái Cơ Tu."
        },
        {
          id: "qp_5_3",
          question: "Nét đặc sắc trong phong cách tạc tượng gỗ dân gian Cơ Tu là gì?",
          options: [
            "Đường nét đẽo gọt mộc mạc, dứt khoát bằng rìu nhưng rất giàu biểu cảm và sinh động",
            "Chạm khắc siêu mịn bằng máy CNC hiện đại",
            "Đúc từ thạch cao trắng rồi sơn bóng",
            "Ghép từ hàng nghìn mảnh thủy tinh màu"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Vẻ đẹp nguyên sơ, phóng khoáng chính là hồn cốt của nghệ thuật điêu khắc gỗ Trường Sơn."
        }
      ]
    },
    {
      id: "pedestal-6",
      name: "Bục Cánh Tây 2: Nhạc Cụ Tre Nứa & Nỏ Săn Bắn",
      position: { x: -10, y: 0, z: 10 },
      title: "Dàn Khèn Bè & Cung Nỏ Đi Rừng Cơ Tu",
      artist: "Vũ khí & Nhạc khí Cổ",
      year: "Hiện vật Bản địa",
      description: "Chiếc nỏ bằng gỗ gụ dây cung bằng vỏ cây rừng dẻo dai bách phát bách trúng, cùng chiếc khèn bè nhiều ống trúc ghép đôi cất lên giai điệu thánh thót tựa tiếng chim ca suối reo.",
      modelUrl: null,
      proceduralType: "bamboo_flutes",
      scale: 1.0,
      yOffset: 0.85,
      rotationSpeed: 0.012,
      hasVitrine: true,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_6_1",
          question: "Dây cung của chiếc nỏ săn bắn truyền thống người Cơ Tu thường được bện từ nguyên liệu gì?",
          options: [
            "Sợi vỏ cây rừng dẻo dai (như vỏ cây gai, dây mây) se chặt",
            "Dây cáp thép công nghiệp",
            "Dây cao su tổng hợp",
            "Dây cước câu cá bằng nhựa"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Dây vỏ cây rừng se chặt có độ đàn hồi và sức bật cực mạnh, giúp mũi tên bay xa và chuẩn xác."
        },
        {
          id: "qp_6_2",
          question: "Khèn bè của người Cơ Tu tạo ra âm thanh bằng cách nào?",
          options: [
            "Ghép nhiều ống trúc có lưỡi gà đồng/tre để thổi ra hòa âm thánh thót",
            "Dùng dùi gỗ gõ lên mặt trống da",
            "Kéo dây cung qua dây đàn kim loại",
            "Lắc mạnh các quả chuông đồng"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Khèn bè gồm nhiều ống trúc ghép đôi, phát ra âm thanh hòa quyện tựa tiếng suối reo chim hót."
        },
        {
          id: "qp_6_3",
          question: "Trong đời sống nam giới Cơ Tu, việc sở hữu cây nỏ tốt và biết thổi khèn bè thể hiện điều gì?",
          options: [
            "Sự tài hoa, bản lĩnh săn bắn bảo vệ buôn làng và tâm hồn lãng mạn",
            "Địa vị thương nhân buôn bán giàu có",
            "Chức vụ thầy thuốc chữa bệnh",
            "Kỹ năng đóng thuyền gỗ vượt biển"
          ],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Người đàn ông Cơ Tu vừa dũng mãnh với cây nỏ đi rừng, vừa tinh tế qua tiếng khèn bè giao duyên."
        }
      ]
    },
    {
      id: "pedestal-7",
      name: "Phòng Dệt Zèng - Bục 3D: Gùi Đan Mây & Sợi Thổ Cẩm",
      position: { x: -19.2, y: 0, z: -17.4 },
      title: "Hiện Vật Thủ Công: Gùi Mây Đựng Sợi Dệt Zèng",
      artist: "Nghệ nhân Phòng Dệt Cơ Tu",
      year: "Phòng Chuyên Đề Dệt Zèng",
      description: "Chiếc gùi mây tre dùng để đựng các cuộn chỉ bông nhuộm chàm, hạt cườm chì và con thoi gỗ trong quá trình dệt vải Dèng.",
      modelUrl: null,
      proceduralType: "backpack",
      scale: 0.9,
      yOffset: 0.85,
      rotationSpeed: 0.01,
      hasVitrine: true,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_7_1",
          question: "Trong quá trình dệt thổ cẩm, người phụ nữ Cơ Tu dùng vật gì để luồn sợi chỉ ngang?",
          options: ["Con thoi gỗ chuốt nhẵn", "Kim khâu máy công nghiệp", "Cây đũa sắt", "Kìm bấm dây"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Con thoi gỗ nhẹ và nhẵn giúp đưa sợi chỉ ngang qua lại đều đặn."
        },
        {
          id: "qp_7_2",
          question: "Màu đỏ truyền thống trên thổ cẩm Cơ Tu thường được nhuộm từ rễ cây gì?",
          options: ["Vỏ và rễ cây rừng tự nhiên (như cây dẻ, cây vạng)", "Phẩm màu thực phẩm nhân tạo", "Sơn móng tay", "Mực bút bi"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Người Cơ Tu khai thác vỏ cây, rễ cây rừng để tạo ra sắc đỏ bền màu."
        },
        {
          id: "qp_7_3",
          question: "Để hoàn thành một tấm thổ cẩm Dèng dài mặc lễ hội, nghệ nhân thường mất bao lâu?",
          options: ["Từ vài tuần đến hàng tháng trời tỉ mỉ", "Chỉ mất 15 phút", "Mất 1 giờ đồng hồ", "Không cần thời gian"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Mỗi tấm vải Dèng kết tinh hàng trăm giờ lao động kiên nhẫn."
        }
      ]
    },
    {
      id: "pedestal-8",
      name: "Phòng Nhạc Cụ - Bục 3D: Dàn Khèn Bè & Sáo Trúc Cổ",
      position: { x: -19.2, y: 0, z: 17.4 },
      title: "Bộ Nhạc Cụ Hơi Tre Nứa Cổ Truyền Cơ Tu",
      artist: "Nghệ nhân Chế tác Nhạc khí",
      year: "Phòng Chuyên Đề Nhạc Cụ",
      description: "Những ống sáo trúc, khèn bè nhiều ống được khoét lỗ âm tỉ mỉ để cất lên giai điệu trong trẻo của núi rừng Trường Sơn.",
      modelUrl: null,
      proceduralType: "bamboo_flutes",
      scale: 0.95,
      yOffset: 0.85,
      rotationSpeed: 0.012,
      hasVitrine: true,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_8_1",
          question: "Khèn bè của người Cơ Tu được ghép từ nhiều ống gì?",
          options: ["Ống trúc hoặc nứa nhỏ có độ dài khác nhau", "Ống nhựa PVC", "Ống đồng thau", "Ống thủy tinh"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Các ống trúc dài ngắn khác nhau tạo nên cao độ âm thanh phong phú."
        },
        {
          id: "qp_8_2",
          question: "Âm thanh của tiếng khèn bè Cơ Tu thường được ví với hình ảnh nào?",
          options: ["Tiếng suối reo và tiếng chim rừng hót", "Tiếng còi xe trên phố", "Tiếng máy cưa gỗ", "Tiếng sấm sét ầm ầm"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Giai điệu khèn bè mộc mạc, thanh thoát hòa nhịp cùng thiên nhiên."
        },
        {
          id: "qp_8_3",
          question: "Khi đánh chiêng kết hợp nhảy múa, người Cơ Tu di chuyển theo chiều nào?",
          options: ["Ngược chiều kim đồng hồ quanh tâm lễ hội", "Đi giật lùi theo hàng dọc", "Chạy theo hình số 8", "Đứng yên xoay tròn tại chỗ"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Vòng múa luôn đi ngược chiều kim đồng hồ quanh cây Nêu."
        }
      ]
    },
    {
      id: "pedestal-9",
      name: "Phòng Ẩm Thực - Bục 3D: Ché Ủ Men Rượu Cần Gia Bảo",
      position: { x: 2.8, y: 0, z: -26.8 },
      title: "Ché Gốm Ủ Rượu Cần & Men Lá Trường Sơn",
      artist: "Bảo vật Gia đình Cơ Tu",
      year: "Phòng Chuyên Đề Ẩm Thực",
      description: "Chiếc ché gốm cổ chuyên dùng để ủ nếp than và men lá rừng, là trung tâm của mọi cuộc vui đón khách quý tại Nhà Gươl.",
      modelUrl: null,
      proceduralType: "wine_urn",
      scale: 0.95,
      yOffset: 0.85,
      rotationSpeed: 0.008,
      hasVitrine: true,
      hasRopeBarrier: false,
      quiz: [
        {
          id: "qp_9_1",
          question: "Loại gạo nào thường được người Cơ Tu dùng để nấu cơm ủ rượu cần thơm ngon nhất?",
          options: ["Gạo nếp than hoặc nếp rẫy hạt mẩy", "Gạo mì ăn liền", "Bột mì trắng", "Hạt ngô sống"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Nếp than rẫy tạo màu đẹp và vị ngọt đậm cho ché rượu cần."
        },
        {
          id: "qp_9_2",
          question: "Lá rừng dùng để bịt kín miệng ché khi ủ rượu cần thường là lá gì?",
          options: ["Lá chuối rừng hơ lửa cho dẻo", "Giấy bạc công nghiệp", "Màng bọc thực phẩm nhựa", "Vải bạt ni-lông"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Lá chuối rừng hơ lửa vừa kín hơi vừa tăng hương thơm tự nhiên."
        },
        {
          id: "qp_9_3",
          question: "Khi uống rượu cần chung với khách quý, chủ nhà người Cơ Tu thể hiện điều gì?",
          options: ["Sự tin tưởng tuyệt đối và tấm lòng hiếu khách chân thành", "Muốn khách mau say để về sớm", "Phân biệt đẳng cấp giàu nghèo", "Thử độ bền của ống trúc"],
          correctIndex: 0,
          starReward: 1,
          explanation: "Chính xác! Chung một ché rượu cần là biểu tượng của tình anh em gắn bó."
        }
      ]
    }
  ]
};
