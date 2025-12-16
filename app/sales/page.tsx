import { Suspense } from "react";
import { ProductCard } from "../../components/products/ProductCard";
import { SalesFilters } from "../../components/products/SalesFilters";
import { Loader } from "../../components/Loader";

export const dynamic = 'force-dynamic';

interface Product {
  id: number;
  title: string;
  price: number;
  discont_price: number | null;
  image: string;
  description: string;
}

async function getDiscountedProducts(): Promise<Product[]> {
  try {
    const response = await fetch("http://localhost:3333/products/all", {
      cache: "no-store",
    });

    if (response.ok) {
      const products: Product[] = await response.json();
      return products.filter(
        (product) => product.discont_price !== null && product.discont_price < product.price
      );
    }
    return [];
  } catch (error) {
    console.error("Error fetching discounted products:", error);
    return [];
  }
}

function filterAndSortProducts(
  products: Product[],
  priceFrom?: string,
  priceTo?: string,
  sortBy?: string
): Product[] {
  let filtered = [...products];

  if (priceFrom) {
    const from = parseFloat(priceFrom);
    if (!isNaN(from)) {
      filtered = filtered.filter((p) => {
        const price = p.discont_price!;
        return price >= from;
      });
    }
  }

  if (priceTo) {
    const to = parseFloat(priceTo);
    if (!isNaN(to)) {
      filtered = filtered.filter((p) => {
        const price = p.discont_price!;
        return price <= to;
      });
    }
  }

  switch (sortBy) {
    case "price-high":
      filtered.sort((a, b) => {
        const priceA = a.discont_price!;
        const priceB = b.discont_price!;
        return priceB - priceA;
      });
      break;
    case "price-low":
      filtered.sort((a, b) => {
        const priceA = a.discont_price!;
        const priceB = b.discont_price!;
        return priceA - priceB;
      });
      break;
    case "discount":
      filtered.sort((a, b) => {
        const discountA = ((a.price - a.discont_price!) / a.price) * 100;
        const discountB = ((b.price - b.discont_price!) / b.price) * 100;
        return discountB - discountA;
      });
      break;
    case "newest":
      filtered.sort((a, b) => b.id - a.id);
      break;
    default:
      break;
  }

  return filtered;
}

interface SalesPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SalesPage({ searchParams }: SalesPageProps) {
  const params = await searchParams;
  
  const priceFrom = Array.isArray(params.priceFrom)
    ? params.priceFrom[0]
    : (params.priceFrom as string | undefined);
  const priceTo = Array.isArray(params.priceTo)
    ? params.priceTo[0]
    : (params.priceTo as string | undefined);
  const sort = Array.isArray(params.sort)
    ? params.sort[0]
    : (params.sort as string | undefined);

  const allDiscountedProducts = await getDiscountedProducts();

  const filteredProducts = filterAndSortProducts(
    allDiscountedProducts,
    priceFrom,
    priceTo,
    sort
  );

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900 mb-8">
          All sales
        </h1>

        <Suspense fallback={<Loader />}>
          <SalesFilters />
        </Suspense>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                discont_price={product.discont_price}
                image={product.image}
                showAddToCart={true}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">
            No products found
          </p>
        )}
      </div>
    </main>
  );
}

