import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li
            key={product.id}
            className="overflow-hidden rounded-xl border border-border"
          >
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
            <div className="p-4">
              <p>{product.name}</p>
              <p className="font-bold">{product.price.toLocaleString()}원</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
