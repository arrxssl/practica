import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  id: number;
  title: string;
  image: string;
}

export function CategoryCard({ id, title, image }: CategoryCardProps) {
  return (
    <Link
      href={`/products?categoryId=${id}`}
      className="group bg-white rounded-lg overflow-hidden"
    >
      <div className="relative w-full aspect-square">
        <Image
          src={`http://localhost:3333${image.startsWith('/') ? image : '/' + image}`}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-lg rounded-b-lg"
          unoptimized
        />
      </div>
      <div className="p-4">
        <p className="text-[20px] font-medium text-gray-900 text-center">
          {title}
        </p>
      </div>
    </Link>
  );
}
