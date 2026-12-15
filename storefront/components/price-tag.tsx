import { formatMoney } from "@/lib/format";
import type { Money } from "@/lib/types";

export function PriceTag({ money, prefix, size = "sm" }: { money: Money; prefix?: string; size?: "sm" | "lg" }) {
  const onSale = money.sale !== null && money.sale < money.regular;
  return (
    <span className={`swing-tag ${size === "lg" ? "text-lg" : "text-sm"}`}>
      {prefix ? <span className="text-ink-2 text-[0.8em] font-normal">{prefix}</span> : null}
      <span>{formatMoney(money.price, money.symbol)}</span>
      {onSale ? (
        <del className="text-muted font-normal text-[0.85em]">
          <span className="sr-only">was </span>
          {formatMoney(money.regular, money.symbol)}
        </del>
      ) : null}
    </span>
  );
}
