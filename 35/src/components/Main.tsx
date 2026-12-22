import type { ProductItem } from "../types";
import { ProductCard } from "./ProductCard";
import { Section } from "./Section";

type Props = { products: ProductItem[] };

export function Main({ products }: Props) {
  const saleCount = products.filter((product) => product.isSale).length;

  return (
    <main id="home">
      <h1>Спорядження для прогулянок</h1>
      <div id="catalog">
        <Section title="Каталог" footer={`Акційних товарів: ${saleCount}`}>
          {products.length > 0 ? (
            <div className="products">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : <p>Наразі товарів немає</p>}
        </Section>
      </div>
    </main>
  );
}