import Link from "next/link";
import { CategoryCard } from "./CategoriesCard";

interface Category {
  id: number;
  title: string;
  image: string;
}

async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch("http://localhost:3333/categories/all", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const categories: Category[] = await response.json();
    
    const filteredCategories = categories.filter(
      (category) => !category.title.toLowerCase().includes("seasonal")
    );
    
    return filteredCategories.slice(0, 4);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function CategoriesBlock() {
  const categories = await getCategories();

  return (
    <section className="w-full min-h-[600px] py-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-4 mb-8">
          <h2 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900">
            Categories
          </h2>
          <div className="hidden sm:flex sm:items-center sm:flex-1 sm:gap-0">
            <div className="h-px bg-gray-300 flex-1" />
            <Link
              href="/categories"
              className="inline-flex items-center justify-center border border-gray-300 text-gray-900 font-medium text-[16px] rounded-lg hover:bg-gray-50 transition-colors shrink-0"
              style={{ width: "142px", height: "36px" }}
            >
              All categories
            </Link>
          </div>
          <Link
            href="/categories"
            className="sm:hidden inline-flex items-center justify-center border border-gray-300 text-gray-900 font-medium text-[16px] rounded-lg hover:bg-gray-50 transition-colors shrink-0"
            style={{ width: "142px", height: "36px" }}
          >
            All categories
          </Link>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                id={category.id}
                title={category.title}
                image={category.image}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">
            No categories available
          </p>
        )}
      </div>
    </section>
  );
}
