export type Language = "vi" | "en";
export type Lang = Language;

export const translations = {
  vi: {
    brand: {
      company: "Bolttech Việt Nam",
      clientSub: "Cổng thông tin 1C Việt Nam",
      skipToContent: "Chuyển tới nội dung chính",
    },
    nav: {
      general: "Thông tin chung",
      benefits: "Quyền lợi 1C",
      documents: "Trung tâm Tài liệu",
      claims: "Bồi thường & App",
      notes: "Lưu ý quan trọng",
      contact: "Liên hệ",
      lookupDocsBtn: "Tài liệu & Biểu mẫu",
    },
    hero: {
      badge: "Hiệu lực: 03/11/2026 – 02/11/2027 · Hợp đồng 26CN.SK.01.01V059001404",
      btnBenefits: "Xem Quyền lợi CBNV",
      btnDocuments: "Tải 8 Tài liệu & Biểu mẫu",
      btnClaims: "Hướng dẫn Bồi thường",
      btnChat: "Hỏi Trợ lý AI",
    },
    general: {
      sectionTag: "Phần I",
      title: "Thông\u00A0tin Chung & Thời\u00A0gian Chờ",
      subtitle:
        "Chương\u00A0trình Bảo\u00A0hiểm Sức\u00A0khỏe & Tai\u00A0nạn dành riêng cho Cán\u00A0bộ Nhân\u00A0viên Công\u00A0ty TNHH 1C Việt\u00A0Nam",
      cards: [
        { label: "Đơn vị được bảo hiểm", value: "Công ty TNHH 1C Việt Nam (Dành riêng cho CBNV)" },
        { label: "Công ty Bảo hiểm", value: "DBV Thành Đô · TPA: Fullerton Việt Nam" },
        { label: "Số Hợp đồng & Thời hạn", value: "26CN.SK.01.01V059001404 (03/11/2026 – 02/11/2027)" },
        { label: "Phạm vi địa lý & Tư vấn", value: "Việt Nam · Tư vấn: Bolttech Việt Nam" },
      ],
      changesTitle: "Điểm nổi\u00A0bật Chương\u00A0trình 1C Việt\u00A0Nam 2026–2027",
      changesList: [
        "Chương trình dành riêng cho Cán bộ Nhân viên 1C Việt Nam (Hợp đồng lao động / thử việc từ 02 tháng trở lên, độ tuổi 15 ngày – 65 tuổi, tái tục đến 70 tuổi).",
        "Quyền lợi Thai sản tăng mạnh từ 50.000.000 VNĐ (năm 2025) lên tối đa 105.000.000 VNĐ/năm (năm 2026) trong hạn mức Nội trú.",
        "Miễn toàn bộ thời gian chờ cho Tai nạn, Ốm bệnh thông thường, Nha khoa, Khám thai định kỳ, Bệnh đặc biệt & Bệnh có sẵn.",
        "Trợ cấp ngày nghỉ điều trị Tai nạn & Nằm viện điều trị bệnh: 500.000 VNĐ/ngày (tối đa 60 ngày/năm = 30.000.000 VNĐ/năm).",
        "Hồ sơ Ngoại trú & Nha khoa dưới 10.000.000 VNĐ được duyệt hoàn toàn online qua App Fullerton Health Concierge hoặc Email (không cần nộp bản cứng).",
        "Áp dụng 34 điều khoản mở rộng đặc biệt (Khám định kỳ phát hiện bệnh, Stent tim mạch 70/30, Mụn nhọt/nám da, Nước muối sinh lý, Vitamin, Hóa đơn điện tử...).",
      ],
      waitingTitle: "Bảng Thời\u00A0gian Chờ Áp\u00A0dụng (Hợp\u00A0đồng 2026–2027)",
      waitingHeaders: ["Quyền lợi / Trường hợp", "Thời gian chờ", "Ghi chú chi tiết"],
      waitingRows: [
        ["Tai nạn", "0 ngày (Không áp dụng)", "Hiệu lực ngay từ ngày bắt đầu tham gia bảo hiểm"],
        ["Ốm\u00A0bệnh thông\u00A0thường / Nha\u00A0khoa\nKhám\u00A0thai định\u00A0kỳ", "0 ngày (Không áp dụng)", "Được bảo hiểm ngay từ ngày hiệu lực hợp đồng"],
        ["Điều trị Bệnh đặc biệt, Bệnh có sẵn", "0 ngày (Không áp dụng)", "Miễn thời gian chờ điều trị cho CBNV 1C Việt Nam"],
        ["Biến chứng thai sản", "Tỷ lệ 60 ngày", "Áp dụng chờ tỷ lệ cho phần hạn mức tăng thêm (+55 triệu so với 2025)"],
        ["Sinh đẻ (Sinh thường & Sinh mổ)", "Tỷ lệ 270 ngày", "50tr cũ hưởng 100%; phần tăng thêm (+55tr) tính theo số ngày/270"],
        ["Tử vong do bệnh thông thường", "30 ngày", "Kể từ ngày bắt đầu tham gia bảo hiểm"],
        ["Tử\u00A0vong / TTVV do bệnh có\u00A0sẵn, đặc\u00A0biệt, mãn\u00A0tính,\nthai\u00A0sản", "365 ngày", "Miễn nếu đã tham gia đủ 01 năm liên tục từ hợp đồng trước"],
      ],
    },
    benefits: {
      sectionTag: "Phần II",
      title: "Bảng Quyền\u00A0lợi Bảo\u00A0hiểm Cán\u00A0bộ Nhân\u00A0viên 1C",
      subtitle:
        "Tra\u00A0cứu chi\u00A0tiết hạn\u00A0mức Tai\u00A0nạn, Sinh\u00A0mạng, Nội\u00A0trú, Thai\u00A0sản, Ngoại\u00A0trú, Nha\u00A0khoa và 34 Điều\u00A0khoản Mở\u00A0rộng",
      downloadHandbookBtn: "Tải Sổ tay Bảo hiểm 1C VN 2026 (PDF)",
      tabs: {
        overview: "Tai nạn & Sinh mạng",
        inpatient: "Nội trú & Thai sản",
        outpatient: "Ngoại trú & Nha khoa",
        extensions: "34 Điều khoản Mở rộng",
      },
      tableHeaders: {
        benefit: "Hạng mục Quyền lợi",
        limit: "Hạn mức Bảo hiểm (1C Việt Nam)",
      },
    },
    documents: {
      sectionTag: "Phần III",
      title: "Trung\u00A0tâm Tài\u00A0liệu & Biểu\u00A0mẫu Thông\u00A0minh",
      subtitle:
        "Chọn đúng đối\u00A0tượng sử\u00A0dụng hoặc chủ\u00A0đề nội\u00A0dung, hay gõ từ\u00A0khóa để tìm và tải file gốc",
      searchPlaceholder: "Tìm nhanh: sổ tay, thai sản, tai nạn, nha khoa, blacklist, fullerton, 909...",
      audienceFilterLabel: "Lọc theo đối tượng / nhu cầu:",
      audienceTabs: {
        all: "Tất cả CBNV",
        general: "CBNV Chung",
        maternity: "Thai sản & Lưu ý",
        accident: "Điều trị Tai nạn",
        outpatient_dental: "Ngoại trú & Nha khoa",
      },
      categoryFilterLabel: "Lọc theo nhóm nội dung:",
      categoryTabs: {
        all: "Tất cả nội dung",
        handbook: "Sổ tay & Quyền lợi",
        forms: "Biểu mẫu Bồi thường",
        network_blacklist: "Bảo lãnh & Blacklist",
        fullerton_app: "App Fullerton",
        rules_exclusions: "Quy tắc & Loại trừ",
      },
      quickTagsLabel: "Từ khóa gợi ý:",
      viewBtn: "Xem trực tiếp",
      downloadBtn: "Tải file gốc",
      noResults: "Không tìm thấy tài liệu phù hợp với bộ lọc hiện tại.",
      resetBtn: "Đặt lại bộ lọc",
      countLabel: "Đang hiển thị",
      ofTotalLabel: "trên tổng số",
      docsWord: "tài liệu",
    },
    claims: {
      sectionTag: "Phần IV",
      title: "Hướng\u00A0dẫn Bảo\u00A0lãnh & Bồi\u00A0thường",
      subtitle:
        "Quy\u00A0trình 3 kênh nộp hồ\u00A0sơ (App Fullerton Health Concierge, Email, Bản\u00A0cứng) và biểu\u00A0mẫu tải trực\u00A0tiếp",
      channelsTitle: "3 Kênh Giải quyết Quyền lợi & Bồi thường",
      channels: [
        {
          badge: "Khuyên dùng · < 10 triệu",
          title: "Kênh 1: App Fullerton Health Concierge",
          desc: "Duyệt hồ sơ Ngoại trú & Nha khoa dưới 10.000.000 VNĐ hoàn toàn bằng ảnh chụp/scan trên App, không cần gửi bản cứng.",
          bullets: [
            "Tên đăng nhập: CCCD-1CVN (IN HOA, viết liền, VD: 012345678-1CVN)",
            "Mật khẩu mặc định: YYYYMMDD (Năm Tháng Ngày sinh)",
            "Chụp rõ mặt trang chứng từ và đường link tra cứu Hóa đơn VAT",
          ],
          docUrl: "/documents/fhvi-hdsd-ung-dung-di-dong-fullerton-health-concierge.pdf",
          docLabel: "Tải HDSD App Fullerton (PDF)",
        },
        {
          badge: "Khám không cần trả tiền trước",
          title: "Kênh 2: Bảo lãnh Viện phí Trực tiếp",
          desc: "Xuất trình Thẻ bảo hiểm điện tử trên App Fullerton + CCCD tại quầy bảo lãnh của Bệnh viện thuộc mạng lưới FHVI.",
          bullets: [
            "Không áp dụng bảo lãnh cho: Tai nạn, Cấp cứu, Trợ cấp, Khám trước/sau nằm viện",
            "Kiểm tra kỹ số tiền bảo lãnh thực tế trước khi ký xác nhận xuất viện",
            "Nếu bị từ chối bảo lãnh: tự thanh toán trước và nộp hồ sơ bồi thường sau",
          ],
          docUrl: "/documents/fhvi-directbilling-network-update-26-06-2025.pdf",
          docLabel: "Tải DS Bệnh viện Bảo lãnh (PDF)",
        },
        {
          badge: ">= 10 triệu / Nội trú / Tai nạn",
          title: "Kênh 3: Email & Nộp Bản cứng qua Bolttech",
          desc: "Gửi ảnh hồ sơ qua Email để Bolttech kiểm tra trước (Title: 1C VN – Check HSBT – Tên NĐBH), sau đó nộp bản cứng nếu thuộc diện bắt buộc.",
          bullets: [
            "Hạn nộp hồ sơ: tối đa 120 ngày kể từ ngày điều trị",
            "Thời gian giải quyết: 15 ngày làm việc (30 ngày nếu cần xác minh)",
            "Email check HSBT: chien.duong@bolttech.io (HN) / thuyet.nguyen@bolttech.io (HCM)",
          ],
          docUrl: "/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx",
          docLabel: "Tải Giấy Yêu cầu Bồi thường (.docx)",
        },
      ],
      formsTitle: "Biểu\u00A0mẫu & Tài\u00A0liệu Bồi\u00A0thường Bắt\u00A0buộc",
      formsSubtitle: "Tải trực tiếp các biểu mẫu Word (.docx) và danh sách bệnh viện",
      forms: [
        {
          title: "Giấy Đề\u00A0nghị Yêu\u00A0cầu Bồi\u00A0thường (Claim Form FHVI)",
          desc: "Ghi rõ Tên Công ty TNHH 1C Việt Nam, Số HĐ 26CN.SK.01.01V059001404 & TK ngân hàng nhận tiền (CBNV tự ký, không cần dấu Công ty).",
          file: "/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx",
        },
        {
          title: "Bản Tường\u00A0trình Tai\u00A0nạn (Mẫu chuẩn FHVI)",
          desc: "Nộp kèm khi bồi thường chi phí y tế do tai nạn hoặc trợ cấp 500k/ngày nghỉ điều trị tai nạn.",
          file: "/documents/fhvi-ban-tuong-trinh-tai-nan.docx",
        },
        {
          title: "Danh\u00A0sách Mạng\u00A0lưới Bảo\u00A0lãnh Viện\u00A0phí Fullerton",
          desc: "53 trang danh sách CSYT bảo lãnh Nội trú, Ngoại trú & Nha khoa trên toàn quốc.",
          file: "/documents/fhvi-directbilling-network-update-26-06-2025.pdf",
        },
        {
          title: "Danh\u00A0sách CSYT & Nha\u00A0khoa Loại\u00A0trừ DBV (Blacklist)",
          desc: "42 Nha khoa, 6 Nhà thuốc & 9 Bệnh viện/Phòng khám bị từ chối chi trả bảo hiểm.",
          file: "/documents/danh-sach-loai-tru-bao-hiem-dbv.docx",
        },
      ],
      checklistTitle: "Checklist Chứng từ Yêu cầu Bồi thường (Tóm tắt)",
      checklistItems: [
        {
          group: "Ngoại trú / Nha khoa",
          items: [
            "Giấy yêu cầu bồi thường (tải mẫu .docx bên trên)",
            "Sổ/Phiếu khám bệnh có chẩn đoán, chữ ký BS & dấu CSYT (BV công miễn dấu nếu có mã vạch)",
            "Đơn thuốc (mua trong vòng 05 ngày kể từ ngày kê toa) & Kết quả XN/chẩn đoán hình ảnh",
            "Hóa đơn VAT xuất NGAY TRONG NGÀY khám/mua thuốc + Bảng kê chi tiết",
          ],
        },
        {
          group: "Nội trú / Thai sản / Tai nạn",
          items: [
            "Giấy ra viện (chấp nhận bản sao y/công chứng nếu các chứng từ y tế khác là bản gốc)",
            "Giấy chứng nhận Phẫu thuật (sinh mổ cần ghi rõ nguyên nhân chỉ định mổ lấy thai)",
            "Tai nạn: kèm Bản tường trình tai nạn (<10tr cần người làm chứng; >10tr cần xác nhận Công ty/CA)",
            "Trợ cấp ngày nghỉ tai nạn (500k/ngày): kèm chỉ định nghỉ của BS & Bảng chấm công Công ty",
          ],
        },
      ],
    },
    notes: {
      sectionTag: "Phần V",
      title: "Lưu\u00A0ý Quan\u00A0trọng & Điều\u00A0khoản Loại\u00A0trừ",
      subtitle:
        "Nắm vững các quy\u00A0định dưới đây giúp Cán\u00A0bộ Nhân\u00A0viên 1C Việt\u00A0Nam tránh bị từ\u00A0chối hoặc yêu\u00A0cầu bổ\u00A0sung chứng\u00A0từ:",
      items: [
        {
          title: "1. Xuất Hóa đơn VAT NGAY TRONG NGÀY (Nghị định 70/2025/NĐ-CP)",
          content:
            "Từ 01/06/2025, hóa đơn khám bệnh/mua thuốc (kể cả dưới 200.000đ) BẮT BUỘC phải xuất cùng ngày điều trị/ra viện/mua thuốc. Nếu BV cấp mã QR, phải quét và điền email xuất hóa đơn ngay trong ngày.",
        },
        {
          title: "2. Kiểm tra Danh sách Blacklist DBV trước khi đi khám",
          content:
            "DBV từ chối chi trả tại 42 Phòng khám Nha khoa, 6 Nhà thuốc, 9 BV/PK (Tràng An, Nam Thăng Long, Hàm Rồng, Thiên Hòa, Việt Hàn, Minh Tâm...) và hệ thống VLTL ACC, Prochipro, Maple Healthcare.",
          docUrl: "/documents/danh-sach-loai-tru-bao-hiem-dbv.docx",
          docLabel: "Tải Danh sách Loại trừ DBV (.docx)",
        },
        {
          title: "3. Khám sức khỏe định kỳ & Khám không có đơn thuốc",
          content:
            "Nếu tự đi khám nên ghi rõ triệu chứng (mệt, đau đầu, đau bụng...) thay vì ghi 'Kiểm tra tổng quát'. Trường hợp bác sĩ kết luận bệnh nhưng không kê đơn thuốc chỉ được trả tối đa 500.000đ/năm.",
        },
        {
          title: "4. Quy định Nhổ răng khôn & Cạo vôi răng",
          content:
            "Nhổ răng khôn phải có chỉ định/triệu chứng bệnh lý (răng viêm, sưng đau, mọc lệch), không bảo hiểm nếu 'nhổ theo yêu cầu'. Cạo vôi răng giới hạn tối đa 400.000đ/năm.",
        },
        {
          title: "5. Thời hạn mua thuốc & Số ngày thuốc tối đa",
          content:
            "Thuốc mua trong vòng 05 ngày kể từ ngày kê toa (nhưng hóa đơn xuất đúng ngày mua). Bệnh thông thường kê tối đa 30 ngày thuốc; bệnh mãn tính theo danh mục BYT tối đa 3 tháng.",
        },
        {
          title: "6. Các điểm loại trừ chính theo Quy tắc QĐ 909 DBV",
          content:
            "Không bảo hiểm bệnh bẩm sinh/di truyền, thẩm mỹ (implant, răng sứ), thực phẩm chức năng/mỹ phẩm, rối loạn giấc ngủ/stress, vi phạm pháp luật/nồng độ cồn.",
          docUrl: "/documents/qd-909-quy-tac-bh-cham-soc-suc-khoe.pdf",
          docLabel: "Tải Quy tắc QĐ 909 (PDF)",
        },
      ],
    },
    contact: {
      sectionTag: "Phần VI",
      title: "Thông\u00A0tin Liên\u00A0hệ & Hỗ\u00A0trợ",
      subtitle: "Đội ngũ Bolttech Việt Nam & Fullerton Health luôn sẵn sàng hỗ trợ CBNV 1C Việt Nam",
      cards: [
        {
          role: "Hỗ trợ Hợp đồng & Quyền lợi (Bolttech)",
          name: "Ms. Quỳnh Mai",
          phone: "0904 990 910",
          email: "mai.pham@bolttech.io",
          address: "Tư vấn & Quản lý Hợp đồng 1C Việt Nam",
        },
        {
          role: "Bồi thường Miền Bắc — Hà Nội (Bolttech)",
          name: "Mr. Dương Hùng Chiến",
          phone: "0838 830 038",
          email: "chien.duong@bolttech.io",
          address: "Phòng 3, Tầng 11, Tòa nhà Harec, Số 4A Láng Hạ, P. Giảng Võ, Hà Nội",
        },
        {
          role: "Bồi thường Miền Nam — TP.HCM (Bolttech)",
          name: "Ms. Nguyễn Thị Ánh Thuyết",
          phone: "0967 740 239",
          email: "thuyet.nguyen@bolttech.io",
          address: "Tầng 3, Tòa nhà An Khánh, Số 63 Phạm Ngọc Thạch, P. Xuân Hòa, TP.HCM",
        },
        {
          role: "Đơn vị Xử lý Bồi thường (Fullerton Health VN)",
          name: "CSKH & Bảo lãnh FHVI",
          phone: "(+84) 28 3925 6193",
          email: "tpa-inquiry@fullertonhealth.com",
          address: "Tầng 01, L’Mak (Nam Á Plaza), 127 Hồng Hà, P.09, Q. Phú Nhuận, TP.HCM",
        },
      ],
      aiBannerTitle: "Cần tra cứu nhanh? Hỏi trợ lý AI ngay",
      aiQuestions: [
        "Quyền lợi Thai sản 105 triệu và thời gian chờ tỷ lệ tính như thế nào?",
        "Cách đăng nhập App Fullerton Health Concierge và nộp hồ sơ online?",
        "Quy định xuất hóa đơn VAT trong ngày theo Nghị định 70/2025?",
        "Danh sách bệnh viện bảo lãnh và các cơ sở bị loại trừ (Blacklist DBV)?",
      ],
      suggestedQuestions: [
        "Quyền lợi Thai sản 105 triệu và thời gian chờ tỷ lệ tính như thế nào?",
        "Cách đăng nhập App Fullerton Health Concierge và nộp hồ sơ online?",
        "Quy định xuất hóa đơn VAT trong ngày theo Nghị định 70/2025?",
        "Danh sách bệnh viện bảo lãnh và các cơ sở bị loại trừ (Blacklist DBV)?",
      ],
    },
    chatbot: {
      title: "Trợ lý AI",
      headerTitle: "Trợ lý AI",
      greeting:
        "Xin chào! Tôi là Trợ lý AI Bảo hiểm 1C Việt Nam (Bolttech). Bạn muốn tra cứu quyền lợi Nhân viên, cách dùng App Fullerton, danh sách bảo lãnh hay quy định hóa đơn VAT?",
      welcomeMsg:
        "Xin chào! Tôi là Trợ lý AI Bảo hiểm 1C Việt Nam (Bolttech). Bạn muốn tra cứu quyền lợi Nhân viên, cách dùng App Fullerton, danh sách bảo lãnh hay quy định hóa đơn VAT?",
      quickPromptsLabel: "Câu hỏi gợi ý:",
      thinking: "Đang tra cứu tài liệu 1C...",
      placeholder: "Nhập câu hỏi về bảo hiểm 1C Việt Nam...",
      inputPlaceholder: "Nhập câu hỏi về bảo hiểm 1C Việt Nam...",
      send: "Gửi",
      sendBtn: "Gửi",
      reset: "Cuộc trò chuyện mới",
      clearChat: "Làm mới cuộc trò chuyện",
    },
  },
  en: {
    brand: {
      company: "Bolttech Vietnam",
      clientSub: "1C Vietnam Portal",
      skipToContent: "Skip to main content",
    },
    nav: {
      general: "General Info",
      benefits: "1C Benefits",
      documents: "Document Center",
      claims: "Claims & App",
      notes: "Important Notes",
      contact: "Contact",
      lookupDocsBtn: "Docs & Forms",
    },
    hero: {
      badge: "Policy Period: 03/11/2026 – 02/11/2027 · Policy 26CN.SK.01.01V059001404",
      btnBenefits: "View Employee Benefits",
      btnDocuments: "Download 8 Docs & Forms",
      btnClaims: "Claims Guide",
      btnChat: "Ask AI Assistant",
    },
    general: {
      sectionTag: "Section I",
      title: "General Information & Waiting Periods",
      subtitle:
        "Health & Personal Accident Insurance Program exclusively for 1C Vietnam Co., Ltd. Employees",
      cards: [
        { label: "Insured Organization", value: "1C Vietnam Co., Ltd. (Employees Only)" },
        { label: "Insurer & TPA", value: "DBV Thanh Do · TPA: Fullerton Vietnam" },
        { label: "Policy No. & Period", value: "26CN.SK.01.01V059001404 (03/11/2026 – 02/11/2027)" },
        { label: "Geographical Scope & Broker", value: "Vietnam · Consultant: Bolttech Vietnam" },
      ],
      changesTitle: "Key Highlights of 1C Vietnam 2026–2027 Program",
      changesList: [
        "Exclusively for 1C Vietnam Employees (employment/probation contract >= 2 months; age 15 days – 65 years, renewable up to 70).",
        "Maternity sub-limit significantly increased from 50,000,000 VND (2025) to 105,000,000 VND/year (2026) under Inpatient.",
        "0-day waiting period for Accidents, Common Illnesses, Dental Care, Routine Prenatal Checkups, Special & Pre-existing Conditions.",
        "Daily Allowance for Accident Medical Leave & Illness Hospitalization: 500,000 VND/day (max 60 days/year = 30,000,000 VND/year).",
        "Outpatient & Dental claims under 10,000,000 VND are settled 100% online via Fullerton Health Concierge App or Email.",
        "Includes 34 special extensions (checkups revealing illness, 70/30 cardiac stents, acne/hyperpigmentation treatment, saline sprays, vitamins, e-invoices...).",
      ],
      waitingTitle: "Applicable Waiting Periods (2026–2027 Policy)",
      waitingHeaders: ["Benefit / Condition", "Waiting Period", "Details"],
      waitingRows: [
        ["Accidents", "0 days (Waived)", "Covered immediately from policy effective date"],
        ["Common Illnesses / Dental / Routine Prenatal", "0 days (Waived)", "Covered immediately from policy effective date"],
        ["Special & Pre-existing Conditions (Treatment)", "0 days (Waived)", "Waiting period waived for 1C Vietnam Employees"],
        ["Maternity Complications", "Pro-rata 60 days", "Pro-rata applies to the +55M VND limit increase vs. 2025"],
        ["Childbirth (Normal & C-Section)", "Pro-rata 270 days", "50M base covered 100%; +55M increase calculated pro-rata / 270 days"],
        ["Death due to Common Illness", "30 days", "From enrollment start date"],
        ["Death/TPD due to Pre-existing, Special, Chronic, Maternity", "365 days", "Waived if continuously insured for 1 full year from prior policy"],
      ],
    },
    benefits: {
      sectionTag: "Section II",
      title: "1C Vietnam Employee Benefit Schedule",
      subtitle:
        "Detailed limits for Accident, Life, Inpatient, Maternity, Outpatient, Dental, and 34 Policy Extensions",
      downloadHandbookBtn: "Download 1C VN 2026 Handbook (PDF)",
      tabs: {
        overview: "Accident & Life",
        inpatient: "Inpatient & Maternity",
        outpatient: "Outpatient & Dental",
        extensions: "34 Policy Extensions",
      },
      tableHeaders: {
        benefit: "Benefit Item",
        limit: "Coverage Limit (1C Vietnam)",
      },
    },
    documents: {
      sectionTag: "Section III",
      title: "Smart Document & Form Center",
      subtitle:
        "Filter by employee situation or content category, or type keywords to find and download original files",
      searchPlaceholder: "Search: handbook, maternity, accident, dental, blacklist, fullerton, 909...",
      audienceFilterLabel: "Filter by target / situation:",
      audienceTabs: {
        all: "All Employees",
        general: "General Staff",
        maternity: "Maternity & Notes",
        accident: "Accident Claims",
        outpatient_dental: "Outpatient & Dental",
      },
      categoryFilterLabel: "Filter by content topic:",
      categoryTabs: {
        all: "All Topics",
        handbook: "Handbook & Benefits",
        forms: "Claim Forms",
        network_blacklist: "Network & Blacklist",
        fullerton_app: "Fullerton App",
        rules_exclusions: "Rules & Exclusions",
      },
      quickTagsLabel: "Suggested keywords:",
      viewBtn: "View Online",
      downloadBtn: "Download File",
      noResults: "No documents match your current filter.",
      resetBtn: "Reset Filters",
      countLabel: "Showing",
      ofTotalLabel: "of",
      docsWord: "documents",
    },
    claims: {
      sectionTag: "Section IV",
      title: "Direct Billing & Claims Guide",
      subtitle:
        "3 submission channels (Fullerton Health Concierge App, Email, Hard-Copy) and downloadable forms",
      channelsTitle: "3 Claim & Direct Billing Channels",
      channels: [
        {
          badge: "Recommended · < 10M VND",
          title: "Channel 1: Fullerton Health Concierge App",
          desc: "Outpatient & Dental claims under 10,000,000 VND are processed via App photos/scans without sending hard copies.",
          bullets: [
            "Username: CCCD-1CVN (UPPERCASE, no spaces, e.g. 012345678-1CVN)",
            "Default Password: YYYYMMDD (Birth Year Month Day)",
            "Ensure clear photos of all medical docs and VAT invoice lookup link",
          ],
          docUrl: "/documents/fhvi-hdsd-ung-dung-di-dong-fullerton-health-concierge.pdf",
          docLabel: "Download Fullerton App Guide (PDF)",
        },
        {
          badge: "Cashless Hospitalization",
          title: "Channel 2: Direct Billing Network",
          desc: "Present your Fullerton e-Card on the App + National ID (CCCD) at the insurance desk of network hospitals.",
          bullets: [
            "Not applicable to: Accidents, Emergencies, Allowances, Pre/Post-hospitalization",
            "Verify the approved amount carefully before signing discharge papers",
            "If declined: pay upfront and submit a reimbursement claim afterward",
          ],
          docUrl: "/documents/fhvi-directbilling-network-update-26-06-2025.pdf",
          docLabel: "Download Direct Billing List (PDF)",
        },
        {
          badge: ">= 10M / Inpatient / Accident",
          title: "Channel 3: Email Pre-check & Hard-Copy",
          desc: "Email document photos to Bolttech for pre-check (Subject: 1C VN – Check HSBT – Insured Name), then submit hard copies if required.",
          bullets: [
            "Submission deadline: within 120 days from treatment date",
            "Processing time: 15 working days (30 days if verification needed)",
            "Pre-check email: chien.duong@bolttech.io (HN) / thuyet.nguyen@bolttech.io (HCMC)",
          ],
          docUrl: "/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx",
          docLabel: "Download Claim Form (.docx)",
        },
      ],
      formsTitle: "Mandatory Claim Forms & Hospital Lists",
      formsSubtitle: "Direct download for Word (.docx) templates and PDF directories",
      forms: [
        {
          title: "Insurance Claim Request Form (FHVI)",
          desc: "Fill in 1C Vietnam Co., Ltd., Policy 26CN.SK.01.01V059001404 & your bank account (employee signature only).",
          file: "/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx",
        },
        {
          title: "Accident Report Form (FHVI)",
          desc: "Required for accidental medical claims and 500k/day accident medical leave allowance.",
          file: "/documents/fhvi-ban-tuong-trinh-tai-nan.docx",
        },
        {
          title: "Fullerton Direct Billing Network",
          desc: "53-page directory of Inpatient, Outpatient & Dental direct billing facilities nationwide.",
          file: "/documents/fhvi-directbilling-network-update-26-06-2025.pdf",
        },
        {
          title: "DBV Excluded Clinics & Pharmacies (Blacklist)",
          desc: "42 Dental clinics, 6 Pharmacies & 9 Hospitals/Clinics excluded from reimbursement.",
          file: "/documents/danh-sach-loai-tru-bao-hiem-dbv.docx",
        },
      ],
      checklistTitle: "Claim Document Checklist (Summary)",
      checklistItems: [
        {
          group: "Outpatient / Dental",
          items: [
            "Completed Claim Form (.docx above)",
            "Medical booklet/report with diagnosis, doctor signature & clinic stamp (public hospital barcode exempt)",
            "Prescription (buy medicine within 05 days) & Lab/Imaging results",
            "VAT Invoice issued ON THE SAME DAY as visit/purchase + Itemized breakdown",
          ],
        },
        {
          group: "Inpatient / Maternity / Accident",
          items: [
            "Discharge summary (certified copy accepted if other medical docs are originals)",
            "Surgery certificate (C-section requires medical indication on records)",
            "Accident: Accident Report (<10M needs witness info; >10M needs Company/Police confirmation)",
            "Accident Leave Allowance (500k/day): Doctor's off-work note & Company timesheet",
          ],
        },
      ],
    },
    notes: {
      sectionTag: "Section V",
      title: "Important Notes & Key Exclusions",
      subtitle:
        "Understanding these rules helps 1C Vietnam Employees avoid claim rejections or document supplementation requests:",
      items: [
        {
          title: "1. Same-Day VAT Invoice Rule (Decree 70/2025/NĐ-CP)",
          content:
            "Effective 01/06/2025, VAT invoices (even under 200,000 VND) MUST be issued on the exact same day of outpatient visit / discharge / medicine purchase. Scan hospital QR codes on the same day!",
        },
        {
          title: "2. Check DBV Blacklist Before Visiting Any Clinic",
          content:
            "DBV excludes 42 Dental clinics, 6 Pharmacies, 9 Hospitals/Clinics (Trang An, Nam Thang Long, Ham Rong, Thien Hoa, Viet Han, Minh Tam...) and ACC, Prochipro, Maple Healthcare for physiotherapy.",
          docUrl: "/documents/danh-sach-loai-tru-bao-hiem-dbv.docx",
          docLabel: "Download DBV Blacklist (.docx)",
        },
        {
          title: "3. Routine Checkups & Visits Without Prescriptions",
          content:
            "State your actual symptoms (fatigue, headache, etc.) instead of 'general checkup'. Visits with a diagnosis but no prescription are capped at 500,000 VND/year.",
        },
        {
          title: "4. Wisdom Tooth Extraction & Scaling Limits",
          content:
            "Wisdom tooth extraction requires medical symptoms (inflammation, pain); elective extraction is excluded. Dental scaling is capped at 400,000 VND/year.",
        },
        {
          title: "5. Medicine Purchase Window & Max Days",
          content:
            "Buy medicine within 05 days of prescription (invoice dated on purchase day). Standard prescriptions max 30 days; MOH-listed chronic diseases max 3 months.",
        },
        {
          title: "6. Standard Exclusions under DBV Decision 909",
          content:
            "Excludes congenital/genetic conditions, cosmetic procedures (implants, crowns), supplements/cosmetics, sleep disorders/stress, and law/alcohol violations.",
          docUrl: "/documents/qd-909-quy-tac-bh-cham-soc-suc-khoe.pdf",
          docLabel: "Download Decision 909 (PDF)",
        },
      ],
    },
    contact: {
      sectionTag: "Section VI",
      title: "Support & Contact Information",
      subtitle: "Bolttech Vietnam & Fullerton Health teams are ready to support 1C Vietnam Employees",
      cards: [
        {
          role: "Policy & Benefits Support (Bolttech)",
          name: "Ms. Quynh Mai",
          phone: "0904 990 910",
          email: "mai.pham@bolttech.io",
          address: "Account Manager — 1C Vietnam Insurance Program",
        },
        {
          role: "Northern Claims — Hanoi (Bolttech)",
          name: "Mr. Duong Hung Chien",
          phone: "0838 830 038",
          email: "chien.duong@bolttech.io",
          address: "Room 3, 11th Fl, Harec Building, 4A Lang Ha, Giang Vo, Hanoi",
        },
        {
          role: "Southern Claims — HCMC (Bolttech)",
          name: "Ms. Nguyen Thi Anh Thuyet",
          phone: "0967 740 239",
          email: "thuyet.nguyen@bolttech.io",
          address: "3rd Fl, An Khanh Building, 63 Pham Ngoc Thach, Xuan Hoa, HCMC",
        },
        {
          role: "Claims TPA (Fullerton Health Vietnam)",
          name: "FHVI Customer Service",
          phone: "(+84) 28 3925 6193",
          email: "tpa-inquiry@fullertonhealth.com",
          address: "1st Fl, L’Mak (Nam A Plaza), 127 Hong Ha, Ward 09, Phu Nhuan, HCMC",
        },
      ],
      aiBannerTitle: "Need a quick answer? Ask the AI Assistant now",
      aiQuestions: [
        "How do the 105M VND Maternity benefit and pro-rata waiting period work?",
        "How do I log in to the Fullerton Health Concierge App and submit a claim?",
        "What is the same-day VAT invoice rule under Decree 70/2025?",
        "Which clinics are in the Direct Billing network or DBV Blacklist?",
      ],
      suggestedQuestions: [
        "How do the 105M VND Maternity benefit and pro-rata waiting period work?",
        "How do I log in to the Fullerton Health Concierge App and submit a claim?",
        "What is the same-day VAT invoice rule under Decree 70/2025?",
        "Which clinics are in the Direct Billing network or DBV Blacklist?",
      ],
    },
    chatbot: {
      title: "AI Assistant",
      headerTitle: "AI Assistant",
      greeting:
        "Hello! I am the 1C Vietnam Insurance AI Assistant (Bolttech). Ask me about Employee benefits, the Fullerton App, direct billing hospitals, or VAT invoice rules!",
      welcomeMsg:
        "Hello! I am the 1C Vietnam Insurance AI Assistant (Bolttech). Ask me about Employee benefits, the Fullerton App, direct billing hospitals, or VAT invoice rules!",
      quickPromptsLabel: "Suggested questions:",
      thinking: "Searching 1C documents...",
      placeholder: "Ask a question about 1C Vietnam insurance...",
      inputPlaceholder: "Ask a question about 1C Vietnam insurance...",
      send: "Send",
      sendBtn: "Send",
      reset: "New conversation",
      clearChat: "Reset chat",
    },
  },
};
