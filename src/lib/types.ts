export type PlanCode = "1";
export type TargetAudience = "employee";
export type DocumentAudienceFilter =
  | "all"
  | "general"
  | "maternity"
  | "accident"
  | "outpatient_dental";
export type DocumentCategoryFilter =
  | "all"
  | "handbook"
  | "forms"
  | "network_blacklist"
  | "fullerton_app"
  | "rules_exclusions";

export interface InsurancePlan {
  code: PlanCode;
  nameVi: string;
  nameEn: string;
  tierVi: string;
  tierEn: string;
  annualFee: number;
  scopeHealthVi: string;
  scopeHealthEn: string;
  scopeAccidentVi: string;
  scopeAccidentEn: string;
  accidentDeathLimit: string;
  accidentMedicalLimit: string;
  accidentLeaveAllowanceEmployee: string;
  illnessDeathLimit: string;
  inpatientTotalLimit: string;
  hospitalizationSubLimit: string;
  roomBoardEmployeeLimit: string;
  surgeryLimit: string;
  prePostHospitalLimit: string;
  maternityLimitVi: string;
  maternityLimitEn: string;
  outpatientTotalLimit: string;
  outpatientPerVisitLimitVi: string;
  outpatientPerVisitLimitEn: string;
  dentalLimit: string;
  prenatalCheckupLimit: string;
  physiotherapyLimit: string;
  // Backward-compatible fields for admin/store
  accidentLimit: string;
  inpatientLimit: string;
  outpatientLimit: string;
}

export interface PortalDocumentItem {
  id: string;
  titleVi: string;
  titleEn: string;
  originalFileName: string;
  fileUrl: string;
  fileFormat: "PDF" | "DOCX";
  fileSize: string;
  audience: Exclude<DocumentAudienceFilter, "all">;
  audienceLabelVi: string;
  audienceLabelEn: string;
  category: Exclude<DocumentCategoryFilter, "all">;
  categoryLabelVi: string;
  categoryLabelEn: string;
  summaryVi: string;
  summaryEn: string;
  highlightsVi: string[];
  highlightsEn: string[];
  keywords: string[];
  isImportant?: boolean;
  isWarning?: boolean;
}

export interface KnowledgeDoc {
  id: string;
  fileName: string;
  fileType: string;
  uploadedAt: string;
  markdownContent: string;
  sizeBytes: number;
}

export interface DependentItem {
  id: string;
  fullName: string;
  relationship: string;
  gender: "Nam" | "Nữ" | "Male" | "Female";
  age: number;
  dobOrId?: string;
  plan: PlanCode;
  fee: number;
}

export interface FamilyRegistration {
  id: string;
  createdAt: string;
  policyNumber: string;
  employeeName: string;
  employeeCode: string;
  employeePhone: string;
  employeeEmail: string;
  dependents: DependentItem[];
  totalFee: number;
  sheetSynced: boolean;
  sheetSyncMessage?: string;
}

export interface PortalSettings {
  openRouterModel: string;
  openRouterApiKey?: string;
  googleSheetWebhookUrl: string;
  googleSheetId: string;
}

export interface PortalStoreData {
  plans: InsurancePlan[];
  mainKnowledgeMd: string;
  knowledgeDocs: KnowledgeDoc[];
  registrations: FamilyRegistration[];
  settings: PortalSettings;
}

export const ONE_C_SHEET_ID = "1-NACjbAIGj6Y_pWgY9rHWY5Bcm70xqYzl7UdRavTpcc";

