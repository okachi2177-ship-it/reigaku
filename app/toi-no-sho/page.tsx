import type { Metadata } from "next";
import Image from "next/image";
import FadeInSection from "@/components/FadeInSection";
import ContactCTA from "@/components/ContactCTA";
import LineCTA from "@/components/LineCTA";

export const metadata: Metadata = {
  title: "問いの書 | 100の問いから本来の自分に還るワークショップ",
  description:
    "零学 問いの書は、お金・人間関係・身体・人生（番外編：家族・経営者）の6テーマから選べる実践型ワークショップ。100の問いを深掘りし、実質200の問いから自分自身を見つめます。1回4時間・1テーマ33,000円（税込）。",
};

const themes = [
  { label: "お金編", caption: "お金との向き合い方を見つめ直す" },
  { label: "人間関係編", caption: "人との距離感と関わり方を整理する" },
  { label: "身体編", caption: "自分の身体との付き合い方を問い直す" },
  { label: "人生編", caption: "これからの人生の軸を明確にする" },
];

const extraThemes = [
  { label: "家族編", caption: "最も近い存在との関係を見つめる" },
  { label: "経営者編", caption: "経営者としての在り方を問い直す" },
];

const flowSteps = [
  {
    number: "01",
    title: "100の問いに向き合う",
    description:
      "テーマごとに用意された100の問いに、一つひとつ答えていきます。",
  },
  {
    number: "02",
    title: "一つひとつを深掘りする",
    description:
      "答えた内容をさらに掘り下げ、その奥にある本当の考えに近づきます。",
  },
  {
    number: "03",
    title: "実質200の問いから自分を見つめる",
    description:
      "深掘りを含めて実質200の問いから、自分自身を立体的に捉えます。",
  },
];

const deepQuestions = [
  "なぜそう感じるのか",
  "本当はどうしたいのか",
  "これから何を変えていくのか",
];

