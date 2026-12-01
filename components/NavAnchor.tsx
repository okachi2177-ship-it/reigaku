import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & { href: string; isStatic?: boolean };

// public/ の静的 HTML へのリンクは next/link のクライアント遷移が効かないため通常の <a> にする
export default function NavAnchor({ href, isStatic, ...rest }: Props) {
  return isStatic ? <a href={href} {...rest} /> : <Link href={href} {...rest} />;
}
