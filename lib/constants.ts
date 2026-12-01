export const LINE_URL = "https://lin.ee/TZTOM2h";
export const X_URL = "https://x.com/reigaku_okachi?s=11";
export const INSTAGRAM_URL = "https://www.instagram.com/reigaku_management";

// isStatic: Next.js のページではなく public/ の静的 HTML（rewrite で配信）。
// クライアント遷移できないため next/link ではなく通常の <a> で描画する。
export const navLinks: { href: string; label: string; isStatic?: boolean }[] = [
  { href: "/", label: "TOP" },
  { href: "/service", label: "零学理論完全マスターコース" },
  { href: "/keiei-kaigi", label: "人生の経営会議" },
  { href: "/toi-no-sho", label: "問いの書" },
  { href: "/reikai", label: "REI Lounge", isStatic: true },
  { href: "/about", label: "プロフィール" },
  { href: "/contact", label: "お問い合わせ" },
];
