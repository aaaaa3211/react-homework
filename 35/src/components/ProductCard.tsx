import type { ProductItem } from "../types";

type Props = { product: ProductItem; currency?: string };

export function ProductCard({ product, currency = "₴" }: Props) {
  const { title, description, price, isSale, isNew = false, stockCount } = product;

  return (
    <article className="product">
      <h3>{title}</h3>
      <p>{description}</p>
      <p><strong>{price.toLocaleString("uk-UA")} {currency}</strong></p>
      {isSale && <span className="badge sale">SALE</span>}
      {isNew && <span className="badge new">NEW</span>}
      <p>{stockCount > 0 ? `У наявності: ${stockCount} шт.` : "Немає в наявності"}</p>
    </article>
  );
}