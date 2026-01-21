import { LikeButton } from './LikeButton';

export type Product = {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
};

interface ProductCardProps {
  product?: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product?.imageUrl}
          alt={product?.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-start justify-between">
        <div>
          <h3 className="text-sm text-gray-700">{product?.name}</h3>
          <p className="mt-1 text-lg font-bold text-gray-900">
            {product?.price.toLocaleString()}원
          </p>
        </div>
        <LikeButton />
      </div>
    </div>
  );
}
