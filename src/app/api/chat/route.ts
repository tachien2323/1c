import { NextResponse } from "next/server";
import { getCompiledKnowledgeMarkdown, readPortalStore } from "@/lib/store";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

function buildLocalIntelligentAnswer(
  question: string,
  lang: "vi" | "en",
  compiledMd: string
): string {
  const q = question.toLowerCase();

  if (
    q.includes("thai sản") ||
    q.includes("sinh") ||
    q.includes("maternity") ||
    q.includes("thời gian chờ") ||
    q.includes("waiting")
  ) {
    return lang === "vi"
      ? `**Quyền lợi Thai sản & Thời gian chờ (1C Việt Nam 2026–2027)**:\n\n- **Hạn mức Thai sản (thuộc Nội trú)**: Tối đa **105.000.000 VNĐ/năm** (tăng từ 50tr năm 2025 lên 105tr năm 2026), giới hạn tiền giường phòng đơn tiêu chuẩn **5.250.000 VNĐ/ngày**.\n- **Thời gian chờ áp dụng cho phần tăng thêm (+55 triệu so với 2025)**:\n  - **Sinh đẻ**: Tỷ lệ **270 ngày** (50tr cũ hưởng 100% nếu đã đủ chờ từ HĐ trước; phần tăng thêm tính theo số ngày hiệu lực / 270).\n  - **Biến chứng thai sản**: Tỷ lệ **60 ngày**.\n- **Khám thai định kỳ**: **1.500.000 VNĐ/năm** (Ngoại trú — không áp dụng thời gian chờ).\n- **Trợ cấp sinh tại Bệnh viện công**: **1.000.000 VNĐ/ca** (nếu dùng BHYT >= 70%: **1.500.000 VNĐ/ca**).\n- **Tải Sổ tay Bảo hiểm 1C 2026**: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\``
      : `**Maternity Benefits & Waiting Periods (1C Vietnam 2026–2027)**:\n\n- **Maternity Sub-limit (under Inpatient)**: Up to **105,000,000 VND/year** (increased from 50M in 2025), room limit **5,250,000 VND/day**.\n- **Pro-rata Waiting Period on the +55M VND increase**:\n  - **Childbirth**: Pro-rata **270 days**.\n  - **Maternity Complications**: Pro-rata **60 days**.\n- **Routine Prenatal Checkups**: **1,500,000 VND/year** (0-day waiting).\n- **Public Hospital Allowance**: **1,000,000 VND/birth** (**1,500,000 VND** with BHYT >= 70%).\n- **Download 1C Handbook**: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\``;
  }

  if (
    q.includes("fullerton") ||
    q.includes("app") ||
    q.includes("đăng nhập") ||
    q.includes("nộp hồ sơ") ||
    q.includes("bồi thường") ||
    q.includes("claim")
  ) {
    return lang === "vi"
      ? `**Hướng dẫn App Fullerton Health Concierge & Nộp Hồ sơ Bồi thường (1C Việt Nam)**:\n\n1. **Đăng nhập App Fullerton Health Concierge**:\n   - **Tên đăng nhập**: \`CCCD-1CVN\` (viết liền IN HOA, VD: \`012345678-1CVN\`).\n   - **Mật khẩu mặc định**: \`YYYYMMDD\` (Năm sinh Tháng sinh Ngày sinh).\n   - Tải HDSD App chi tiết: \`/documents/fhvi-hdsd-ung-dung-di-dong-fullerton-health-concierge.pdf\`\n2. **Nộp Online qua App / Email (Ngoại trú & Nha khoa < 10.000.000 VNĐ)**:\n   - Duyệt trên bản ảnh/scan, không cần gửi bản cứng (trừ khi CTBH cần xác minh).\n   - Email gửi kiểm tra trước: \`chien.duong@bolttech.io\` (HN) hoặc \`thuyet.nguyen@bolttech.io\` (HCM).\n3. **Nộp Bản cứng (Nội trú, Thai sản, Tai nạn, Ngoại trú >= 10 triệu)**:\n   - **Hà Nội**: Mr. Hùng Chiến (\`0838 830 038\`) — P3, Tầng 11, Harec, 4A Láng Hạ.\n   - **TP.HCM**: Ms. Thuyết (\`0967 740 239\`) — Tầng 3, An Khánh, 63 Phạm Ngọc Thạch.\n4. **Tải Biểu mẫu**:\n   - Giấy Đề nghị Bồi thường: \`/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx\`\n   - Bản Tường trình Tai nạn: \`/documents/fhvi-ban-tuong-trinh-tai-nan.docx\``
      : `**Fullerton Health Concierge App & Claim Submission (1C Vietnam)**:\n\n1. **App Login**:\n   - **Username**: \`CCCD-1CVN\` (UPPERCASE, no spaces, e.g. \`012345678-1CVN\`).\n   - **Default Password**: \`YYYYMMDD\`.\n   - App User Guide: \`/documents/fhvi-hdsd-ung-dung-di-dong-fullerton-health-concierge.pdf\`\n2. **Online Claims (Outpatient & Dental < 10,000,000 VND)**:\n   - Submit via App or Email without hard copies.\n3. **Hard-Copy Claims (Inpatient, Maternity, Accident, >= 10M VND)**:\n   - **Hanoi**: Mr. Hung Chien (\`0838 830 038\`) — Harec Building, 4A Lang Ha.\n   - **HCMC**: Ms. Thuyet (\`0967 740 239\`) — An Khanh Building, 63 Pham Ngoc Thach.\n4. **Download Forms**:\n   - Claim Form: \`/documents/fhvi-giay-de-nghi-yeu-cau-boi-thuong.docx\`\n   - Accident Report: \`/documents/fhvi-ban-tuong-trinh-tai-nan.docx\``;
  }

  if (
    q.includes("hóa đơn") ||
    q.includes("vat") ||
    q.includes("70/2025") ||
    q.includes("qr") ||
    q.includes("invoice")
  ) {
    return lang === "vi"
      ? `**Quy định Xuất Hóa đơn VAT (Nghị định 70/2025/NĐ-CP — hiệu lực 01/06/2025)**:\n\n- Hóa đơn khám bệnh / mua thuốc (**kể cả dưới 200.000 VNĐ**) **BẮT BUỘC phải xuất NGAY TRONG NGÀY** phát sinh điều trị Ngoại trú / ngày ra viện / ngày mua thuốc.\n- Thuốc có thể mua trong vòng **05 ngày** kể từ ngày kê đơn, nhưng hóa đơn phải xuất đúng ngày mua thuốc.\n- Nếu bệnh viện cấp **mã QR** tự xuất hóa đơn: phải quét và điền email xuất hóa đơn **ngay trong ngày** (nếu hệ thống lỗi, chụp ảnh màn hình lỗi kèm thiết bị khác hiển thị ngày giờ).\n- Thông tin người mua: Tên & địa chỉ người đi khám; để trống tên đơn vị & MST (hoặc xuất cho \`CÔNG TY CỔ PHẦN TẬP ĐOÀN BẢO HIỂM DBV\`, bỏ trống MST). Hóa đơn >= 20 triệu cần kèm đường link tra cứu.\n- Xem chi tiết trong Sổ tay 1C: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\``
      : `**Same-Day VAT Invoice Rule (Decree 70/2025/NĐ-CP)**:\n\n- VAT invoices (even under 200,000 VND) **MUST be issued on the exact same day** as outpatient visit / discharge / medicine purchase.\n- Medicine may be purchased within **05 days** of prescription, with the invoice dated on the purchase day.\n- Scan hospital QR codes to issue e-invoices **on the same day**.\n- Full details in 1C Handbook: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\``;
  }

  if (
    q.includes("bảo lãnh") ||
    q.includes("blacklist") ||
    q.includes("loại trừ") ||
    q.includes("bệnh viện") ||
    q.includes("nha khoa") ||
    q.includes("hospital")
  ) {
    return lang === "vi"
      ? `**Mạng lưới Bảo lãnh Viện phí & Danh sách Loại trừ DBV (Blacklist)**:\n\n- **Bảo lãnh viện phí**: Xuất trình **Thẻ điện tử trên App Fullerton Health Concierge** + **CCCD**. Lưu ý: Không áp dụng bảo lãnh cho Tai nạn, Cấp cứu, Trợ cấp, Khám trước/sau nằm viện.\n  - Tải Danh sách Mạng lưới Bảo lãnh Fullerton (53 trang): \`/documents/fhvi-directbilling-network-update-26-06-2025.pdf\`\n- **Danh sách Loại trừ DBV (Blacklist)**: DBV từ chối chi trả tại **42 Phòng khám Nha khoa, 6 Nhà thuốc & 9 Bệnh viện/Phòng khám** (BV Tràng An, Nam Thăng Long, Hàm Rồng, PK Thiên Hòa, Việt Hàn, Minh Tâm...) và loại trừ **ACC, Prochipro, Maple Healthcare** đối với Vật lý trị liệu.\n  - Tải Danh sách Loại trừ DBV: \`/documents/danh-sach-loai-tru-bao-hiem-dbv.docx\`\n  - Tải Điểm Loại trừ Quy tắc mới: \`/documents/diem-loai-tru-quy-tac-moi.pdf\`\n  - Tải Quy tắc QĐ 909 DBV: \`/documents/qd-909-quy-tac-bh-cham-soc-suc-khoe.pdf\``
      : `**Direct Billing Network & DBV Blacklist**:\n\n- **Direct Billing**: Present **Fullerton e-Card** + **CCCD**. Excludes Accidents, Emergencies, Allowances, and Pre/Post-hospitalization.\n  - Download Direct Billing Network: \`/documents/fhvi-directbilling-network-update-26-06-2025.pdf\`\n- **DBV Blacklist**: Excludes **42 Dental clinics, 6 Pharmacies & 9 Hospitals/Clinics**, plus **ACC, Prochipro, Maple Healthcare** for physiotherapy.\n  - Download DBV Blacklist: \`/documents/danh-sach-loai-tru-bao-hiem-dbv.docx\``;
  }

  const lines = compiledMd.split("\n");
  const matchedSnippets = lines
    .filter((line) => {
      const words = q.split(/\s+/).filter((w) => w.length > 3);
      return words.some((w) => line.toLowerCase().includes(w));
    })
    .slice(0, 8);

  if (matchedSnippets.length > 0) {
    return (
      (lang === "vi"
        ? `Thông tin trích xuất từ **Cơ sở tri thức Bảo hiểm 1C Việt Nam (2026–2027)**:\n\n`
        : `Information retrieved from the **1C Vietnam Insurance Knowledge Base (2026–2027)**:\n\n`) +
      matchedSnippets.map((s) => `- ${s.replace(/^#+\s*/, "")}`).join("\n") +
      `\n\n- Tải Sổ tay 1C VN 2026: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\``
    );
  }

  return lang === "vi"
    ? `Tôi là **Trợ lý AI Bolttech Việt Nam** phụ trách chương trình bảo hiểm **1C Việt Nam (03/11/2026 – 02/11/2027)** dành riêng cho **Cán bộ Nhân viên** (HĐ \`26CN.SK.01.01V059001404\`).\n\n**Tóm tắt Quyền lợi Chính**:\n- **Tai nạn & Sinh mạng**: **200.000.000 ₫** (Y tế tai nạn: **105.000.000 ₫** · Trợ cấp ngày tai nạn: **500.000 ₫/ngày**)\n- **Nội trú & Thai sản**: **210.000.000 ₫/năm** (Phòng đơn: **5.250.000 ₫/ngày** · Thai sản: **105.000.000 ₫/năm**)\n- **Ngoại trú & Nha khoa**: **15.000.000 ₫/năm** (**4.500.000 ₫/lần** · Nha khoa: **4.500.000 ₫/năm**)\n\n- **Tải Sổ tay 1C 2026**: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\`\n- **Hỗ trợ Hợp đồng**: Ms. Mai (\`0904 990 910\`) · **Bồi thường**: Mr. Hùng Chiến (\`0838 830 038\` - HN) · Ms. Thuyết (\`0967 740 239\` - HCM)`
    : `I am the **Bolttech Vietnam AI Assistant** for **1C Vietnam (03/11/2026 – 02/11/2027)** exclusively for **Employees** (Policy \`26CN.SK.01.01V059001404\`).\n\n**Key Benefit Summary**:\n- **Accident & Life**: **200,000,000 VND** (Accident Medical: **105,000,000 VND** · Daily Leave: **500,000 VND/day**)\n- **Inpatient & Maternity**: **210,000,000 VND/year** (Single Room: **5,250,000 VND/day** · Maternity: **105,000,000 VND/year**)\n- **Outpatient & Dental**: **15,000,000 VND/year** (**4,500,000 VND/visit** · Dental: **4,500,000 VND/year**)\n\n- **Download 1C Handbook**: \`/documents/so-tay-bao-hiem-1c-vn-2026.pdf\``;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages: ChatMessage[] = Array.isArray(body.messages) ? body.messages : [];
    const lang: "vi" | "en" = body.lang === "en" ? "en" : "vi";

    const store = readPortalStore();
    const compiledKnowledge = getCompiledKnowledgeMarkdown();

    const apiKey = (
      store.settings.openRouterApiKey ||
      process.env.OPENROUTER_API_KEY ||
      ""
    ).trim();

    const preferredModel = (
      store.settings.openRouterModel ||
      process.env.OPENROUTER_MODEL ||
      "deepseek/deepseek-v4.1-flash"
    ).trim();

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || "";

    if (!apiKey) {
      const localAnswer = buildLocalIntelligentAnswer(
        lastUserMessage,
        lang,
        compiledKnowledge
      );
      return NextResponse.json({
        reply: localAnswer,
        modelUsed: `${preferredModel} (Local Knowledge Base Mode)`,
        usingOpenRouter: false,
      });
    }

    const systemPrompt = `Bạn là Trợ lý AI Chuyên viên Tư vấn Bảo hiểm của Bolttech Việt Nam, phụ trách riêng Chương trình Bảo hiểm Sức khỏe & Tai nạn cho Cán bộ Nhân viên Công ty TNHH 1C Việt Nam (HĐ 26CN.SK.01.01V059001404, hiệu lực 03/11/2026 – 02/11/2027, Bảo hiểm DBV Thành Đô, TPA Fullerton Health Vietnam).
LƯU Ý: Chương trình này CHỈ DÀNH CHO NHÂN VIÊN 1C VIỆT NAM, KHÔNG có chương trình cho người thân.
Hãy trả lời chính xác, ngắn gọn, dễ hiểu bằng ${
      lang === "vi" ? "Tiếng Việt" : "English"
    } dựa TUYỆT ĐỐI vào Cơ sở tri thức sau đây. Khi nhắc đến tài liệu hoặc biểu mẫu, luôn đính kèm đường dẫn /documents/... tương ứng để người dùng bấm tải ngay:\n\n${compiledKnowledge}`;

    const openRouterRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://bolttech.vn",
        "X-Title": "1C Vietnam Insurance Portal - Bolttech Vietnam",
      },
      body: JSON.stringify({
        model: preferredModel,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.slice(-8),
        ],
        temperature: 0.2,
        max_tokens: 1400,
      }),
    });

    if (!openRouterRes.ok) {
      const localAnswer = buildLocalIntelligentAnswer(
        lastUserMessage,
        lang,
        compiledKnowledge
      );
      return NextResponse.json({
        reply: localAnswer,
        modelUsed: `${preferredModel} (Fallback Local KB)`,
        usingOpenRouter: false,
      });
    }

    const data = await openRouterRes.json();
    const replyText =
      data?.choices?.[0]?.message?.content ||
      buildLocalIntelligentAnswer(lastUserMessage, lang, compiledKnowledge);

    return NextResponse.json({
      reply: replyText,
      modelUsed: data?.model || preferredModel,
      usingOpenRouter: true,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Lỗi xử lý câu hỏi AI" },
      { status: 500 }
    );
  }
}