export const DEFAULT_PLANS: InsurancePlan[] = [
  {
    code: "1",
    nameVi: "Chương trình 1C Việt Nam",
    nameEn: "1C Vietnam Plan",
    tierVi: "Cán bộ Nhân viên Công ty TNHH 1C Việt Nam",
    tierEn: "All Eligible Employees of 1C Vietnam Co., Ltd.",
    annualFee: 0,
    scopeHealthVi: "Việt Nam",
    scopeHealthEn: "Vietnam",
    scopeAccidentVi: "Việt Nam",
    scopeAccidentEn: "Vietnam",
    accidentDeathLimit: "200.000.000 ₫/năm",
    accidentMedicalLimit: "105.000.000 ₫/năm",
    accidentLeaveAllowanceEmployee: "500.000 ₫/ngày (Tối đa 60 ngày/năm · 30.000.000 ₫/năm)",
    illnessDeathLimit: "200.000.000 ₫/năm",
    inpatientTotalLimit: "210.000.000 ₫/năm",
    hospitalizationSubLimit: "105.000.000 ₫/năm",
    roomBoardEmployeeLimit: "5.250.000 ₫/ngày (Tối đa 60 ngày/năm)",
    surgeryLimit: "105.000.000 ₫/năm",
    prePostHospitalLimit: "5.250.000 ₫/năm (30 ngày trước/sau)",
    maternityLimitVi: "Tối đa 105.000.000 ₫/năm (Sinh thường & Sinh mổ)",
    maternityLimitEn: "Up to 105,000,000 VND/year (Normal & C-Section)",
    outpatientTotalLimit: "15.000.000 ₫/năm",
    outpatientPerVisitLimitVi: "4.500.000 ₫/lần khám (Không giới hạn số lần/năm)",
    outpatientPerVisitLimitEn: "4,500,000 VND/visit (Unlimited visits/year)",
    dentalLimit: "4.500.000 ₫/năm (Cạo vôi răng: 400.000 ₫/năm)",
    prenatalCheckupLimit: "1.500.000 ₫/năm",
    physiotherapyLimit: "1.500.000 ₫/năm (Tối đa 60 ngày/năm)",
    accidentLimit: "200.000.000 ₫ (YT: 105.000.000 ₫)",
    inpatientLimit: "210.000.000 ₫/năm",
    outpatientLimit: "15.000.000 ₫/năm",
  },
];

