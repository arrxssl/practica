import { Suspense } from "react";
import { ProductCard } from "../../components/products/ProductCard";
import { Filters } from "../../components/products/Filters";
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

interface Category {
  id: number;
  title: string;
  image: string;
}

async function getProducts(categoryId?: string): Promise<{
  products: Product[];
  category: Category | null;
}> {
  try {
    let products: Product[] = [];
    let category: Category | null = null;

    if (categoryId) {
      const response = await fetch(
        `http://localhost:3333/categories/${categoryId}`,
        { cache: "no-store" }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.category && data.data) {
          category = data.category;
          products = data.data;
        }
      }
    } else {
      const response = await fetch("http://localhost:3333/products/all", {
        cache: "no-store",
      });

      if (response.ok) {
        products = await response.json();
      }
    }

    return { products, category };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { products: [], category: null };
  }
}

function filterAndSortProducts(
  products: Product[],
  priceFrom?: string,
  priceTo?: string,
  discountedOnly?: boolean,
  sortBy?: string
): Product[] {
  let filtered = [...products];

  if (priceFrom) {
    const from = parseFloat(priceFrom);
    if (!isNaN(from)) {
      filtered = filtered.filter((p) => {
        const price = p.discont_price && p.discont_price < p.price ? p.discont_price : p.price;
        return price >= from;
      });
    }
  }

  if (priceTo) {
    const to = parseFloat(priceTo);
    if (!isNaN(to)) {
      filtered = filtered.filter((p) => {
        const price = p.discont_price && p.discont_price < p.price ? p.discont_price : p.price;
        return price <= to;
      });
    }
  }

  if (discountedOnly) {
    filtered = filtered.filter(
      (p) => p.discont_price !== null && p.discont_price < p.price
    );
  }

  switch (sortBy) {
    case "price-high":
      filtered.sort((a, b) => {
        const priceA = a.discont_price && a.discont_price < a.price ? a.discont_price : a.price;
        const priceB = b.discont_price && b.discont_price < b.price ? b.discont_price : b.price;
        return priceB - priceA;
      });
      break;
    case "price-low":
      filtered.sort((a, b) => {
        const priceA = a.discont_price && a.discont_price < a.price ? a.discont_price : a.price;
        const priceB = b.discont_price && b.discont_price < b.price ? b.discont_price : b.price;
        return priceA - priceB;
      });
      break;
    case "discount":
      filtered.sort((a, b) => {
        const hasDiscountA = a.discont_price !== null && a.discont_price < a.price;
        const hasDiscountB = b.discont_price !== null && b.discont_price < b.price;
        if (hasDiscountA && !hasDiscountB) return -1;
        if (!hasDiscountA && hasDiscountB) return 1;
        return 0;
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

interface ProductsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  
  const categoryId = Array.isArray(params.categoryId) 
    ? params.categoryId[0] 
    : (params.categoryId as string | undefined);
  const priceFrom = Array.isArray(params.priceFrom)
    ? params.priceFrom[0]
    : (params.priceFrom as string | undefined);
  const priceTo = Array.isArray(params.priceTo)
    ? params.priceTo[0]
    : (params.priceTo as string | undefined);
  const discounted = Array.isArray(params.discounted)
    ? params.discounted[0]
    : (params.discounted as string | undefined);
  const sort = Array.isArray(params.sort)
    ? params.sort[0]
    : (params.sort as string | undefined);

  const { products: allProducts, category } = await getProducts(categoryId);

  const filteredProducts = filterAndSortProducts(
    allProducts,
    priceFrom,
    priceTo,
    discounted === "true",
    sort
  );

  const pageTitle = category ? category.title : "All products";

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900 mb-8">
          {pageTitle}
        </h1>

        <Suspense fallback={<Loader />}>
          <Filters />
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
