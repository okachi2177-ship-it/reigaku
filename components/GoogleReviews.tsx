"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FadeInSection from "./FadeInSection";

/* ------------------------------------------------------------------------
 * Google ビジネスプロフィール「零学マネジメント」の口コミ（静的データ）
 *
 * Google は口コミの自動取得（スクレイピング）を禁止・ブロックしているため、
 * ここは手動更新する。新しい口コミが付いたら次の2箇所を直すこと。
 *   1. summary … 平均評価と総口コミ件数（Googleの表示と一致させる）
 *   2. reviews … 掲載するカード（Googleの本文をそのまま貼る）
 *
 *   口コミ一覧: https://maps.app.goo.gl/58sGvRL8jxWogu4V7
 *   最終更新  : 2026-08-10（★5.0 / 全5件。うち本文を取得できた3件を掲載）
 * ---------------------------------------------------------------------- */

const GOOGLE_PLACE_URL = "https://maps.app.goo.gl/58sGvRL8jxWogu4V7";

const summary = {
  /** Googleに表示されている平均評価 */
  rating: 5.0,
  /** Googleに表示されている総口コミ件数（掲載カード数とは別物） */
  total: 5,
};

interface Review {
  id: string;
  author: string;
  /** GoogleアカウントのアイコンURL。省略するとイニシャルのアバターになる */
  avatar?: string;
  rating: number;
  /** 投稿月 YYYY-MM。「1週間前」等の相対表記は放置すると嘘になるので絶対表記で持つ */
  month: string;
  /** Googleの「ローカルガイド」バッジ */
  localGuide?: boolean;
  text: string;
  /** Google側で本文が省略されている場合に true（「続きを読む」を出す） */
  truncated?: boolean;
}

const reviews: Review[] = [
  {
    id: "kaz73",
    author: "kaz 73",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjVNXeuNuTKVfxXX7D9qeZ7WTpuAGzsMU7isHTpf_s1stOTi7x2J=w96-h96-p-rp-mo-br100",
    rating: 5,
    month: "2026-08",
    text:
      "零学理論完全マスターコースを受講し、レイラウンジ、人生の経営会議を現在利用しています。\n" +
      "人間関係、仕事で悩みが多かったので受講してみました。\n" +
      "受講することにより、気楽でいる大切さや、深刻になればなるほど悪い方向に行く事を学びました。",
    truncated: true,
  },
  {
    id: "dekami",
    author: "でかみ",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocKfTqfRdOxfY51cKL6OcKsOxtwTOPc9yILtMCxm2UbdNhJutQ=w96-h96-p-rp-mo-ba12-br100",
    rating: 5,
    month: "2026-08",
    localGuide: true,
    text:
      "私は『零学理論完全マスターコース』で基礎からみっちり学ばせて頂きました。\n" +
      "零学を受ける前は、とにかく起こってもいないことで不安になったり、頭で考えたりすることがとても多く将来の不安に怯えているような状態でした。",
    truncated: true,
  },
  {
    id: "kawana",
    author: "川名淳",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjWnksjx0R70NtoaPPTk9Ivmtj_3Ayk9wzWJ7wUlzRhALRON6fN-dQ=w96-h96-p-rp-mo-br100",
    rating: 5,
    month: "2026-08",
    text: "零学理論完全マスターコース、レイラウンジを受けました！",
    truncated: true,
  },
];

/* ---------------------------- 表示ヘルパー ---------------------------- */

/** Googleの星の色。サイトのゴールドではなくGoogle側の色を使い「Googleの評価」だと一目で伝える */
const STAR_ON = "#FBBC04";
const STAR_OFF = "#DADCE0";

function formatMonth(month: string) {
  const [year, m] = month.split("-");
  return `${year}年${Number(m)}月`;
}

/** アバターのイニシャル背景色。名前から決まるので描画のたびに変わらない */
const AVATAR_COLORS = ["#4285F4", "#EA4335", "#34A853", "#F09300", "#7B1FA2", "#0097A7"];

