import type { ProductItem } from "../types";
import { ProductCard } from "./ProductCard";
import { Section } from "./Section";

type Props = { products: ProductItem[] };

export function Main({ products }: Props) {


  return (
    <main id="home">
      <h1>Спорядження для прогулянок</h1>
      <div id="catalog">
        <Section title="Каталог" footer={<span>Ціни в гривнях</span>}>
          <div className="products">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </Section>
      </div>
    </main>
  );
}