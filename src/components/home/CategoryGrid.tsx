import { learningCategories } from "@/config/homepage";
import { CategoryCard } from "./CategoryCard";

export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2
            id="categories-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Mulai dari fondasi hingga tahap lanjut
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-foreground-muted sm:text-base">
            Pilih jalur yang paling pas dengan kebutuhan belajarmu saat ini.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningCategories.map((category) => (
            <li key={category.href} className="flex">
              <CategoryCard {...category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