function avatarColor(name: string) {
  let hash = 0;
  for (const char of name) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/* ------------------------------ パーツ ------------------------------ */

function StarRow({
  rating,
  size = 16,
  label,
}: {
  rating: number;
  size?: number;
  label?: string;
}) {
  const gap = 2;
  const fullWidth = size * 5 + gap * 4;
  const ratio = Math.max(0, Math.min(1, rating / 5));

  const row = (color: string) => (
    <span className="flex shrink-0" style={{ gap, width: fullWidth }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 2.2l2.95 5.98 6.6.96-4.77 4.65 1.13 6.57L12 17.26l-5.91 3.1 1.13-6.57L2.45 9.14l6.6-.96L12 2.2z" />
        </svg>
      ))}
    </span>
  );

  return (
    <span
      className="relative inline-flex"
      style={{ width: fullWidth, height: size }}
      role="img"
      aria-label={label ?? `5段階中 ${rating} の評価`}
    >
      {row(STAR_OFF)}
      {/* 4.6 のような端数でも正しい見た目になるよう、金色の星を割合で切り抜いて重ねる */}
      <span
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${ratio * 100}%` }}
        aria-hidden="true"
      >
        {row(STAR_ON)}
      </span>
    </span>
  );
}

/** Googleのブランドカラーで組んだワードマーク */
function GoogleWordmark({ className = "" }: { className?: string }) {
  const letters: [string, string][] = [
    ["G", "#4285F4"],
    ["o", "#EA4335"],
    ["o", "#FBBC04"],
    ["g", "#4285F4"],
    ["l", "#34A853"],
    ["e", "#EA4335"],
  ];
  return (
    <span
      className={className}
      style={{ fontFamily: "'Product Sans', 'Google Sans', Arial, sans-serif" }}
      aria-hidden="true"
    >
      {letters.map(([char, color], i) => (
        <span key={i} style={{ color }}>
          {char}
        </span>
      ))}
    </span>
  );
}

function GoogleGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function Avatar({ name, src }: { name: string; src?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative shrink-0">
      {/* イニシャルは常に下に敷いておく。Googleのアイコン配信が遅い・届かない場合、
          読み込みが止まったままだと onError も飛ばず空の丸が残ってしまうため */}
      <div
        className="w-11 h-11 rounded-full overflow-hidden relative flex items-center justify-center"
        style={{ backgroundColor: avatarColor(name) }}
      >
        <span
          className="text-white text-base font-bold leading-none"
          aria-hidden="true"
          style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
        >
          {[...name][0] ?? "?"}
        </span>
        {src && !failed && (
          /* Googleの配信サイズそのままで足りる44pxのアイコン。
             next/image を挟むとVercelの画像最適化を無駄に経由するため素の img を使う */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <span className="absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-white ring-1 ring-black/5 flex items-center justify-center">
        <GoogleGlyph size={11} />
      </span>
    </div>
  );
}

/* ---------------------------- セクション本体 ---------------------------- */

export default function GoogleReviews() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const syncEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // 端数スクロール量で矢印がちらつかないよう1pxの許容を持たせる
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // 初回はレイアウト確定前に測ってしまうことがあるので、次のフレームでも測り直す
    syncEdges();
    const frame = requestAnimationFrame(syncEdges);
    // カードが収まりきる幅なら矢印を出さない。収まり方は幅で変わるので追従する。
    // ResizeObserver が発火しない環境があるため resize も併用する
    const observer = new ResizeObserver(syncEdges);
    observer.observe(el);
    window.addEventListener("resize", syncEdges);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", syncEdges);
    };
  }, [syncEdges]);

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
  }, []);

  const canScroll = !(atStart && atEnd);

  return (
    <section
      className="py-24 px-4 sm:px-8 lg:px-16 bg-[#1A1A40]"
      aria-labelledby="google-reviews-heading"
    >
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <div className="text-center mb-12">
            <p
              className="text-[#B8960C] text-sm tracking-widest mb-4"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              GOOGLE REVIEWS
            </p>
            <h2
              id="google-reviews-heading"
              className="text-3xl sm:text-4xl font-bold text-white"
              style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
            >
              Googleの口コミ
            </h2>
          </div>
        </FadeInSection>

        {/* 評価サマリー */}
        <FadeInSection delay={100}>
          <div className="bg-white border border-[#B8960C]/20 px-6 py-8 mb-8 text-center">
            <p className="text-xl sm:text-2xl mb-4">
              <GoogleWordmark className="font-bold tracking-tight" />
              <span
                className="text-[#2D2D2D] ml-2"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                レビュー
              </span>
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span
                className="text-3xl sm:text-4xl font-bold text-[#2D2D2D] leading-none"
                style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
              >
                {summary.rating.toFixed(1)}
              </span>
              <StarRow
                rating={summary.rating}
                size={22}
                label={`5段階中 ${summary.rating.toFixed(1)} の評価（口コミ${summary.total}件）`}
              />
              <span
                className="text-[#2D2D2D]/50 text-sm"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                （{summary.total}件）
              </span>
            </div>

            <a
              href={GOOGLE_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-sm text-[#B8960C] hover:text-[#8A6F09] underline underline-offset-4 transition-colors duration-200"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              Googleですべての口コミを見る →
            </a>
          </div>
        </FadeInSection>

        {/* 口コミカード */}
        <FadeInSection delay={200}>
          <div className="relative">
            <div
              ref={scrollerRef}
              onScroll={syncEdges}
              role="region"
              aria-label="Googleの口コミ一覧（横スクロール）"
              tabIndex={0}
              className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8960C]"
            >
              {reviews.map((review) => (
                <article
                  key={review.id}
                  data-review-card
                  className="w-[280px] sm:w-[320px] shrink-0 snap-start bg-white border border-[#B8960C]/20 hover:border-[#B8960C]/50 transition-colors duration-300 p-6 flex flex-col"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={review.author} src={review.avatar} />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1">
                        <span
                          className="text-[#2D2D2D] font-bold text-sm truncate"
                          style={{ fontFamily: "var(--font-noto-serif-jp), serif" }}
                        >
                          {review.author}
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          className="shrink-0"
                          role="img"
                          aria-label="Googleに投稿された口コミ"
                        >
                          <title>Googleに投稿された口コミ</title>
                          <circle cx="12" cy="12" r="10" fill="#4285F4" />
                          <path
                            d="M7.5 12.3l3 3 6-6.3"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </p>
                      <p
                        className="text-[#2D2D2D]/50 text-xs mt-0.5"
                        style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                      >
                        {review.localGuide && "ローカルガイド・"}
                        {formatMonth(review.month)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRow rating={review.rating} size={15} />
                  </div>

                  <p
                    className="mt-3 text-[#2D2D2D]/75 text-sm leading-relaxed whitespace-pre-line line-clamp-4"
                    style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                  >
                    {review.text}
                  </p>

                  {review.truncated && (
                    <a
                      href={GOOGLE_PLACE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 self-start text-xs text-[#B8960C] hover:text-[#8A6F09] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                    >
                      続きを読む
                    </a>
                  )}
                </article>
              ))}
            </div>

            {/* カードが収まりきらないときだけ出す送り矢印 */}
            {canScroll && (
              <>
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  disabled={atStart}
                  aria-label="前の口コミを見る"
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-10 h-10 rounded-full bg-white text-[#2D2D2D] shadow-md flex items-center justify-center transition-opacity duration-200 disabled:opacity-0 disabled:pointer-events-none hover:bg-[#FAFAF5]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  disabled={atEnd}
                  aria-label="次の口コミを見る"
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-10 h-10 rounded-full bg-white text-[#2D2D2D] shadow-md flex items-center justify-center transition-opacity duration-200 disabled:opacity-0 disabled:pointer-events-none hover:bg-[#FAFAF5]"
                >
                  ›
                </button>
              </>
            )}
          </div>

          <p
            className="text-center text-white/35 text-xs mt-8 leading-relaxed"
            style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
          >
            Googleビジネスプロフィールに投稿された口コミを掲載しています。
          </p>
        </FadeInSection>
      </div>
    </section>
  );
}
