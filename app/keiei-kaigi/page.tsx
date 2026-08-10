import type { Metadata } from "next";
import Image from "next/image";
import FadeInSection from "@/components/FadeInSection";
import ContactCTA from "@/components/ContactCTA";
import LineCTA from "@/components/LineCTA";

export const metadata: Metadata = {
  title: "人生の経営会議 | あなた専属の伴走者",
  description:
    "経営者・個人事業主・フリーランスのための目標達成と自己成長の仕組み。週1回60分のオンラインミーティングで、目標設定・行動の振り返り・未来の方向性を一緒に考えます。月額39,800円（税込）・限定8名。",
};

const worries = [
  "目標はあるけど続かない",
  "やるべきことが整理できない",
  "優先順位が分からない",
  "一人だと行動できない",
  "頑張っているのに結果が出ない",
];

const importantThings = [
  "未来の目標を考えること",
  "行動を振り返ること",
  "方向性を見直すこと",
  "自分自身と向き合うこと",
];

const pillars = ["人生の設計図", "毎週の振り返り", "人生ミーティング"];

const serviceItems = [
  {
    number: "01",
    title: "人生の設計図作成",
    description:
      "あなたの強みや価値観を整理し、目指す未来を明確にします。",
  },
  {
    number: "02",
    title: "目標設定サポート",
    description:
      "現実的でワクワクする目標を一緒に設定します。",
  },
  {
    number: "03",
    title: "毎週の振り返りシート提出",
    description: "できたこと・課題・次にやることを整理します。",
  },
  {
    number: "04",
    title: "人生ミーティング（週1回60分）",
    description: "進捗確認・課題整理・行動の軌道修正を行います。",
  },
  {
    number: "05",
    title: "振り返りと改善提案",
    description: "あなたの成長を加速させるアドバイスを行います。",
  },
];

const userChanges = [
  "自分の役割が明確になった",
  "行動に迷いがなくなった",
  "優先順位が整理された",
  "後回しが減った",
  "毎日やるべきことが明確になった",
];

const targetVoices = [
  "今のままではなく、もっと成長したい",
  "未来への方向性を明確にしたい",
  "一人ではなく、伴走してくれる存在がほしい",
];

const includedItems = [
  "人生の設計図作成",
  "目標設定サポート",
  "毎週の振り返り",
  "週1回60分の面談",
  "振り返りと改善提案",
];

