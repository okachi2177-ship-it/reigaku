import type { Metadata } from "next";
import Image from "next/image";
import FadeInSection from "@/components/FadeInSection";
import ContactCTA from "@/components/ContactCTA";
import FreeTrialCTA from "@/components/FreeTrialCTA";

export const metadata: Metadata = {
  title: "プロフィール・思い | 零学コンサルタント",
  description:
    "零学創設者 岡地 俊明のプロフィール。30年以上にわたる探究の末に体系化した「零学」の誕生と、「零」に込めた想い、経営と子どもたちへの想いをご紹介します。",
};

export default function AboutPage() {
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
              ABOUT
            </p>
            <h1
              className="text-4xl sm:text-5xl font-bold text-white"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              プロフィール・思い
            </h1>
          </FadeInSection>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-6xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                CONSULTANT
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                コンサルタントプロフィール
              </h2>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Profile Photo */}
            <FadeInSection delay={100}>
              <div className="flex flex-col items-center">
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-[#B8960C]/30 mb-6">
                  <Image
                    src="/images/profile.jpg"
                    alt="零学創設者 岡地 俊明"
                    fill
                    sizes="(min-width: 640px) 256px, 192px"
                    className="object-cover"
                    priority
                  />
                </div>
                <h3
                  className="text-[#2D2D2D] text-2xl font-bold text-center mb-2"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  岡地 俊明
                </h3>
                <p
                  className="text-[#B8960C] text-sm tracking-widest text-center"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  零学創設者
                </p>
              </div>
            </FadeInSection>

            {/* Profile Content */}
            <FadeInSection delay={200} className="lg:col-span-2">
              <div>
                <h3
                  className="text-[#B8960C] text-sm tracking-widest mb-6"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  PROFILE
                </h3>
                <ul
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <li className="border-b border-[#B8960C]/20 py-4">
                    1982年、神奈川県横浜市生まれ
                  </li>
                  <li className="border-b border-[#B8960C]/20 py-4">
                    零学マネジメント 創設者
                  </li>
                  <li className="border-b border-[#B8960C]/20 py-4">
                    株式会社岡地建工社 代表取締役
                  </li>
                  <li className="border-b border-[#B8960C]/20 py-4">
                    アムジェント株式会社 創設者
                  </li>
                  <li className="py-4">
                    氏神神社では氏子総代として地域活動にも携わる
                  </li>
                </ul>
              </div>
            </FadeInSection>
          </div>

          {/* Story */}
          <div className="max-w-4xl mx-auto mt-24 space-y-16">
            <FadeInSection>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-6"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  すべては、一つの問いから始まった。
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>
                    幼い頃から、私は集団生活になじめず、周囲との違いに苦しんでいました。小学5年生の時には起立性調節障害を発症し、長期間学校へ通うことができなくなりました。
                  </p>
                  <p>毎日、布団の中で涙を流しながら考えていたことがあります。</p>
                  <p>
                    「なぜ自分は生まれてきたのか。」
                    <br />
                    「死んだらどうなるのか。」
                    <br />
                    「人は何のために生きているのか。」
                  </p>
                  <p>
                    幼い頃に抱いたこの問いは、大人になっても消えることはありませんでした。そして私は、その答えを求める人生を歩み始めます。
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-6"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  30年以上にわたる探究
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>
                    心理学、哲学、宗教、精神世界、脳科学など、あらゆる分野を学び、本を2,000冊以上読み、数多くのセミナーや講座、セッションを受け、知識だけではなく、自ら実践しながら人生の本質を探究してきました。
                  </p>
                  <p>
                    その結果、人生は少しずつ好転し、多くのことが見えるようになりました。しかし、それでも心のどこかには満たされない感覚が残っていました。
                  </p>
                  <p>
                    ある日、その理由に気づきます。私は「幸せになること」や「人生の答えを見つけること」を目的にしていたはずなのに、いつしか「学び続けること」そのものが目的になっていたのです。
                  </p>
                  <p>
                    そこで、一度すべての学びを手放しました。外側に答えを求めることをやめ、静かに自分自身と向き合う時間を重ねました。そしてある日、すべてが一本につながるような感覚が訪れました。
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-6"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  話すつもりはありませんでした。
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>その時、私は決めました。</p>
                  <p>
                    「もう、この話を誰かに伝えることはしない。」
                    <br />
                    「これからは、自分の好きなことを楽しみながら生きていこう。」
                  </p>
                  <p>
                    しかし、人生とは不思議なものです。ある日、一人の女性から「ぜひ、お話会を開いてください」とお願いされました。
                  </p>
                  <p>
                    一度だけのつもりで引き受けたお話会は、口コミで広がり、何度も開催されるようになります。参加者の方々が涙を流し、笑顔になり、「人生の見え方が変わりました」と喜んでくださる姿を見て、自分の経験が誰かの人生の役に立つことを知りました。
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-6"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  零学の誕生
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>
                    お話会を重ねる中で、一つの気づきがありました。感覚的に理解できる人には伝わる内容でも、論理的に考える人には伝わりにくいということです。
                  </p>
                  <p>
                    そこで私は、目に見えない世界や人生の本質を図で表し、誰もが理解できるように体系化することを始めました。その試行錯誤の中から生まれたものが、「零学」です。
                  </p>
                  <p>
                    零学は、人生の本質や人間の仕組みを、感覚だけではなく論理的にも理解できるよう体系化した学びです。
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-6"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  「零学」の「零」に込めた想い
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>「零」には、二つの意味があります。</p>
                  <p>
                    一つ目は、零地点（ゼロ地点）に立つこと。私たちは、過去の経験や価値観、感情や思い込みによって物事を判断しています。しかし、その偏りが、本来見えるはずのものを見えなくし、苦しみを生み出すことがあります。
                  </p>
                  <p>
                    零とは、それらを一度手放し、偏りのない視点に立つことです。それは単に「真ん中にいる」ということではありません。零とは、偏りのない視点から、その瞬間に最も調和した選択をするための起点です。東洋思想では、この在り方を「中庸」と呼びます。零学は、この零地点に立ち続けるためのバランス学でもあります。
                  </p>
                  <p>
                    もう一つの意味は、「恵みにひざまずく」ということです。ここでいう恵みとは、外から与えられるものではありません。人生で起こる出来事や出会いを通して、自分の内側に生まれる気づき（新たな知覚）のことです。
                  </p>
                  <p>
                    知識だけでは、人は変わりません。人生を変えるのは、自らの内側から生まれる気づきです。だから零学は、知識を増やすことを目的としません。自分の中にある答えに気づき、その気づきを人生の指針として生きることを大切にしています。
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                PHILOSOPHY
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                零学マネジメント理念
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="border border-[#B8960C]/30 p-10 sm:p-16 text-center mb-12">
              <div
                className="text-white/80 text-sm sm:text-base leading-loose space-y-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                <p>
                  零学は生き方を仕組化することです。生き方とは悩み、不安がない生き方です。マンツーマントレーニングで理論をインストール、実践することで揺るぎない判断軸を作っていきます。
                </p>
                <p>
                  零学は特定な考え方に偏らないバランス学になります。
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Message Section */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#FAFAF5]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                MESSAGE
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                想い
              </h2>
            </div>
          </FadeInSection>

          <div className="space-y-8">
            <FadeInSection delay={100}>
              <div className="bg-white border border-[#B8960C]/20 p-10 sm:p-16">
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-8"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  経営に対する想い
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>
                    私は、近江商人の「三方良し（売り手良し・買い手良し・世間良し）」の精神を大切にしています。現在は、その理念をさらに発展させた公益資本主義の考え方を経営の軸としています。
                  </p>
                  <p>
                    企業は利益を追求するだけの存在ではありません。社員、お客様、取引先、地域社会、そして未来の世代へ価値を還元してこそ、持続的な発展があると考えています。
                  </p>
                  <p>
                    この考え方は、零学にも通じています。一人の成長が家族を変え、組織を変え、地域を変え、やがて社会全体へと広がっていく。私は、その循環を何より大切にしています。
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={200}>
              <div className="bg-white border border-[#B8960C]/20 p-10 sm:p-16">
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#2D2D2D] mb-8"
                  style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                >
                  子どもたちへの想い
                </h3>
                <div
                  className="text-[#2D2D2D]/70 text-sm sm:text-base leading-loose space-y-4"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  <p>
                    子どもたちは、大人のように自由に環境を選ぶことができません。親や先生の言葉は、その子の世界そのものになってしまうことがあります。だからこそ、子どもは一人の人格を持つ、尊重されるべき存在です。
                  </p>
                  <p>
                    大人の価値観を押し付けるのではなく、自分自身で考え、感じ、本来の可能性を育んでほしいと願っています。零学は、本来の自分を知り、自分らしく生きるための学びです。その学びは、未来を担う子どもたちにこそ必要だと考えています。
                  </p>
                  <p>
                    そのため、零学では子どもから受講料をいただいておりません。子どもたちが自分自身を大切にし、自らの可能性を信じて歩める社会をつくること。それは未来への投資であり、大人の責任でもあると考えています。
                  </p>
                </div>

                <div className="mt-10 text-right">
                  <p
                    className="text-[#B8960C] font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    零学創設者
                  </p>
                  <p
                    className="text-[#2D2D2D] text-xl font-bold mt-1"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    岡地 俊明
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <p
                className="text-[#B8960C] text-sm tracking-widest mb-4"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                COMPANY
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                事業概要
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={100}>
            <div className="border border-[#B8960C]/30 p-10 sm:p-16">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 border-b border-[#B8960C]/20 pb-6">
                  <span
                    className="text-white/50 text-sm w-44 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    事業者名
                  </span>
                  <span
                    className="text-white font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    零学マネジメント
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 border-b border-[#B8960C]/20 pb-6">
                  <span
                    className="text-white/50 text-sm w-44 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    代表コンサルタント
                  </span>
                  <span
                    className="text-white font-bold"
                    style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                  >
                    岡地 俊明
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 border-b border-[#B8960C]/20 pb-6">
                  <span
                    className="text-white/50 text-sm w-44 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    事業内容
                  </span>
                  <div
                    className="text-white/80 text-sm leading-loose space-y-1"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    <p>零学マンツーマントレーニング</p>
                    <p>零会</p>
                    <p>事業アドバイス（業務改善、効率化・仕組化・組織作り・新規事業・環境整備）</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 border-b border-[#B8960C]/20 pb-6">
                  <span
                    className="text-white/50 text-sm w-44 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    コンサルタント
                  </span>
                  <span
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    男性コンサルタント 4 名・女性コンサルタント 4 名
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 border-b border-[#B8960C]/20 pb-6">
                  <span
                    className="text-white/50 text-sm w-44 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    所在地
                  </span>
                  <span
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    〒221-0005 神奈川県横浜市神奈川区松見町 1-7-3
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <span
                    className="text-white/50 text-sm w-44 shrink-0"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    連絡先
                  </span>
                  <span
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    reigaku.info@gmail.com
                  </span>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <FreeTrialCTA />
      <ContactCTA />
    </>
  );
}
