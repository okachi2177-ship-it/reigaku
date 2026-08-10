import FadeInSection from "./FadeInSection";
import { LINE_URL } from "@/lib/constants";

interface LineCTAProps {
  /** 公式LINEで送ってもらうキーワード（商品名） */
  keyword: string;
  /** 見出しの上に添える一文（募集状況など） */
  note?: string;
}

export default function LineCTA({ keyword, note }: LineCTAProps) {
  return (
    <section className="py-20 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
      <div className="max-w-3xl mx-auto text-center">
        <FadeInSection>
          <div className="border border-[#B8960C]/30 p-8 sm:p-12">
            <p
              className="text-[#B8960C] text-sm tracking-widest mb-4"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              ENTRY
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-6"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              お申し込み・ご相談
            </h2>
            {note && (
              <p
                className="text-[#C9A84C] text-sm mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                {note}
              </p>
            )}
            <p
              className="text-white/70 mb-8 leading-loose text-sm sm:text-base"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              ご興味のある方は、公式LINEで
              <br />
              <strong className="text-[#C9A84C] font-normal">
                「{keyword}」
              </strong>
              とメッセージを送ってください。
            </p>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#B8960C] hover:bg-[#C9A84C] text-white px-10 py-4 text-sm tracking-widest transition-colors duration-200"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.13.031-.196.031-.211 0-.41-.09-.543-.265l-2.774-3.769v3.438c0 .349-.282.629-.631.629-.345 0-.627-.28-.627-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .4.082.535.26l2.777 3.754V8.108c0-.345.282-.63.631-.63.346 0 .628.285.628.63v4.771zm-5.741 0c0 .349-.282.629-.631.629-.345 0-.627-.28-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
              </svg>
              公式LINEで問い合わせる
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