export default function KeieiKaigiPage() {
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
              LIFE MANAGEMENT MEETING
            </p>
            <h1
              className="text-4xl sm:text-5xl font-bold text-white"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              人生の経営会議
            </h1>
            <p
              className="text-[#C9A84C] text-lg sm:text-xl mt-4"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              〜あなた専属の伴走者〜
            </p>
            <p
              className="text-white/70 text-sm sm:text-base mt-6 leading-loose"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              経営者・個人事業主・フリーランスのための
              <br />
              目標達成と自己成長の仕組み
            </p>
            <div className="mt-8">
              <span
                className="inline-block bg-[#B8960C] text-white text-xs sm:text-sm tracking-widest px-5 py-2"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                ご好評につき追加募集 ／ 3名様限定
              </span>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* LP Banner */}
      <section className="py-16 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <div className="border border-[#B8960C]/20 bg-white">
              <Image
                src="/images/keiei-kaigi-lp.jpg"
                alt="人生の経営会議 〜あなた専属の伴走者〜 サービス案内。月額39,800円（税込）、限定8名、週1回60分の人生ミーティング。"
                width={1179}
                height={1179}
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="w-full h-auto"
              />
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 実績事例 */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                CASE STUDY
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                実績事例
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="bg-white/5 border border-[#B8960C]/20 p-8 sm:p-12">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
                <div className="text-center">
                  <p
                    className="text-white/50 text-xs mb-2"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    3か月で粗利目標
                  </p>
                  <p
                    className="text-white text-3xl sm:text-4xl font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    300万円
                  </p>
                </div>
                <div className="text-[#B8960C] text-3xl rotate-90 sm:rotate-0">
                  →
                </div>
                <div className="text-center">
                  <p
                    className="text-white/50 text-xs mb-2"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    実績
                  </p>
                  <p
                    className="text-[#B8960C] text-4xl sm:text-5xl font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    600万円
                  </p>
                  <p
                    className="text-[#C9A84C] text-sm mt-2"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    目標の2倍を達成
                  </p>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* こんなお悩みはありませんか？ */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                WORRIES
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                こんなお悩みはありませんか？
              </h2>
            </div>
          </FadeInSection>

          <div className="bg-white border border-[#B8960C]/20 p-8 sm:p-12">
            <div className="space-y-5">
              {worries.map((worry, index) => (
                <FadeInSection key={index} delay={index * 100}>
                  <div className="flex items-start gap-4">
                    <span className="text-[#B8960C] text-lg shrink-0">✓</span>
                    <p
                      className="text-[#2D2D2D]/70 text-sm sm:text-base"
                      style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                    >
                      {worry}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>

            <FadeInSection delay={500}>
              <div className="mt-10 bg-[#B8960C]/10 border border-[#B8960C]/30 p-6">
                <p
                  className="text-[#2D2D2D]/80 text-sm sm:text-base leading-loose"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  成果が出ない原因の多くは、能力不足ではなく
                  <strong className="text-[#B8960C]">「仕組み」</strong>
                  がないだけです。
                </p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 人生の経営会議とは？ */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                ABOUT
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                人生の経営会議とは？
              </h2>
              <p
                className="text-white/60 mt-4 text-sm"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                会社で成果を出している仕組みを、人生に取り入れたサービスです。
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {pillars.map((pillar, index) => (
                <span
                  key={index}
                  className="border border-[#B8960C]/40 text-[#C9A84C] text-sm px-6 py-3"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  {pillar}
                </span>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection delay={200}>
            <div className="text-white/70 text-sm sm:text-base leading-loose space-y-5">
              <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                経営者や個人事業主には、会社員のように「今月どうだった？」「目標に近づいている？」「本当にその仕事が優先？」と確認してくれる上司はいません。
              </p>
              <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                だからこそ、目の前の仕事をこなし、日々の生活が回っていると、本当に大切な
                <strong className="text-[#C9A84C]">
                  「未来を良くするための時間」
                </strong>
                が、いつの間にか後回しになってしまいます。
              </p>
              <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                しかし、人生や事業を成長させるために必要なのは、緊急ではないけれど重要なことです。
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={300}>
            <div className="my-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {importantThings.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-[#B8960C]/20 p-6 flex items-start gap-3"
                >
                  <span className="text-[#B8960C] shrink-0">✦</span>
                  <p
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div className="text-white/70 text-sm sm:text-base leading-loose space-y-5">
              <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                この時間を持つ人ほど、
                <strong className="text-[#C9A84C]">1年後、3年後、5年後</strong>
                に大きな違いが生まれます。
              </p>
              <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                「人生の経営会議」は、経営者・個人事業主をはじめ、スポーツ選手、アーティスト、クリエイターなど、目標に向かって挑戦する方のためのオンライン伴走サポートです。
              </p>
              <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                週1回のオンラインミーティングを通して、目標設定、行動の振り返り、課題整理、未来に向けた方向性を一緒に考えていきます。
              </p>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 私の役割 */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                MY ROLE
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                私の役割
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="bg-white border border-[#B8960C]/20 p-8 sm:p-12">
              <p
                className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                私は答えを与えるコンサルタントではありません。
              </p>
              <div className="border-l-2 border-[#B8960C] pl-6 my-6 space-y-2">
                <p
                  className="text-[#B8960C] text-base sm:text-lg font-bold"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  私の役割は、あなたを引っ張ることではありません。
                </p>
                <p
                  className="text-[#B8960C] text-base sm:text-lg font-bold"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  あなたの中にある答えを引き出し、
                </p>
                <p
                  className="text-[#B8960C] text-base sm:text-lg font-bold"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  自分らしく前に進めるよう伴走することです。
                </p>
              </div>
              <div className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-5">
                <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                  答えを一方的に教えるためではありません。あなたの中にある答えや可能性を引き出し、自分自身で未来への道を選択できるよう、あなた専属の伴走者として一緒に歩みます。
                </p>
                <p style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}>
                  仕事、競技、創作活動、人生の目標など、それぞれの状況に合わせてサポートします。
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* サービス内容 */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                SERVICE
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                サービス内容
              </h2>
            </div>
          </FadeInSection>

          {serviceItems.map((item, index) => (
            <FadeInSection key={index} delay={index * 100}>
              <div className="flex gap-6 sm:gap-8">
                {/* Step indicator */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border-2 border-[#B8960C] flex items-center justify-center shrink-0">
                    <span
                      className="text-[#B8960C] text-sm font-bold"
                      style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                    >
                      {item.number}
                    </span>
                  </div>
                  {index < serviceItems.length - 1 && (
                    <div className="w-px flex-1 bg-[#B8960C]/20 mt-2 min-h-[2rem]" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <h3
                    className="text-white font-bold text-lg mb-2"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-white/60 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* ご利用者の変化 */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-6xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                VOICE
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                ご利用者の変化
              </h2>
              <p
                className="text-[#2D2D2D]/60 mt-4 text-sm"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                ご利用者の声
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {userChanges.map((change, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <div className="bg-white border border-[#B8960C]/20 p-6 h-full text-center">
                  <div className="text-[#B8960C] text-2xl mb-4">◎</div>
                  <p
                    className="text-[#2D2D2D]/70 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {change}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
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
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                サービス料金
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="bg-white/5 border border-[#B8960C]/20 p-8 sm:p-12">
              <div className="text-center pb-8 border-b border-[#B8960C]/20">
                <p
                  className="text-white/50 text-xs mb-2"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  月額
                </p>
                <p
                  className="text-[#B8960C] text-4xl sm:text-5xl font-bold"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  ¥39,800
                  <span className="text-white/50 text-sm ml-2 font-normal">
                    / 月（税込）
                  </span>
                </p>
                <span
                  className="inline-block mt-6 border border-[#B8960C]/40 text-[#C9A84C] text-xs tracking-widest px-5 py-2"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  限定8名
                </span>
              </div>

              <div className="pt-8">
                <p
                  className="text-white/50 text-xs mb-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  料金に含まれるもの
                </p>
                <div className="space-y-3">
                  {includedItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="text-[#B8960C] shrink-0">✦</span>
                      <p
                        className="text-white/80 text-sm"
                        style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                      >
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* こんな方へ */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                FOR YOU
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                こんな方へ
              </h2>
            </div>
          </FadeInSection>

          <div className="space-y-4">
            {targetVoices.map((voice, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <div className="bg-white border-l-2 border-[#B8960C] p-6">
                  <p
                    className="text-[#2D2D2D]/80 text-sm sm:text-base"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    「{voice}」
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={400}>
            <p
              className="text-center text-[#2D2D2D]/70 text-sm sm:text-base mt-10"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              そう感じた方へ。
            </p>
          </FadeInSection>
        </div>
      </section>

      <LineCTA keyword="人生の経営会議" note="現在、追加募集を行っています。" />
      <ContactCTA />
    </>
  );
}
