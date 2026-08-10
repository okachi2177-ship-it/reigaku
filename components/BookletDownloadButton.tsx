"use client";

import { useState, useEffect } from "react";

const BOOKLET_DIR = "/downloads/20260810";

const booklets = [
  { fileName: "その「いい気分」は本当にいい気分？.pdf" },
  { fileName: "エゴと観察者.pdf" },
  { fileName: "不足か、充足か。.pdf" },
  { fileName: "頭の中のお喋りが止まらなくてしんどい、あなたへ。.pdf" },
];

// タイトルはPDFファイル名（拡張子を除いたもの）。
// ファイル名に全角記号（「」？。、）を含むため、URLは必ずエンコードする。
const toTitle = (fileName: string) => fileName.replace(/\.pdf$/, "");
const toHref = (fileName: string) =>
  `${BOOKLET_DIR}/${encodeURIComponent(fileName)}`;

type Props = {
  className?: string;
  label?: string;
};

export default function BookletDownloadButton({
  className = "",
  label = "無料小冊子をダウンロード",
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
        style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
      >
        {label}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1A40]/70 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booklet-dialog-title"
            className="bg-white w-full max-w-lg max-h-[85vh] overflow-y-auto p-8 sm:p-10 border border-[#B8960C]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <p
              className="text-[#B8960C] text-xs tracking-widest mb-3"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              FREE DOWNLOAD
            </p>
            <h2
              id="booklet-dialog-title"
              className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-3"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              無料小冊子をダウンロード
            </h2>
            <p
              className="text-[#2D2D2D]/60 text-sm leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              ご希望の小冊子を1冊お選びください。
            </p>

            <div className="space-y-3 mb-8">
              {booklets.map(({ fileName }) => {
                const isSelected = selected === fileName;

                return (
                  <label
                    key={fileName}
                    className={`flex items-start gap-4 border p-4 cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? "border-[#B8960C] bg-[#B8960C]/5"
                        : "border-[#B8960C]/20 hover:border-[#B8960C]/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="booklet"
                      value={fileName}
                      checked={isSelected}
                      onChange={() => setSelected(fileName)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-1 shrink-0 w-4 h-4 border transition-colors duration-200 ${
                        isSelected
                          ? "border-[#B8960C] bg-[#B8960C]"
                          : "border-[#B8960C]/40"
                      }`}
                    />
                    <span
                      className="text-[#2D2D2D] text-sm leading-relaxed"
                      style={{
                        fontFamily: "var(--font-noto-sans-jp), sans-serif",
                      }}
                    >
                      {toTitle(fileName)}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {selected ? (
                <a
                  href={toHref(selected)}
                  download={selected}
                  onClick={() => setIsOpen(false)}
                  className="flex-1 text-center bg-[#B8960C] hover:bg-[#C9A84C] text-white px-8 py-4 text-sm tracking-widest transition-colors duration-200"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  ダウンロードする
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="flex-1 text-center bg-[#2D2D2D]/20 text-white px-8 py-4 text-sm tracking-widest cursor-not-allowed"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  ダウンロードする
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="sm:flex-none border border-[#B8960C]/40 text-[#B8960C] hover:bg-[#B8960C] hover:text-white px-8 py-4 text-sm tracking-widest transition-colors duration-200"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
