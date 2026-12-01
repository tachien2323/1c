"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  Download,
  ExternalLink,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageSquarePlus,
  Smartphone,
  Building2,
  Send,
  ClipboardCheck,
} from "lucide-react";

interface ClaimsNotesContactProps {
  onAskQuestion: (question: string) => void;
  onOpenChat: () => void;
}

export function ClaimsNotesContact({
  onAskQuestion,
  onOpenChat,
}: ClaimsNotesContactProps) {
  const { lang, t } = useLanguage();
  const channelIcons = [Smartphone, Building2, Send];

  return (
    <>
      {/* Section IV: Claims Guide & Direct Billing / Fullerton App */}
      <section id="claims" className="bg-white border-y border-[#E6E8F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
              {t.claims.sectionTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
              {t.claims.title}
            </h2>
            <p className="text-[#4A4766] mt-2 text-base">{t.claims.subtitle}</p>
          </div>

          {/* 3 Claim & Direct Billing Method Cards */}
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#180F50] mb-4">
              {t.claims.channelsTitle}
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {t.claims.channels.map((ch, idx) => {
                const Icon = channelIcons[idx] || FileText;
                return (
                  <div
                    key={ch.title}
                    className="bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 flex flex-col justify-between hover:border-[#34C8D2] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#180F50] text-[#34C8D2] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#EAF9FA] text-[#180F50] border border-[#34C8D2]/30 whitespace-nowrap">
                          {ch.badge}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-extrabold text-[#180F50] leading-snug">
                        {ch.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#4A4766] mt-2 leading-relaxed">
                        {ch.desc}
                      </p>

                      <ul className="mt-4 space-y-2 pt-3 border-t border-[#E6E8F0]">
                        {ch.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2 text-xs text-[#180F50] font-medium leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA3AD] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E6E8F0]">
                      <a
                        href={ch.docUrl}
                        download
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#180F50] hover:bg-[#261B6E] text-white font-bold text-xs transition-colors"
                      >
                        <Download className="w-4 h-4 text-[#34C8D2]" />
                        <span>{ch.docLabel}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mandatory Forms & Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Downloadable Forms */}
            <div className="lg:col-span-6 bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#180F50]">{t.claims.formsTitle}</h3>
                <p className="text-xs sm:text-sm text-[#4A4766] mt-1">{t.claims.formsSubtitle}</p>
              </div>
              <div className="space-y-3">
                {t.claims.forms.map((form) => (
                  <div
                    key={form.file}
                    className="bg-white rounded-xl border border-[#E6E8F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#34C8D2] transition-colors"
                  >
                    <div>
                      <div className="text-sm font-extrabold text-[#180F50]">{form.title}</div>
                      <div className="text-xs text-[#4A4766] mt-0.5 leading-relaxed">{form.desc}</div>
                    </div>
                    <a
                      href={form.file}
                      download
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EAF9FA] hover:bg-[#34C8D2] text-[#180F50] font-bold text-xs border border-[#34C8D2]/40 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{lang === "vi" ? "Tải về" : "Download"}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Claim Checklist */}
            <div className="lg:col-span-6 bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-[#1FA3AD]" />
                <h3 className="text-lg font-extrabold text-[#180F50]">{t.claims.checklistTitle}</h3>
              </div>
              <div className="space-y-4">
                {t.claims.checklistItems.map((group) => (
                  <div
                    key={group.group}
                    className="bg-white rounded-xl border border-[#E6E8F0] p-4 space-y-2.5"
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1FA3AD]">
                      {group.group}
                    </div>
                    <ul className="space-y-2">
                      {group.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#180F50] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#1FA3AD] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section V: Important Notes & Exclusions */}
      <section id="notes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
        <div className="max-w-4xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {t.notes.sectionTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
            {t.notes.title}
          </h2>
          <p className="text-[#4A4766] mt-2 text-base leading-relaxed">
            {lang === "vi" ? (
              <>
                Nắm vững các <span className="whitespace-nowrap">quy định</span> dưới đây giúp{" "}
                <span className="whitespace-nowrap">Cán bộ nhân viên</span>{" "}
                <span className="whitespace-nowrap">1C Việt Nam</span>
                <br />
                tránh bị <span className="whitespace-nowrap">từ chối</span> hoặc{" "}
                <span className="whitespace-nowrap">yêu cầu</span>{" "}
                <span className="whitespace-nowrap">bổ sung</span>{" "}
                <span className="whitespace-nowrap">chứng từ:</span>
              </>
            ) : (
              t.notes.subtitle
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.notes.items.map((note) => (
            <div
              key={note.title}
              className="bg-white rounded-2xl border border-[#E6E8F0] p-6 flex flex-col justify-between hover:border-[#34C8D2] transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-[#D92D20] mb-3">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <h3 className="text-sm sm:text-base font-extrabold text-[#180F50] leading-snug">
                    {note.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4766] leading-relaxed">{note.content}</p>
              </div>
              {"docUrl" in note && note.docUrl && (
                <div className="mt-4 pt-3 border-t border-[#E6E8F0]">
                  <a
                    href={note.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1FA3AD] hover:text-[#180F50] underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{note.docLabel}</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section VI: Contact & Quick AI CTA */}
      <section id="contact" className="bg-white border-t border-[#E6E8F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
              {t.contact.sectionTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
              {t.contact.title}
            </h2>
            <p className="text-[#4A4766] mt-2 text-base">{t.contact.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.contact.cards.map((c) => (
              <div
                key={c.name}
                className="bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-5 space-y-3 hover:border-[#34C8D2] transition-colors"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1FA3AD]">
                  {c.role}
                </div>
                <div className="text-base font-extrabold text-[#180F50]">{c.name}</div>
                <div className="space-y-1.5 text-xs text-[#4A4766]">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#1FA3AD] shrink-0" />
                    <a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="font-bold text-[#180F50] hover:underline">
                      {c.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#1FA3AD] shrink-0" />
                    <a href={`mailto:${c.email}`} className="text-[#180F50] hover:underline break-all">
                      {c.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1FA3AD] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{c.address}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick AI CTA Banner */}
          <div className="bg-gradient-to-br from-[#180F50] to-[#122B59] rounded-3xl p-6 sm:p-8 text-white shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 flex-1">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {t.contact.aiBannerTitle}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {t.contact.aiQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => onAskQuestion(q)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#34C8D2] text-white hover:text-[#180F50] border border-white/20 text-xs font-semibold transition-all cursor-pointer text-left"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5 shrink-0" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#34C8D2] hover:bg-[#2bb5bf] text-[#180F50] font-extrabold text-sm shadow-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageSquarePlus className="w-5 h-5" />
                <span>{t.chatbot.title}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#180F50] text-[#E4E1F5] py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © 2026–2027 Bolttech Việt Nam · Cổng thông tin Bảo hiểm Sức khỏe &amp; Tai nạn 1C Việt Nam
          </div>
          <div className="text-[#34C8D2] font-semibold">
            HĐ 26CN.SK.01.01V059001404 · DBV Thành Đô · Fullerton Health
          </div>
        </div>
      </footer>
    </>
  );
}
