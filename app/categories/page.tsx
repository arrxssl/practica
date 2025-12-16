import { CategoryCard } from "../../components/CategoriesBlock/CategoriesCard";

interface Category {
  id: number;
  title: string;
  image: string;
}

async function getAllCategories(): Promise<Category[]> {
  try {
    const response = await fetch("http://localhost:3333/categories/all", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const categories: Category[] = await response.json();
    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900 mb-8">
          Categories
        </h1>

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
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
    </main>
  );
}