export const ONE_C_DOCUMENTS: PortalDocumentItem[] = [
  {
    id: "so-tay-bao-hiem-1c-2026",
    titleVi: "Sổ\u00A0tay Bảo\u00A0hiểm Sức\u00A0khỏe & Tai\u00A0nạn 2026–2027 — 1C Việt Nam",
    titleEn: "Health & Accident Insurance Handbook 2026–2027 — 1C Vietnam",
    originalFileName: "Sổ tay bảo hiểm - 1C VN 2026.pdf",
    fileUrl: "/documents/so-tay-bao-hiem-1c-vn-2026.pdf",
    fileFormat: "PDF",
    fileSize: "2.64 MB",
    audience: "general",
    audienceLabelVi: "CBNV Chung",
    audienceLabelEn: "All Employees",
    category: "handbook",
    categoryLabelVi: "Sổ tay & Quyền lợi",
    categoryLabelEn: "Handbook & Benefits",
    summaryVi:
      "Tài liệu cốt lõi dành cho toàn thể CBNV 1C Việt Nam (HĐ 26CN.SK.01.01V059001404): Bảng quyền lợi Tai nạn (200tr), Sinh mạng (200tr), Nội trú & Thai sản (210tr, phụ hạn Thai sản tăng lên 105tr), Ngoại trú (15tr), Nha khoa (4.5tr), 34 điều khoản mở rộng, thời gian chờ và hướng dẫn bồi thường DBV – Fullerton.",
    summaryEn:
      "Core handbook for all 1C Vietnam employees (Policy 26CN.SK.01.01V059001404): Accident (200M), Life (200M), Inpatient & Maternity (210M total, Maternity sub-limit up to 105M), Outpatient (15M), Dental (4.5M), 34 extensions, waiting periods, and DBV – Fullerton claim guide.",
    highlightsVi: [
      "Miễn thời gian chờ bệnh có sẵn, bệnh đặc biệt & ốm bệnh thông thường",
      "Thai sản tối đa 105.000.000 VNĐ/năm (tăng 55tr so với 2025, chờ tỷ lệ phần tăng thêm)",
      "Trợ cấp ngày nghỉ điều trị tai nạn & nằm viện: 500.000 VNĐ/ngày (tối đa 60 ngày)",
      "34 Điều khoản mở rộng (Hóa đơn điện tử, khám định kỳ phát hiện bệnh, stent, nội soi...)",
    ],
    highlightsEn: [
      "Waived waiting periods for pre-existing, special, and common illnesses",
      "Maternity up to 105,000,000 VND/year (pro-rata waiting on the +55M increase)",
      "Accident leave & inpatient daily allowance: 500,000 VND/day (max 60 days)",
      "34 policy extensions & detailed Nghị định 70/2025/NĐ-CP VAT invoice rules",
    ],
    keywords: [
      "sổ tay",
      "1c",
      "quyền lợi",
      "nội trú",
      "ngoại trú",
      "thai sản",
      "nha khoa",
      "bồi thường",
      "điều khoản mở rộng",
      "thời gian chờ",
      "handbook",
    ],
    isImportant: true,
  },
  {
    id: "huong-dan-app-fullerton",
    titleVi: "Hướng\u00A0dẫn Sử\u00A0dụng Ứng\u00A0dụng Fullerton Health Concierge (FHVI)",
    titleEn: "Fullerton Health Concierge Mobile App User Guide (FHVI)",
    originalFileName: "FHVI-HDSD-Ung-dung-di-dong-Fullerton-Health-Concierge.pdf",
    fileUrl: "/documents/fhvi-hdsd-ung-dung-di-dong-fullerton-health-concierge.pdf",
    fileFormat: "PDF",
    fileSize: "5.51 MB",
    audience: "outpatient_dental",
    audienceLabelVi: "Ngoại trú & Nha khoa",
    audienceLabelEn: "Outpatient & Dental",
    category: "fullerton_app",
    categoryLabelVi: "App Fullerton",
    categoryLabelEn: "Fullerton App",
    summaryVi:
      "Hướng dẫn từng bước cài đặt App Fullerton Health Concierge, đăng nhập bằng CCCD-1CVN (mật khẩu mặc định YYYYMMDD), xem thẻ bảo lãnh điện tử, tìm kiếm CSYT bảo lãnh gần nhất và nộp hồ sơ bồi thường Ngoại trú/Nha khoa dưới 10 triệu trực tuyến không cần gửi bản cứng.",
    summaryEn:
      "Step-by-step guide to install Fullerton Health Concierge, log in with CCCD-1CVN (default password YYYYMMDD), view your e-Card, search nearby direct-billing clinics, and submit online Outpatient/Dental claims under 10M VND without hard copies.",
    highlightsVi: [
      "Tên đăng nhập chuẩn: CCCD-1CVN (IN HOA, viết liền) · Mật khẩu mặc định: YYYYMMDD",
      "Hồ sơ Ngoại trú / Nha khoa dưới 10 triệu đồng: duyệt hoàn toàn qua ảnh chụp trên App",
      "Tra cứu thẻ điện tử, quyền lợi cá nhân và theo dõi tiến độ hồ sơ 24/7",
    ],
    highlightsEn: [
      "Login format: CCCD-1CVN (uppercase, no spaces) · Default password: YYYYMMDD",
      "Outpatient / Dental claims under 10M VND: settled via App photo/scan",
      "View e-Card, personal limits, and real-time claim status 24/7",
    ],
    keywords: [
      "fullerton",
      "app",
      "fhvi",
      "thẻ điện tử",
      "đăng nhập",
      "nộp hồ sơ online",
      "ngoại trú",
      "nha khoa",
      "concierge",
    ],
    isImportant: true,
  },
  {
    id: "mang-luoi-bao-lanh-fhvi",
    titleVi: "Danh\u00A0sách Mạng\u00A0lưới Cơ\u00A0sở Y\u00A0tế Bảo\u00A0lãnh Viện\u00A0phí Fullerton (Cập\u00A0nhật 26/06/2025)",
    titleEn: "Fullerton Health Direct Billing Hospital & Clinic Network (Updated 26/06/2025)",
    originalFileName: "FHVI-Directbilling-Netword-Update-26.06.2025.pdf",
    fileUrl: "/documents/fhvi-directbilling-network-update-26-06-2025.pdf",
    fileFormat: "PDF",
    fileSize: "593 KB",
    audience: "general",
    audienceLabelVi: "CBNV Chung",
    audienceLabelEn: "All Employees",
    category: "network_blacklist",
    categoryLabelVi: "Bảo lãnh & CSYT",
    categoryLabelEn: "Direct Billing Network",
    summaryVi:
      "Danh sách 53 trang toàn bộ bệnh viện công lập, bệnh viện quốc tế, phòng khám đa khoa và nha khoa chấp nhận bảo lãnh viện phí trực tiếp qua hệ thống Fullerton Health Việt Nam trên toàn quốc (có thông tin giờ làm việc, tạm ứng, dịch vụ Ngoại trú/Nội trú/Nha khoa).",
    summaryEn:
      "Complete 53-page directory of public/international hospitals, clinics, and dental centers supporting direct billing via Fullerton Health Vietnam nationwide, including operating hours, deposit notes, and covered services.",
    highlightsVi: [
      "Phân loại rõ dịch vụ áp dụng: Ngoại trú, Nội trú, Nha khoa tại từng CSYT",
      "Lưu ý các bệnh viện có phụ phí bảo lãnh hoặc yêu cầu đặt cọc tạm ứng",
      "Xuất trình thẻ điện tử trên App Fullerton + CCCD tại quầy bảo lãnh",
    ],
    highlightsEn: [
      "Clearly indicates Outpatient, Inpatient, and Dental direct billing availability",
      "Includes working hours, phone numbers, and deposit/surcharge notes",
      "Present Fullerton e-Card + National ID (CCCD) at hospital insurance desk",
    ],
    keywords: [
      "bảo lãnh viện phí",
      "bệnh viện",
      "phòng khám",
      "nha khoa",
      "direct billing",
      "fullerton",
      "csyt",
      "mạng lưới",
    ],
  },
  {
    id: "giay-de-nghi-boi-thuong-fhvi",
    titleVi: "Giấy Đề\u00A0nghị Yêu\u00A0cầu Bồi\u00A0thường (Claim Form FHVI)",
    titleEn: "Insurance Claim Request Form (FHVI Standard Form)",
    originalFileName: "Claim form - FHVI-Giay-de-nghi-yeu-cau-boi-thuong.docx",
    fileUrl: "/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx",
    fileFormat: "DOCX",
    fileSize: "390 KB",
    audience: "outpatient_dental",
    audienceLabelVi: "Ngoại trú & Nha khoa",
    audienceLabelEn: "Outpatient & Dental",
    category: "forms",
    categoryLabelVi: "Bồi thường & Biểu mẫu",
    categoryLabelEn: "Claims & Forms",
    summaryVi:
      "Biểu mẫu Word (.docx) chuẩn của Fullerton Health Việt Nam dùng để kê khai thông tin Người được bảo hiểm (1C Việt Nam), mô tả triệu chứng/chẩn đoán, liệt kê chứng từ hóa đơn và điền tài khoản ngân hàng nhận tiền bồi thường (không cần xin dấu Công ty).",
    summaryEn:
      "Official Word (.docx) Claim Form by Fullerton Health Vietnam to declare insured details, diagnosis/symptoms, attached medical invoices, and personal bank account for reimbursement (no company stamp required).",
    highlightsVi: [
      "Ghi rõ: Tên Công ty TNHH 1C Việt Nam & Số HĐ 26CN.SK.01.01V059001404",
      "Điền chính xác số tài khoản ngân hàng nhận tiền bồi thường của CBNV",
      "CBNV tự ký tên, không cần xin xác nhận đóng dấu của Công ty",
    ],
    highlightsEn: [
      "Specify Company: 1C Vietnam Co., Ltd. & Policy No. 26CN.SK.01.01V059001404",
      "Enter employee personal bank account details for direct payout",
      "Employee signature only — company seal is not required",
    ],
    keywords: [
      "giấy yêu cầu bồi thường",
      "giấy đề nghị bồi thường",
      "claim form",
      "biểu mẫu",
      "word",
      "docx",
      "hoàn tiền",
    ],
    isImportant: true,
  },
  {
    id: "ban-tuong-trinh-tai-nan-fhvi",
    titleVi: "Bản Tường\u00A0trình Tai\u00A0nạn (Mẫu chuẩn FHVI)",
    titleEn: "Accident Report Form (FHVI Standard Template)",
    originalFileName: "6.-FHVI-Ban-tuong-trinh-tai-nan.docx",
    fileUrl: "/documents/fhvi-ban-tuong-trinh-tai-nan.docx",
    fileFormat: "DOCX",
    fileSize: "84 KB",
    audience: "accident",
    audienceLabelVi: "Điều trị Tai nạn",
    audienceLabelEn: "Accident Claims",
    category: "forms",
    categoryLabelVi: "Bồi thường & Biểu mẫu",
    categoryLabelEn: "Claims & Forms",
    summaryVi:
      "Biểu mẫu Word (.docx) bắt buộc nộp kèm khi yêu cầu bồi thường Chi phí y tế do tai nạn (105tr/năm) hoặc Trợ cấp ngày nghỉ điều trị tai nạn (500.000đ/ngày). Ghi rõ thời gian, địa điểm, diễn biến trước/trong/sau tai nạn và thông tin người làm chứng.",
    summaryEn:
      "Mandatory Word (.docx) template for Accidental Medical (105M/yr) and Accident Daily Leave Allowance (500k/day) claims. Records accident time, location, sequence of events, and witness details.",
    highlightsVi: [
      "Yêu cầu bồi thường < 10 triệu (TNGT không có biên bản CA / TNSH): chỉ cần người làm chứng (Họ tên, CCCD, SĐT)",
      "Yêu cầu bồi thường > 10 triệu hoặc Tai nạn lao động: cần xác nhận của Công ty hoặc chính quyền",
      "Tai nạn không áp dụng bảo lãnh viện phí — thanh toán trước và gửi hồ sơ bồi thường sau",
    ],
    highlightsEn: [
      "Claims < 10M VND (domestic/traffic without police report): witness info (Name, ID, Phone) suffices",
      "Claims > 10M VND or work accidents: requires Company or local authority confirmation",
      "Direct billing does not apply to accidents — pay upfront and submit claim",
    ],
    keywords: [
      "bản tường trình tai nạn",
      "biên bản tai nạn",
      "tai nạn giao thông",
      "tai nạn sinh hoạt",
      "accident report",
      "trợ cấp tai nạn",
    ],
  },
  {
    id: "danh-sach-loai-tru-dbv",
    titleVi: "Danh\u00A0sách Cơ\u00A0sở Y\u00A0tế & Nha\u00A0khoa Loại\u00A0trừ Bảo\u00A0hiểm DBV (Blacklist)",
    titleEn: "DBV Excluded Clinics, Pharmacies & Dental Centers (Blacklist)",
    originalFileName: "DANH-SACH-LOAI-TRU-BAO-HIEM-DBV.docx",
    fileUrl: "/documents/danh-sach-loai-tru-bao-hiem-dbv.docx",
    fileFormat: "DOCX",
    fileSize: "37 KB",
    audience: "general",
    audienceLabelVi: "CBNV Chung",
    audienceLabelEn: "All Employees",
    category: "network_blacklist",
    categoryLabelVi: "Bảo lãnh & CSYT",
    categoryLabelEn: "Direct Billing & Blacklist",
    summaryVi:
      "Danh sách 42 Phòng khám Nha khoa, 6 Nhà thuốc và 9 Bệnh viện/Phòng khám bị Công ty Bảo hiểm DBV từ chối chi trả bồi thường (cùng lưu ý loại trừ hệ thống ACC, Prochipro, Maple Healthcare đối với Vật lý trị liệu). CBNV cần kiểm tra kỹ trước khi đi khám.",
    summaryEn:
      "List of 42 Dental Clinics, 6 Pharmacies, and 9 Hospitals/Clinics excluded from DBV reimbursement (plus ACC, Prochipro, Maple Healthcare for Physiotherapy). Always check before visiting.",
    highlightsVi: [
      "42 Phòng khám Nha khoa (tại Hà Nội, TP.HCM, Đà Nẵng, Vũng Tàu, Đồng Nai, Thanh Hóa)",
      "6 Nhà thuốc & 9 Bệnh viện/Phòng khám (BV Tràng An, Nam Thăng Long, Hàm Rồng, PK Thiên Hòa...)",
      "Vật lý trị liệu loại trừ thêm hệ thống ACC, Prochipro, Maple Healthcare",
    ],
    highlightsEn: [
      "42 Dental clinics (Hanoi, HCMC, Da Nang, Vung Tau, Dong Nai, Thanh Hoa)",
      "6 Pharmacies & 9 Hospitals/Clinics excluded by DBV",
      "Physiotherapy also excludes ACC, Prochipro, and Maple Healthcare",
    ],
    keywords: [
      "blacklist",
      "danh sách loại trừ",
      "dbv",
      "từ chối chi trả",
      "nha khoa loại trừ",
      "nhà thuốc loại trừ",
      "acc",
      "maple healthcare",
    ],
    isWarning: true,
  },
  {
    id: "diem-loai-tru-quy-tac-moi",
    titleVi: "Tài\u00A0liệu Điểm Loại\u00A0trừ theo Quy\u00A0tắc Mới DBV",
    titleEn: "Exclusions Summary under New DBV Policy Rules",
    originalFileName: "Diem-loai-tru-Quy-tac-moi.pdf",
    fileUrl: "/documents/diem-loai-tru-quy-tac-moi.pdf",
    fileFormat: "PDF",
    fileSize: "1.23 MB",
    audience: "maternity",
    audienceLabelVi: "Thai sản & Lưu ý Chung",
    audienceLabelEn: "Maternity & General",
    category: "rules_exclusions",
    categoryLabelVi: "Quy tắc & Loại trừ DBV",
    categoryLabelEn: "DBV Rules & Exclusions",
    summaryVi:
      "Tài liệu tóm tắt các điểm loại trừ quan trọng theo Quy tắc bảo hiểm mới của DBV (bệnh bẩm sinh, điều trị thẩm mỹ, thực phẩm chức năng, khám kiểm tra sức khỏe định kỳ không có bệnh lý, vi phạm pháp luật/nồng độ cồn, rối loạn giấc ngủ/stress...).",
    summaryEn:
      "Summary of key exclusions under DBV's new policy rules (congenital conditions, cosmetic treatments, supplements, routine checkups without diagnosis, alcohol/law violations, sleep disorders/stress, etc.).",
    highlightsVi: [
      "Phân biệt rõ các trường hợp loại trừ chung & điều khoản mở rộng riêng của 1C",
      "Lưu ý đặc biệt về khám tổng quát, sinh thiết, vitamin và thuốc bổ",
    ],
    highlightsEn: [
      "Clarifies standard exclusions vs. 1C's 34 special policy extensions",
      "Key notes on routine checkups, biopsies, vitamins, and supplements",
    ],
    keywords: [
      "điểm loại trừ",
      "quy tắc mới",
      "loại trừ bảo hiểm",
      "exclusions",
      "dbv",
    ],
  },
  {
    id: "qd-909-quy-tac-bh-cssk",
    titleVi: "Quy\u00A0tắc Bảo\u00A0hiểm Chăm\u00A0sóc Sức\u00A0khỏe (QĐ\u00A0909 — Toàn\u00A0văn DBV)",
    titleEn: "Health Care Insurance Policy Wording (Decision 909 — Full DBV Text)",
    originalFileName: "QD-909-Quy-tac-BH-Cham-soc-suc-khoe.pdf",
    fileUrl: "/documents/qd-909-quy-tac-bh-cham-soc-suc-khoe.pdf",
    fileFormat: "PDF",
    fileSize: "11.35 MB",
    audience: "general",
    audienceLabelVi: "CBNV Chung",
    audienceLabelEn: "All Employees",
    category: "rules_exclusions",
    categoryLabelVi: "Quy tắc & Loại trừ DBV",
    categoryLabelEn: "DBV Rules & Exclusions",
    summaryVi:
      "Toàn văn Quyết định 909 ban hành Quy tắc Bảo hiểm Chăm sóc Sức khỏe của DBV — căn cứ pháp lý cao nhất quy định định nghĩa y khoa, phạm vi bảo hiểm, bảng tỷ lệ thương tật vĩnh viễn và toàn bộ điều khoản loại trừ chuẩn.",
    summaryEn:
      "Full official text of DBV Decision 909 (Health Care Insurance Policy Wording) — the legal basis for medical definitions, coverage scope, permanent disability schedule, and standard exclusions.",
    highlightsVi: [
      "Căn cứ pháp lý gốc cho Hợp đồng 26CN.SK.01.01V059001404",
      "Tra cứu đầy đủ bảng tỷ lệ thương tật bộ phận vĩnh viễn và định nghĩa bệnh",
    ],
    highlightsEn: [
      "Legal policy wording underlying Contract 26CN.SK.01.01V059001404",
      "Includes complete permanent disability percentage schedule & medical definitions",
    ],
    keywords: [
      "quyết định 909",
      "qđ 909",
      "quy tắc bảo hiểm",
      "chăm sóc sức khỏe",
      "tỷ lệ thương tật",
      "policy wording",
    ],
  },
];

export const SHEET_HEADERS = [
  "Mã Hồ Sơ",
  "Thời Gian Ghi Nhận",
  "Hợp Đồng",
  "Họ Tên CBNV",
  "Mã NV / Phòng Ban",
  "Số Điện Thoại",
  "Email",
  "Đối Tượng",
  "Hạn Mức Sinh Mạng & Tai Nạn",
  "Hạn Mức Nội Trú",
  "Hạn Mức Ngoại Trú",
  "Trạng Thái / Ghi Chú",
];

export function registrationToSheetRows(reg: FamilyRegistration): (string | number)[][] {
  return [
    [
      reg.id,
      new Date(reg.createdAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      reg.policyNumber,
      reg.employeeName,
      reg.employeeCode || "",
      reg.employeePhone,
      reg.employeeEmail,
      "Cán bộ Nhân viên 1C",
      "200.000.000 ₫",
      "210.000.000 ₫",
      "15.000.000 ₫",
      "Đã ghi nhận",
    ],
  ];
}
