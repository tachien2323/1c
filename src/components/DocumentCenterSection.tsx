"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  DocumentAudienceFilter,
  DocumentCategoryFilter,
  ONE_C_DOCUMENTS,
} from "@/lib/types";
import {
  Search,
  Download,
  ExternalLink,
  BookOpen,
  FileText,
  AlertTriangle,
  Smartphone,
  Building2,
  ShieldCheck,
  Users,
  Baby,
  Ambulance,
  Stethoscope,
  X,
  CheckCircle2,
} from "lucide-react";

export function DocumentCenterSection() {
  const { lang, t } = useLanguage();
  const [audienceFilter, setAudienceFilter] = useState<DocumentAudienceFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<DocumentCategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [includeGeneralWhenFiltered, setIncludeGeneralWhenFiltered] = useState(true);

  const quickSearchChips =
    lang === "vi"
      ? [
          { label: "Sổ tay 1C 2026", query: "sổ tay" },
          { label: "App Fullerton", query: "fullerton" },
          { label: "Giấy bồi thường (.docx)", query: "claim form" },
          { label: "Bản tường trình tai nạn", query: "tai nạn" },
          { label: "DS Bệnh viện bảo lãnh", query: "bảo lãnh" },
          { label: "Blacklist DBV", query: "blacklist" },
          { label: "Điểm loại trừ", query: "loại trừ" },
          { label: "Quy tắc QĐ 909", query: "909" },
        ]
      : [
          { label: "1C 2026 Handbook", query: "handbook" },
          { label: "Fullerton App", query: "fullerton" },
          { label: "Claim Form (.docx)", query: "claim form" },
          { label: "Accident Report", query: "accident" },
          { label: "Direct Billing List", query: "direct billing" },
          { label: "DBV Blacklist", query: "blacklist" },
          { label: "Exclusions", query: "exclusions" },
          { label: "Decision 909", query: "909" },
        ];

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return ONE_C_DOCUMENTS.filter((doc) => {
      // 1. Target / Situation filter
      if (audienceFilter !== "all") {
        if (includeGeneralWhenFiltered && audienceFilter !== "general") {
          if (doc.audience !== audienceFilter && doc.audience !== "general") return false;
        } else {
          if (doc.audience !== audienceFilter) return false;
        }
      }

      // 2. Content Category filter
      if (categoryFilter !== "all" && doc.category !== categoryFilter) {
        return false;
      }

      // 3. Keyword search (normalize NBSP \u00A0)
      if (q) {
        const haystack = [
          doc.titleVi,
          doc.titleEn,
          doc.originalFileName,
          doc.summaryVi,
          doc.summaryEn,
          doc.categoryLabelVi,
          doc.categoryLabelEn,
          doc.audienceLabelVi,
          doc.audienceLabelEn,
          ...doc.highlightsVi,
          ...doc.highlightsEn,
          ...doc.keywords,
        ]
          .join(" ")
          .replace(/\u00A0/g, " ")
          .toLowerCase();

        const tokens = q.split(/\s+/);
        const matchesAll = tokens.every((tok) => haystack.includes(tok));
        if (!matchesAll) return false;
      }

      return true;
    });
  }, [audienceFilter, categoryFilter, searchQuery, includeGeneralWhenFiltered]);

  const getCategoryIcon = (category: string, isWarning?: boolean) => {
    if (isWarning) return AlertTriangle;
    switch (category) {
      case "handbook":
        return BookOpen;
      case "forms":
        return FileText;
      case "network_blacklist":
        return Building2;
      case "fullerton_app":
        return Smartphone;
      case "rules_exclusions":
        return ShieldCheck;
      default:
        return FileText;
    }
  };

  const audienceButtons: {
    id: DocumentAudienceFilter;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "all", label: t.documents.audienceTabs.all, icon: Users },
    { id: "general", label: t.documents.audienceTabs.general, icon: BookOpen },
    { id: "maternity", label: t.documents.audienceTabs.maternity, icon: Baby },
    { id: "accident", label: t.documents.audienceTabs.accident, icon: Ambulance },
    { id: "outpatient_dental", label: t.documents.audienceTabs.outpatient_dental, icon: Stethoscope },
  ];

  const categoryButtons: { id: DocumentCategoryFilter; label: string }[] = [
    { id: "all", label: t.documents.categoryTabs.all },
    { id: "handbook", label: t.documents.categoryTabs.handbook },
    { id: "forms", label: t.documents.categoryTabs.forms },
    { id: "network_blacklist", label: t.documents.categoryTabs.network_blacklist },
    { id: "fullerton_app", label: t.documents.categoryTabs.fullerton_app },
    { id: "rules_exclusions", label: t.documents.categoryTabs.rules_exclusions },
  ];

  const handleReset = () => {
    setAudienceFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  };

  return (
    <section id="documents" className="bg-[#F7F8FC] py-16 sm:py-20 border-t border-[#E6E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="max-w-4xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {t.documents.sectionTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
            {t.documents.title}
          </h2>
          <p className="text-[#4A4766] mt-2 text-base">{t.documents.subtitle}</p>
        </div>

        {/* Search & Multi-Filter Control Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] p-5 sm:p-6 space-y-5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 text-[#4A4766] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.documents.searchPlaceholder}
              className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-[#F7F8FC] border border-[#E6E8F0] text-sm font-medium text-[#180F50] placeholder:text-[#4A4766]/70 focus:outline-none focus:border-[#34C8D2] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#4A4766] hover:bg-[#E6E8F0] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Search Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#4A4766] mr-1">
              {t.documents.quickTagsLabel}
            </span>
            {quickSearchChips.map((chip) => {
              const active = searchQuery.toLowerCase() === chip.query.toLowerCase();
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSearchQuery(active ? "" : chip.query)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#180F50] text-[#34C8D2]"
                      : "bg-[#EAF9FA] text-[#180F50] hover:bg-[#34C8D2]/30"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="border-t border-[#E6E8F0] pt-4 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Target / Situation Filter */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#180F50]">
                  {t.documents.audienceFilterLabel}
                </span>
                {audienceFilter !== "all" && audienceFilter !== "general" && (
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#4A4766] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeGeneralWhenFiltered}
                      onChange={(e) => setIncludeGeneralWhenFiltered(e.target.checked)}
                      className="rounded border-[#E6E8F0] text-[#180F50]"
                    />
                    <span>
                      {lang === "vi" ? "Kèm tài liệu CBNV Chung" : "Include General Docs"}
                    </span>
                  </label>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {audienceButtons.map((btn) => {
                  const Icon = btn.icon;
                  const active = audienceFilter === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setAudienceFilter(btn.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#180F50] text-[#34C8D2] shadow-xs"
                          : "bg-[#F7F8FC] text-[#4A4766] border border-[#E6E8F0] hover:border-[#34C8D2] hover:text-[#180F50]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{btn.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Category Filter */}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#180F50] mb-2.5">
                {t.documents.categoryFilterLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {categoryButtons.map((btn) => {
                  const active = categoryFilter === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setCategoryFilter(btn.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#34C8D2] text-[#180F50] shadow-xs"
                          : "bg-[#F7F8FC] text-[#4A4766] border border-[#E6E8F0] hover:border-[#34C8D2] hover:text-[#180F50]"
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Count Bar */}
          <div className="flex items-center justify-between text-xs text-[#4A4766] pt-2 border-t border-[#E6E8F0]">
            <span>
              {t.documents.countLabel}{" "}
              <strong className="text-[#180F50]">{filteredDocuments.length}</strong>{" "}
              {t.documents.ofTotalLabel}{" "}
              <strong className="text-[#180F50]">{ONE_C_DOCUMENTS.length}</strong>{" "}
              {t.documents.docsWord}
            </span>
            {(audienceFilter !== "all" || categoryFilter !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="text-[#1FA3AD] hover:text-[#180F50] font-bold underline cursor-pointer"
              >
                {t.documents.resetBtn}
              </button>
            )}
          </div>
        </div>

        {/* Document Grid */}
        {filteredDocuments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E6E8F0] p-12 text-center space-y-3">
            <p className="text-base font-bold text-[#180F50]">{t.documents.noResults}</p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#180F50] text-[#34C8D2] text-sm font-bold cursor-pointer"
            >
              {t.documents.resetBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDocuments.map((doc) => {
              const Icon = getCategoryIcon(doc.category, doc.isWarning);
              return (
                <article
                  key={doc.id}
                  className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-all hover:shadow-md ${
                    doc.isWarning
                      ? "border-[#D92D20]/40 hover:border-[#D92D20]"
                      : doc.isImportant
                      ? "border-[#34C8D2] hover:border-[#180F50]"
                      : "border-[#E6E8F0] hover:border-[#34C8D2]"
                  }`}
                >
                  <div>
                    {/* Top Meta Badges */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            doc.isWarning
                              ? "bg-[#FEF3F2] text-[#D92D20]"
                              : "bg-[#EAF9FA] text-[#180F50]"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#F7F8FC] text-[#180F50] border border-[#E6E8F0]">
                          {lang === "vi" ? doc.audienceLabelVi : doc.audienceLabelEn}
                        </span>
                      </div>

                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#EAF9FA] text-[#180F50] whitespace-nowrap">
                        {doc.fileFormat} · {doc.fileSize}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-extrabold text-[#180F50] leading-snug">
                      {lang === "vi" ? doc.titleVi : doc.titleEn}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-[#4A4766] mt-2 leading-relaxed">
                      {lang === "vi" ? doc.summaryVi : doc.summaryEn}
                    </p>

                    {/* Highlights */}
                    <ul className="mt-4 space-y-1.5 pt-3 border-t border-[#E6E8F0]">
                      {(lang === "vi" ? doc.highlightsVi : doc.highlightsEn).map((hl, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-[#180F50] font-medium leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA3AD] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-[#E6E8F0] flex flex-wrap items-center gap-2.5">
                    {doc.fileFormat === "PDF" && (
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#180F50] hover:bg-[#261B6E] text-white font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4 text-[#34C8D2]" />
                        <span>{t.documents.viewBtn}</span>
                      </a>
                    )}
                    <a
                      href={doc.fileUrl}
                      download
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EAF9FA] hover:bg-[#34C8D2] text-[#180F50] font-bold text-xs sm:text-sm border border-[#34C8D2]/40 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.documents.downloadBtn}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