export default function ToiNoShoPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#1A1A40] pt-32 pb-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <FadeInSection>
            <p
              className="text-[#B8960C] text-sm tracking-widest mb-4"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              TOI NO SHO
            </p>
            <h1
              className="text-4xl sm:text-5xl font-bold text-white"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              零学 問いの書
            </h1>
            <p
              className="text-[#C9A84C] text-base sm:text-lg mt-6 leading-loose"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              答えを探すのではない。
              <br />
              本来の自分に還るための100の問い。
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* 表紙 + 問いの書とは */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="max-w-sm mx-auto border border-[#B8960C]/20 bg-white">
                <Image
                  src="/images/toi-no-sho-cover.jpg"
                  alt="零学 問いの書Ⅰ「お金」100問 の表紙"
                  width={1179}
                  height={1139}
                  priority
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="w-full h-auto"
                />
              </div>
            </FadeInSection>

            <FadeInSection delay={100}>
              <div>
                <p
                  className="text-[#B8960C] text-sm tracking-widest mb-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  ABOUT
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#2D2D2D] mb-8"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  問いの書とは
                </h2>
                <p
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  自分自身と深く向き合い、本当の自分の考えや価値観に気づくための
                  <strong className="text-[#B8960C]">実践型ワークショップ</strong>
                  です。
                </p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 6つのテーマ */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-6xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                THEMES
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                6つのテーマ
              </h2>
              <p
                className="text-white/60 mt-4 text-sm"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                今の自分に必要なテーマを選んで受講できます
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {themes.map((theme, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <div className="bg-white/5 border border-[#B8960C]/20 hover:border-[#B8960C] p-8 h-full text-center transition-colors duration-300">
                  <div className="text-[#B8960C] text-2xl mb-4">◇</div>
                  <h3
                    className="text-white font-bold text-lg mb-3"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    {theme.label}
                  </h3>
                  <p
                    className="text-white/60 text-xs leading-relaxed"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {theme.caption}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={400}>
            <div className="text-center mb-8">
              <span
                className="inline-block bg-[#B8960C] text-white text-xs tracking-widest px-5 py-2"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                番外編
              </span>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {extraThemes.map((theme, index) => (
              <FadeInSection key={index} delay={500 + index * 100}>
                <div className="bg-white/5 border border-[#B8960C]/20 hover:border-[#B8960C] p-8 h-full text-center transition-colors duration-300">
                  <div className="text-[#B8960C] text-2xl mb-4">◇</div>
                  <h3
                    className="text-white font-bold text-lg mb-3"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    {theme.label}
                  </h3>
                  <p
                    className="text-white/60 text-xs leading-relaxed"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {theme.caption}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 100の問い → 実質200の問い */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                METHOD
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                100の問いから、実質200の問いへ
              </h2>
            </div>
          </FadeInSection>

          {flowSteps.map((step, index) => (
            <FadeInSection key={index} delay={index * 100}>
              <div className="flex gap-6 sm:gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border-2 border-[#B8960C] flex items-center justify-center shrink-0">
                    <span
                      className="text-[#B8960C] text-sm font-bold"
                      style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                    >
                      {step.number}
                    </span>
                  </div>
                  {index < flowSteps.length - 1 && (
                    <div className="w-px flex-1 bg-[#B8960C]/20 mt-2 min-h-[2rem]" />
                  )}
                </div>

                <div className="pb-8">
                  <h3
                    className="text-[#2D2D2D] font-bold text-lg mb-2"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-[#2D2D2D]/60 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* ただ答えを書くためのワークではありません */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                QUESTIONS
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                ただ答えを書くためのワークではありません
              </h2>
            </div>
          </FadeInSection>

          <div className="space-y-4 mb-12">
            {deepQuestions.map((question, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <div className="border-l-2 border-[#B8960C] pl-6 py-2">
                  <p
                    className="text-[#C9A84C] text-lg sm:text-xl"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    「{question}」
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={400}>
            <p
              className="text-white/70 text-sm sm:text-base leading-loose"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              問いを通して気づいたことを整理し、そこから具体的な改善策を見つけ、日々の行動につなげていきます。
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* 開催形式・参加費 */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                PRICE
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                開催形式・参加費
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="bg-white border border-[#B8960C]/20 p-8 sm:p-12">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                  <span
                    className="text-[#2D2D2D]/50 text-sm w-32 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    開催形式
                  </span>
                  <span
                    className="text-[#2D2D2D] font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    1回4時間のワークショップ形式
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                  <span
                    className="text-[#2D2D2D]/50 text-sm w-32 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    テーマ数
                  </span>
                  <span
                    className="text-[#2D2D2D] font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    全6テーマ（本編4・番外編2）
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                  <span
                    className="text-[#2D2D2D]/50 text-sm w-32 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    受講方法
                  </span>
                  <span
                    className="text-[#2D2D2D] font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    全テーマ受講 or 必要なテーマのみ
                  </span>
                </div>

                <div className="pt-6 border-t border-[#B8960C]/20">
                  <p
                    className="text-[#2D2D2D]/50 text-xs mb-2"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    参加費（税込）
                  </p>
                  <p
                    className="text-[#B8960C] text-4xl font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    ¥33,000
                    <span className="text-[#2D2D2D]/50 text-sm ml-2 font-normal">
                      / 1テーマ
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-8 bg-[#B8960C]/10 border border-[#B8960C]/30 p-6">
                <p
                  className="text-[#2D2D2D]/80 text-sm leading-loose"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  すべて受講することも、今の自分に必要なテーマだけ選んで受講することも可能です。
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 締め */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeInSection>
            <p
              className="text-white text-xl sm:text-2xl leading-loose"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              自分を深く理解し、より自分らしい人生を歩むための時間を、
              <br className="hidden sm:block" />
              一緒につくっていきませんか？
            </p>
          </FadeInSection>
        </div>
      </section>

      <LineCTA keyword="問いの書" />
      <ContactCTA />
    </>
  );
}
