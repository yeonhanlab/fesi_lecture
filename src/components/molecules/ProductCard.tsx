import {Product} from "@/data/products";
import Button from "@/components/atoms/Button";

const ProductCard = ({id, image, name, price}: Product) => {
    return (
        <li
            key={id}
            className="overflow-hidden rounded-xl border border-border"
        >
            <img
                src={image}
                alt={name}
                className="aspect-video w-full object-cover"
            />
            <div className="flex items-center justify-between p-4">
                <div>
                    <p>{name}</p>
                    <p className="font-bold">{price.toLocaleString()}원</p>
                </div>
                <Button
                    type="button"
                    className="border border-border hover:bg-muted"
                >
                    담기
                </Button>
            </div>
        </li>
    )
};

export default ProductCard;