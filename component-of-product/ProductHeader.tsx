
import CategoriesList from "@/components/CategoriesList";
import SearchByPriceInput from "@/component-of-search&filter/SearchByPriceInput";
import SearchInput from "@/component-of-search&filter/SearchInput";
import { SlidersHorizontal, Sparkles } from "lucide-react";

function ProductHeader() {
  return (
    <section className="mb-8">
      {/* Heading */}
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1">
            <Sparkles size={14} className="text-orange-500" />
            <span className="text-xs font-semibold tracking-wide text-orange-600">
              OUR COLLECTION
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Discover Products
          </h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Explore our curated collection and find something you'll love.
          </p>
        </div>

        <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Quality products, everyday style
        </div>
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="mb-3 flex items-center gap-2 px-1">
          <SlidersHorizontal size={16} className="text-slate-500" />
          <span className="text-sm font-semibold text-slate-700">
            Find what you need
          </span>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <SearchInput />
          </div>

          <div className="grid grid-cols-2 gap-3 lg:flex lg:items-center">
            <SearchByPriceInput />
            <CategoriesList />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductHeader;
