export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "아침 머그컵",
    category: "주방",
    price: 12000,
    image: "/products/mug.svg",
  },
  {
    id: 2,
    name: "침실 조명",
    category: "조명",
    price: 48000,
    image: "/products/lamp.svg",
  },
  {
    id: 3,
    name: "작은 화분",
    category: "식물",
    price: 19000,
    image: "/products/plant.svg",
  },
  {
    id: 4,
    name: "장바구니 가방",
    category: "패션",
    price: 25000,
    image: "/products/bag.svg",
  },
  {
    id: 5,
    name: "둥근 의자",
    category: "가구",
    price: 89000,
    image: "/products/chair.svg",
  },
  {
    id: 6,
    name: "벽시계",
    category: "가구",
    price: 32000,
    image: "/products/clock.svg",
  },
];
