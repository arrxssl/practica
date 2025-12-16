import Image from "next/image";
import Link from "next/link";

interface SaleCardProps {
  id: number;
  title: string;
  price: number;
  discont_price: number;
  image: string;
}

export function SaleCard({
  id,
  title,
  price,
  discont_price,
  image,
}: SaleCardProps) {
  const discountPercent = Math.round(((price - discont_price) / price) * 100);

  return (
    <Link
      href={`/products/${id}`}
      className="group bg-white rounded-lg overflow-hidden border border-gray-300 hover:shadow-md transition-shadow"
      style={{ maxWidth: "316px" }}
    >
      <div className="relative w-full aspect-square overflow-hidden border-b border-gray-300">
        <Image
          src={`http://localhost:3333${image.startsWith('/') ? image : '/' + image}`}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        <div className="absolute top-2 right-2 bg-green-600 text-white font-semibold text-[20px] px-2 py-1 rounded">
          -{discountPercent}%
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-gray-900 font-medium text-[20px] mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="flex items-end gap-2">
          <span className="text-gray-900 font-semibold text-[40px] leading-[1]">
            ${discont_price}
          </span>
          <span className="text-gray-500 font-medium text-[20px] line-through leading-[1] mb-1">
            ${price}
          </span>
        </div>
      </div>
    </Link>
  );
}
