import Link from "next/link";
import { SaleCard } from "./SaleCard";

interface Product {
  id: number;
  title: string;
  price: number;
  discont_price: number;
  image: string;
  description: string;
}

async function getDiscountedProducts(): Promise<Product[]> {
  try {
    const response = await fetch("http://localhost:3333/products/all", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const products: Product[] = await response.json();

    const discountedProducts = products.filter(
      (product) => product.discont_price && product.discont_price < product.price
    );

    return discountedProducts.slice(0, 4);
  } catch (error) {
    console.error("Error fetching discounted products:", error);
    return [];
  }
}

export async function SaleBlock() {
  const products = await getDiscountedProducts();

  return (
    <section className="w-full min-h-[600px] py-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-4 mb-8">
          <h2 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900">
            Sale
          </h2>
          <div className="hidden sm:flex sm:items-center sm:flex-1 sm:gap-0">
            <div className="h-px bg-gray-300 flex-1" />
            <Link
              href="/sales"
              className="inline-flex items-center justify-center border border-gray-300 text-gray-900 font-medium text-[16px] rounded-lg hover:bg-gray-50 transition-colors shrink-0"
              style={{ width: "142px", height: "36px" }}
            >
              All sales
            </Link>
          </div>
          <Link
            href="/sales"
            className="sm:hidden inline-flex items-center justify-center border border-gray-300 text-gray-900 font-medium text-[16px] rounded-lg hover:bg-gray-50 transition-colors shrink-0"
            style={{ width: "142px", height: "36px" }}
          >
            All sales
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <SaleCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                discont_price={product.discont_price}
                image={product.image}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">
            No discounted products available
          </p>
        )}
      </div>
    </section>
  );
}
