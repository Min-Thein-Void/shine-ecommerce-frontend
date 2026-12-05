function ProductLoading() {
  return (
    <div className="min-w-0 w-full animate-pulse">
      {/* Mobile: Product Card Skeleton */}
      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 lg:hidden">
        {Array.from({ length: 4 }).map((_, index) => (
          <article
            key={index}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            {/* Product Information */}
            <div className="flex items-start gap-3 p-4">
              {/* Image */}
              <div className="size-20 shrink-0 rounded-lg bg-gray-200" />

              {/* Details */}
              <div className="min-w-0 flex-1 space-y-3 pt-1">
                <div className="h-4 w-3/4 rounded bg-gray-200" />
                <div className="h-3 w-1/2 rounded bg-gray-100" />
                <div className="h-5 w-2/3 rounded bg-gray-200" />
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-4 py-3">
              <div className="h-4 w-16 rounded bg-gray-200" />
              <div className="h-6 w-20 rounded-full bg-gray-200" />
            </div>

            {/* Actions */}
            <div className="flex gap-2 p-3">
              <div className="h-9 flex-1 rounded-lg bg-gray-200" />
              <div className="h-9 flex-1 rounded-lg bg-gray-200" />
            </div>
          </article>
        ))}
      </div>

      {/* Tablet and Desktop: Table Skeleton */}
      <div className="hidden w-full overflow-x-auto lg:block">
        <table className="w-full min-w-212.5">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {[
                "Image",
                "Product",
                "Category",
                "Price",
                "Stock",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className={`whitespace-nowrap px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 xl:px-6 ${
                    heading === "Actions" ? "text-center" : ""
                  }`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {Array.from({ length: 5 }).map((_, index) => (
              <tr key={index}>
                {/* Image */}
                <td className="px-4 py-4 xl:px-6">
                  <div className="size-14 rounded-xl bg-gray-200" />
                </td>

                {/* Product */}
                <td className="px-4 py-4 xl:px-6">
                  <div className="space-y-2">
                    <div className="h-4 w-32 rounded bg-gray-200" />
                    <div className="h-3 w-44 rounded bg-gray-100" />
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4 xl:px-6">
                  <div className="h-6 w-24 rounded-full bg-gray-200" />
                </td>

                {/* Price */}
                <td className="px-4 py-4 xl:px-6">
                  <div className="h-4 w-20 rounded bg-gray-200" />
                </td>

                {/* Stock */}
                <td className="px-4 py-4 xl:px-6">
                  <div className="h-6 w-20 rounded-full bg-gray-200" />
                </td>

                {/* Actions */}
                <td className="px-4 py-4 xl:px-6">
                  <div className="flex justify-center gap-2">
                    <div className="size-9 rounded-lg bg-gray-200" />
                    <div className="size-9 rounded-lg bg-gray-200" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductLoading;
