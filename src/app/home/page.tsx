import MainTemplate from "@/components/templates/main-template";
import { products } from "@/data/products";
import ProductCard from "@/components/molecules/ProductCard";

export default function HomePage() {
  return (
      <MainTemplate>
        <h1 className="text-2xl font-bold">인기 상품</h1>
        <ul className="mt-6 grid grid-cols-3 gap-4">
          {products.map((product) => (
              <ProductCard key={product.id} {...product} />
          ))}
        </ul>
      </MainTemplate>
  );
}