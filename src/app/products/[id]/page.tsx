import { products } from "@/data/products";

type ProductPageProps = { params: Promise<{ id: string }> };

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((product) => product.id === Number(id));
  if (!product) return <p className="p-6">없는 상품입니다.</p>;

  return (
    <main className="mx-auto max-w-md p-6">
      <img src={product.image} alt="" className="w-full rounded-xl" />
      <h1 className="mt-6 text-2xl font-bold">{product.name}</h1>
      <p className="mt-2">{product.price.toLocaleString()}원</p>
    </main>
  );
}
