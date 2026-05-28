"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
}

export default function Pagination({ totalItems, itemsPerPage }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Calculate total number of pages
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Fallback to page 1 if URL parameter is missing or invalid
  const currentPage = Math.max(1, parseInt(searchParams.get("page") || "1"));

  // Helper function to safely change page via router
  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  // Generate page numbers logic (with dots/ellipses)
  const getPageNumbers = () => {
    const pages = [];
    const subtractLimit = 2;
    const addLimit = 2;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > 4) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - subtractLimit);
      const end = Math.min(totalPages - 1, currentPage + addLimit);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 3) {
        pages.push("...");
      }

      pages.push(totalPages);
    }
    return pages;
  };

  if (totalPages <= 1) return null; // Don't render if there's only 1 page

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      {/* Previous Button */}
      <button
        onClick={() => createPageURL(currentPage - 1)}
        disabled={currentPage <= 1}
        className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-gray-700 bg-white rounded-xl border border-gray-200 shadow-sm transition hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white disabled:cursor-not-allowed"
      >
        <ChevronLeft size={16} />
        Prev
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {getPageNumbers().map((page, index) => {
          if (page === "...") {
            return (
              <span key={index} className="px-3 py-2 text-gray-400 font-medium">
                ...
              </span>
            );
          }

          const isActive = currentPage === page;

          return (
            <button
              key={index}
              onClick={() => createPageURL(page)}
              className={`min-w-[40px] h-10 flex items-center justify-center rounded-xl font-bold text-sm border transition shadow-sm ${
                isActive
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-indigo-100"
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => createPageURL(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-gray-700 bg-white rounded-xl border border-gray-200 shadow-sm transition hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white disabled:cursor-not-allowed"
      >
        Next
        <ChevronRight size={16} />
      </button>
    </div>
  );
}