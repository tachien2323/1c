"use client";

import React, { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { InsurancePlan } from "@/lib/types";
import {
  ShieldAlert,
  Hospital,
  Stethoscope,
  Sparkles,
  Download,
  ExternalLink,
} from "lucide-react";

interface BenefitsSectionProps {
  plans: InsurancePlan[];
}

type BenefitTab = "overview" | "inpatient" | "outpatient" | "extensions";

interface BenefitRowData {
  labelVi: string;
  labelEn: string;
  subVi?: string;
  subEn?: string;
  limitVi: string;
  limitEn: string;
  highlight?: boolean;
  docUrl?: string;
  docLabelVi?: string;
  docLabelEn?: string;
}

export function BenefitsSection({ plans }: BenefitsSectionProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<BenefitTab>("overview");

  const plan = plans[0];

  const overviewRows: BenefitRowData[] = [
    {
      labelVi: "A.I. Tử vong hoặc Tàn tật toàn bộ vĩnh viễn do Tai nạn",
      labelEn: "A.I. Accidental Death or Total Permanent Disability",
      subVi: "Phạm vi: Việt Nam · Thương tật bộ phận vĩnh viễn trả % theo Bảng quyền lợi trong QĐ 909",
      subEn: "Scope: Vietnam · Partial permanent disability paid % per Decision 909 schedule",
      limitVi: plan?.accidentDeathLimit || "200.000.000 ₫/năm",
      limitEn: "200,000,000 VND/year",
      highlight: true,
      docUrl: "/documents/qd-909-quy-tac-bh-cham-soc-suc-khoe.pdf",
      docLabelVi: "Xem QĐ 909",
      docLabelEn: "View QĐ 909",
    },
    {
      labelVi: "A.II. Chi phí y tế do Tai nạn (Nội trú & Ngoại trú)",
      labelEn: "A.II. Accidental Medical Expenses (Inpatient & Outpatient)",
      subVi: "Bao gồm thuốc men, vật tư y tế (đinh, nẹp, vis, chốt treo), xe cứu thương (loại trừ hàng không & SOS/IPA/Pacific Cross)",
      subEn: "Includes prescribed medicine, medical supplies (pins/plates/screws), ambulance (excl. air & SOS/IPA/Pacific Cross)",
      limitVi: plan?.accidentMedicalLimit || "105.000.000 ₫/năm",
      limitEn: "105,000,000 VND/year",
      highlight: true,
      docUrl: "/documents/fhvi-ban-tuong-trinh-tai-nan.docx",
      docLabelVi: "Tải Bản tường trình tai nạn",
      docLabelEn: "Accident Report Form",
    },
    {
      labelVi: "D.II. Trợ cấp ngày trong thời gian nghỉ điều trị thương tật do Tai nạn",
      labelEn: "D.II. Daily Allowance during Accident Medical Leave (Inpatient & Outpatient)",
      subVi: "Chi trả theo số ngày nghỉ điều trị thực tế theo chỉ định của bác sĩ (tối đa 60 ngày/năm)",
      subEn: "Paid per actual doctor-prescribed leave days (maximum 60 days/year)",
      limitVi: "500.000 ₫/ngày (Tối đa 30.000.000 ₫/năm)",
      limitEn: "500,000 VND/day (Max 30,000,000 VND/year)",
    },
    {
      labelVi: "B.I. Bảo hiểm Sinh mạng (Tử vong / TTVV do Ốm bệnh, Thai sản)",
      labelEn: "B.I. Life Insurance (Death / TPD due to Illness or Maternity)",
      subVi: "Phạm vi: Việt Nam · Không bao gồm nguyên nhân tai nạn",
      subEn: "Scope: Vietnam · Excludes accidental causes",
      limitVi: plan?.illnessDeathLimit || "200.000.000 ₫/năm",
      limitEn: "200,000,000 VND/year",
      highlight: true,
    },
  ];

  const inpatientRows: BenefitRowData[] = [
    {
      labelVi: "C. Tổng hạn mức Điều trị Nội trú do Ốm bệnh, Thai sản",
      labelEn: "C. Total Annual Inpatient Limit (Illness & Maternity)",
      subVi: "Phạm vi địa lý: Việt Nam",
      subEn: "Geographical scope: Vietnam",
      limitVi: plan?.inpatientTotalLimit || "210.000.000 ₫/năm",
      limitEn: "210,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "1. Nằm viện do ốm đau, thai sản (Phòng đơn tiêu chuẩn, ICU, Cấp cứu, Thuốc, Vật tư)",
      labelEn: "1. Hospitalization (Standard Single Room, ICU, ER, Medicine, Supplies)",
      subVi: "Phòng đơn tiêu chuẩn = phòng 1 giường giá thấp nhất tại BV/khoa điều trị (loại trừ phòng VIP, phòng bao); tối đa 60 ngày/năm",
      subEn: "Standard single room = lowest-priced 1-bed room (excludes VIP/suite); max 60 days/year",
      limitVi: "Tối đa 5.250.000 ₫/ngày · Tối đa 105.000.000 ₫/năm",
      limitEn: "Up to 5,250,000 VND/day · Max 105,000,000 VND/year",
    },
    {
      labelVi: "2. Phẫu thuật do ốm bệnh, thai sản (Nội trú, Trong ngày, Ngoại trú, Tiểu phẫu)",
      labelEn: "2. Surgery (Inpatient, Daycare, Outpatient Surgery, Minor Procedures)",
      subVi: "Bao gồm phí phẫu thuật, gây mê, phòng mổ, hồi sức, thủ thuật nội trú & trong ngày (100% theo danh mục BYT)",
      subEn: "Includes surgeon fee, anesthesia, OR, recovery, inpatient & daycare procedures per MOH list",
      limitVi: plan?.surgeryLimit || "105.000.000 ₫/năm",
      limitEn: "105,000,000 VND/year",
    },
    {
      labelVi: "3. Chi phí khám trước khi nhập viện (trong vòng 30 ngày)",
      labelEn: "3. Pre-hospitalization Examination (within 30 days prior)",
      subVi: "1 lần khám duy nhất trong vòng 30 ngày trước nhập viện (mở rộng 1 lần khám thai trước khi sinh)",
      subEn: "1 single visit within 30 days before admission (extends to 1 final prenatal visit before delivery)",
      limitVi: "5.250.000 ₫/năm",
      limitEn: "5,250,000 VND/year",
    },
    {
      labelVi: "4. Chi phí điều trị sau khi xuất viện (trong vòng 30 ngày)",
      labelEn: "4. Post-hospitalization Treatment (within 30 days after discharge)",
      limitVi: "5.250.000 ₫/năm",
      limitEn: "5,250,000 VND/year",
    },
    {
      labelVi: "5. Y tá chăm sóc tại nhà (sau khi xuất viện, tối đa 15 ngày/năm)",
      labelEn: "5. Home Nursing Care (post-discharge, max 15 days/year)",
      limitVi: "5.250.000 ₫/năm",
      limitEn: "5,250,000 VND/year",
    },
    {
      labelVi: "6. Trợ cấp nằm viện (tối đa 60 ngày/năm)",
      labelEn: "6. Hospitalization Allowance (max 60 days/year)",
      limitVi: "105.000 ₫/ngày",
      limitEn: "105,000 VND/day",
    },
    {
      labelVi: "D.III. Trợ cấp ngày trong thời gian nằm viện điều trị bệnh theo chỉ định BS",
      labelEn: "D.III. Daily Illness Hospitalization Allowance (Doctor-prescribed)",
      subVi: "Tối đa 60 ngày/năm",
      subEn: "Maximum 60 days/year",
      limitVi: "500.000 ₫/ngày (Tối đa 30.000.000 ₫/năm)",
      limitEn: "500,000 VND/day (Max 30,000,000 VND/year)",
    },
    {
      labelVi: "7. Phục hồi chức năng & 8. Xe cứu thương tại Việt Nam",
      labelEn: "7. Rehabilitation & 8. Local Ambulance in Vietnam",
      limitVi: "Theo giới hạn Nằm viện (tối đa 105.000.000 ₫)",
      limitEn: "Per Hospitalization limit (max 105,000,000 VND)",
    },
    {
      labelVi: "9. Trợ cấp mai táng",
      labelEn: "9. Funeral Allowance",
      limitVi: "2.000.000 ₫",
      limitEn: "2,000,000 VND",
    },
    {
      labelVi: "10. Quyền lợi Thai sản (Sinh thường, Sinh mổ, Biến chứng thai sản)",
      labelEn: "10. Maternity Benefits (Normal, C-Section, Complications)",
      subVi: "Tăng từ 50tr (2025) lên 105tr (2026) · Chờ tỷ lệ 270 ngày (sinh đẻ) / 60 ngày (biến chứng) cho phần tăng thêm 55tr",
      subEn: "Increased from 50M (2025) to 105M (2026) · Pro-rata waiting on the +55M increase",
      limitVi: "105.000.000 ₫/năm (Giới hạn ngày: 5.250.000 ₫/ngày)",
      limitEn: "105,000,000 VND/year (Daily limit: 5,250,000 VND/day)",
      highlight: true,
    },
    {
      labelVi: "Thai sản mở rộng: Bệnh cấp tính trẻ sơ sinh (7 ngày) & Trợ cấp sinh BV công",
      labelEn: "Maternity Extensions: Newborn Acute Illness (7 days) & Public Hospital Allowance",
      subVi: "Trẻ sơ sinh nằm viện cùng mẹ: 525k/năm · Sinh BV công khoa thường: 1tr/ca (có BHYT >=70%: 1,5tr/ca)",
      subEn: "Newborn care while mother hospitalized: 525k/yr · Public hospital: 1M/birth (1.5M with BHYT >=70%)",
      limitVi: "525.000 ₫ (trẻ) · 1.000.000 – 1.500.000 ₫/ca",
      limitEn: "525,000 VND (newborn) · 1,000,000 – 1,500,000 VND/birth",
    },
  ];

  const outpatientRows: BenefitRowData[] = [
    {
      labelVi: "D.I. Tổng hạn mức Điều trị Ngoại trú do Ốm bệnh (không áp dụng thai sản)",
      labelEn: "D.I. Total Annual Outpatient Limit (Illness only, excludes maternity)",
      subVi: "Phạm vi: Việt Nam · Nộp online qua App Fullerton nếu hồ sơ < 10.000.000 ₫",
      subEn: "Scope: Vietnam · Submit online via Fullerton App for claims < 10,000,000 VND",
      limitVi: plan?.outpatientTotalLimit || "15.000.000 ₫/năm",
      limitEn: "15,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "1. Khám bệnh, Thuốc kê đơn, Xét nghiệm, X-quang, Siêu âm, Thủ thuật ngoại trú",
      labelEn: "1. Doctor Visits, Prescription Drugs, Labs, Imaging, Outpatient Procedures",
      subVi: "Bao gồm Biến chứng thai sản ngoại trú & lần khám VLTL đầu tiên mỗi đợt · Không giới hạn số lần khám/năm",
      subEn: "Includes outpatient maternity complications & 1st physiotherapy consult · Unlimited visits/year",
      limitVi: "4.500.000 ₫/lần khám",
      limitEn: "4,500,000 VND/visit",
    },
    {
      labelVi: "2. Khám thai định kỳ (Khám bác sĩ, Siêu âm 2D/3D, Xét nghiệm máu/nước tiểu)",
      labelEn: "2. Routine Prenatal Check-ups (Doctor, 2D/3D Ultrasound, Blood/Urine Labs)",
      limitVi: "1.500.000 ₫/năm",
      limitEn: "1,500,000 VND/year",
    },
    {
      labelVi: "3. Vật lý trị liệu, Trị liệu học xạ, Liệu pháp ánh sáng (tối đa 60 ngày/năm)",
      labelEn: "3. Physiotherapy, Radiotherapy, Light Therapy (max 60 days/year)",
      subVi: "Loại trừ hệ thống phòng khám ACC, Prochipro, Maple Healthcare",
      subEn: "Excludes ACC, Prochipro, and Maple Healthcare clinics",
      limitVi: "1.500.000 ₫/năm",
      limitEn: "1,500,000 VND/year",
    },
    {
      labelVi: "4. Điều trị Răng (Nha khoa): Khám, X-quang, Trám, Chữa tủy, Nhổ răng bệnh lý/răng khôn",
      labelEn: "4. Dental Care: Exam, X-ray, Filling, Root Canal, Pathological/Wisdom Extraction",
      subVi: "Cạo vôi răng (lấy cao răng): tối đa 400.000 ₫/năm · Kiểm tra Blacklist 42 nha khoa DBV trước khi khám",
      subEn: "Dental scaling: max 400,000 VND/year · Check DBV's 42 excluded dental clinics before visiting",
      limitVi: "4.500.000 ₫/năm (Cạo vôi: 400.000 ₫/năm)",
      limitEn: "4,500,000 VND/year (Scaling: 400,000 VND/year)",
      highlight: true,
      docUrl: "/documents/danh-sach-loai-tru-bao-hiem-dbv.docx",
      docLabelVi: "Xem DS 42 Nha khoa loại trừ",
      docLabelEn: "View 42 Excluded Dental Clinics",
    },
  ];

  const extensionRows: BenefitRowData[] = [
    {
      labelVi: "Ngộ độc thức ăn, đồ uống, nghẹt thở do khói/khí gas & Tai nạn xe máy",
      labelEn: "Food/Drink Poisoning, Gas Suffocation & Motorbike Accidents",
      subVi: "Coi như sự kiện tai nạn (ngộ độc tích tụ tối đa 2,1 tỷ/hợp đồng)",
      subEn: "Covered as accident events (poisoning aggregate limit 2.1B VND/policy)",
      limitVi: "Theo quyền lợi Tai nạn",
      limitEn: "Covered under Accident",
    },
    {
      labelVi: "Bệnh nghề nghiệp (Chỉ áp dụng cho Nhân viên)",
      labelEn: "Occupational Diseases (Employees Only)",
      limitVi: "Theo Chi phí y tế do Tai nạn (105.000.000 ₫)",
      limitEn: "Per Accidental Medical limit (105,000,000 VND)",
    },
    {
      labelVi: "Điều trị Đông y, nắn xương/khớp, bất thường sinh hóa/chuyển hóa",
      labelEn: "Traditional Medicine (TCM), Chiropractic & Metabolic/Biochemical Abnormalities",
      subVi: "Áp dụng tại cơ sở Y học cổ truyền hợp pháp có bác sĩ có bằng cấp & hóa đơn hợp lệ",
      subEn: "At licensed TCM facilities with certified doctors and valid VAT invoices",
      limitVi: "Áp dụng theo phạm vi quyền lợi",
      limitEn: "Covered per policy limits",
    },
    {
      labelVi: "Nước muối sinh lý / xịt mũi (Natri clorid, Sterimar, Humer, Xisat, Neilmed...)",
      labelEn: "Saline & Nasal Sprays (Sodium Chloride, Sterimar, Humer, Xisat, Neilmed...)",
      limitVi: "Tối đa 300.000 ₫/năm",
      limitEn: "Up to 300,000 VND/year",
    },
    {
      labelVi: "Vitamin & khoáng chất điều trị bệnh (theo chỉ định bác sĩ)",
      labelEn: "Doctor-Prescribed Vitamins & Minerals for Treatment",
      subVi: "Chi phí vitamin/khoáng chất không lớn hơn chi phí thuốc điều trị",
      subEn: "Cost of vitamins/minerals must not exceed main treatment drug cost",
      limitVi: "Tối đa 500.000 ₫/năm",
      limitEn: "Up to 500,000 VND/year",
    },
    {
      labelVi: "Stent van tim, động mạch vành, catheter phẫu thuật tim, lưới thoát vị bẹn",
      labelEn: "Cardiac Stents, Catheters & Inguinal Hernia Mesh",
      limitVi: "Đồng chi trả 70/30 · Tối đa 50.000.000 ₫/năm",
      limitEn: "70/30 Co-insurance · Max 50,000,000 VND/year",
    },
    {
      labelVi: "Dụng cụ phẫu thuật trĩ Longo & Dao mổ Plasma / Hummer / Coblator / Shaver",
      labelEn: "Longo Hemorrhoid Stapler & Plasma / Hummer / Coblator / Shaver Blades",
      limitVi: "Trĩ Longo: Đồng BH 20% · Dao mổ đặc biệt: Đồng BH 50%",
      limitEn: "Longo: 20% co-pay · Special surgical blades: 50% co-pay",
    },
    {
      labelVi: "Gói sinh dịch vụ BV công (D3/D4/D5 Phụ sản HN, Phụ sản TW, BV 108) & Phí BS yêu cầu",
      labelEn: "Public Hospital Service Delivery Packages & Requested Doctor Fees",
      subVi: "Không cần bảng kê tại D3/D4/D5 PSHN, PSTW, BV 108; phí dịch vụ BS/mổ yêu cầu BV công tối đa 13 triệu/ca",
      subEn: "No itemized bill needed for PSHN D3/D4/D5, PSTW, 108; public hospital requested doctor fee max 13M/case",
      limitVi: "Tối đa 13.000.000 ₫/ca sinh",
      limitEn: "Up to 13,000,000 VND/delivery",
    },
    {
      labelVi: "Khám định kỳ phát hiện bệnh & Khám có chẩn đoán nhưng không có đơn thuốc",
      labelEn: "Checkups Revealing Illness & Diagnosed Visits Without Prescription",
      subVi: "Khám tổng quát phát hiện bệnh có kê thuốc -> trả XN/thuốc ngoại trú; Không kê đơn -> tối đa 500k/năm",
      subEn: "Checkup revealing illness w/ Rx -> labs & drugs covered; No Rx -> max 500k/yr",
      limitVi: "Theo Ngoại trú / Tối đa 500.000 ₫/năm (không đơn)",
      limitEn: "Per Outpatient / Max 500,000 VND/yr (no Rx)",
    },
    {
      labelVi: "U bì buồng trứng, Mụn nhọt/nám da điều trị y tế & Sinh thiết u/polyp",
      labelEn: "Ovarian Dermoid Cyst, Acne/Hyperpigmentation Treatment & Tumor Biopsy",
      limitVi: "U bì: 20tr/năm · Nám da: 500k/năm · Sinh thiết: 500k/năm",
      limitEn: "Cyst: 20M/yr · Hyperpigmentation: 500k/yr · Biopsy: 500k/yr",
    },
  ];

  const rowsByTab: Record<BenefitTab, BenefitRowData[]> = {
    overview: overviewRows,
    inpatient: inpatientRows,
    outpatient: outpatientRows,
    extensions: extensionRows,
  };

  const tabs: { id: BenefitTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: t.benefits.tabs.overview, icon: ShieldAlert },
    { id: "inpatient", label: t.benefits.tabs.inpatient, icon: Hospital },
    { id: "outpatient", label: t.benefits.tabs.outpatient, icon: Stethoscope },
    { id: "extensions", label: t.benefits.tabs.extensions, icon: Sparkles },
  ];

  return (
    <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {t.benefits.sectionTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
            {t.benefits.title}
          </h2>
          <p className="text-[#4A4766] mt-2 text-sm sm:text-base">{t.benefits.subtitle}</p>
        </div>

        <a
          href="/documents/so-tay-bao-hiem-1c-vn-2026.pdf"
          download
          className="inline-flex items-center gap-2 bg-[#180F50] hover:bg-[#261B6E] text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 text-[#34C8D2]" />
          <span>{t.benefits.downloadHandbookBtn}</span>
        </a>
      </div>

      {/* 4 Key Limit Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E6E8F0] p-5 shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#4A4766]">
            {lang === "vi" ? "Tai nạn & Sinh mạng" : "Accident & Life"}
          </div>
          <div className="text-2xl font-extrabold text-[#180F50] mt-1">200.000.000 ₫</div>
          <div className="text-xs text-[#1FA3AD] font-semibold mt-1">
            {lang === "vi" ? "Y tế tai nạn: 105.000.000 ₫/năm" : "Accident Medical: 105M VND/yr"}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6E8F0] p-5 shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#4A4766]">
            {lang === "vi" ? "Điều trị Nội trú" : "Inpatient Care"}
          </div>
          <div className="text-2xl font-extrabold text-[#180F50] mt-1">210.000.000 ₫</div>
          <div className="text-xs text-[#1FA3AD] font-semibold mt-1">
            {lang === "vi" ? "Phòng đơn: 5.250.000 ₫/ngày" : "Single Room: 5.25M VND/day"}
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-[#34C8D2] p-5 shadow-xs bg-gradient-to-br from-white to-[#EAF9FA]/50">
          <div className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {lang === "vi" ? "Thai sản (thuộc Nội trú)" : "Maternity (under Inpatient)"}
          </div>
          <div className="text-2xl font-extrabold text-[#180F50] mt-1">105.000.000 ₫</div>
          <div className="text-xs text-[#4A4766] font-semibold mt-1">
            {lang === "vi" ? "Tăng +55tr so với năm 2025" : "+55M VND increase vs. 2025"}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6E8F0] p-5 shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#4A4766]">
            {lang === "vi" ? "Ngoại trú & Nha khoa" : "Outpatient & Dental"}
          </div>
          <div className="text-2xl font-extrabold text-[#180F50] mt-1">15.000.000 ₫</div>
          <div className="text-xs text-[#1FA3AD] font-semibold mt-1">
            {lang === "vi" ? "4,5tr/lần · Nha khoa: 4,5tr/năm" : "4.5M/visit · Dental: 4.5M/yr"}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? "bg-[#180F50] text-[#34C8D2] shadow-md"
                  : "bg-white text-[#4A4766] border border-[#E6E8F0] hover:border-[#34C8D2] hover:text-[#180F50]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Benefit Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#180F50] text-white text-xs sm:text-sm">
                <th className="py-4 px-5 font-bold w-[58%]">{t.benefits.tableHeaders.benefit}</th>
                <th className="py-4 px-5 font-bold w-[42%]">{t.benefits.tableHeaders.limit}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E8F0] text-xs sm:text-sm">
              {rowsByTab[activeTab].map((row, idx) => (
                <tr
                  key={idx}
                  className={row.highlight ? "bg-[#EAF9FA]/60" : "hover:bg-[#F7F8FC] transition-colors"}
                >
                  <td className="py-4 px-5 align-top">
                    <div className="font-bold text-[#180F50] leading-snug">
                      {lang === "vi" ? row.labelVi : row.labelEn}
                    </div>
                    {(row.subVi || row.subEn) && (
                      <div className="text-xs text-[#4A4766] mt-1 leading-relaxed">
                        {lang === "vi" ? row.subVi : row.subEn}
                      </div>
                    )}
                    {row.docUrl && (
                      <div className="mt-2">
                        <a
                          href={row.docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1FA3AD] hover:text-[#180F50] underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{lang === "vi" ? row.docLabelVi : row.docLabelEn}</span>
                        </a>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-5 align-top font-extrabold text-[#180F50]">
                    {lang === "vi" ? row.limitVi : row.limitEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
