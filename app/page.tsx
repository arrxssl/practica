import { Hero } from "../components/Hero/Hero";
import { CategoriesBlock } from "../components/CategoriesBlock/CategoriesBlock";
import { SaleBlock } from "../components/DiscountedProductsBlock/SaleBlock";
import { SaleBlock as DiscountFormBlock } from "../components/SaleBlock/SaleBlock";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategoriesBlock />
      <DiscountFormBlock />
      <SaleBlock />
    </main>
  );
}
