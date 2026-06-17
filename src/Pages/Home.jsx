
import { useState, useEffect, useCallback } from "react";
import { getBooks, saveBooks, exportBooks, importBooks } from "@/utils/localStorage";
import { sampleBooks } from "@/data/SampleBook";
import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";
import { ChevronLeft, ChevronRight, Upload, Download, SlidersHorizontal, BookOpen } from "lucide-react";

const BOOKS_PER_PAGE = 6;

export default function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const loadBooks = useCallback(() => {
    let stored = getBooks();
    if (stored.length === 0) {
      saveBooks(sampleBooks);
      stored = sampleBooks;
    }
    setBooks(stored);
    setPage(1);
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const filtered = books
    .filter((b) => {
      const q = search.toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    })
    .filter((b) => category === "All" || b.category === category)
    .sort((a, b) => {
      if (sort === "a-z") return a.title.localeCompare(b.title);
      if (sort === "z-a") return b.title.localeCompare(a.title);
      if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
      return b.createdAt.localeCompare(a.createdAt);
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / BOOKS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * BOOKS_PER_PAGE, safePage * BOOKS_PER_PAGE);

  function handleSearch(val) {
    setSearch(val);
    setPage(1);
  }

  function handleCategory(val) {
    setCategory(val);
    setPage(1);
  }

  async function handleImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importBooks(file);
      loadBooks();
    } catch {
      alert("Failed to import. Make sure the file is valid JSON.");
    }
    e.target.value = "";
  }

  const usedCategories = ["All", ...Array.from(new Set(books.map((b) => b.category))).sort()];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Library</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{books.length} books in your collection</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportBooks}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium border border-border rounded-lg text-muted-foreground hover:bg-accent transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <label className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium border border-border rounded-lg text-muted-foreground hover:bg-accent transition-colors cursor-pointer">
            <Upload className="w-4 h-4" />
            Import
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
        </div>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <SearchBar value={search} onChange={handleSearch} />
        </div>
        <div className="relative">
          <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="pl-9 pr-3 py-2.5 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="a-z">A → Z</option>
            <option value="z-a">Z → A</option>
          </select>
        </div>
      </div>

      {/* Category filters */}
      <div className="flex gap-2 flex-wrap mb-6">
        {usedCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors font-medium ${
              category === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Book grid */}
      {paginated.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-1">No books found</h3>
          <p className="text-sm text-muted-foreground">
            {search || category !== "All" ? "Try adjusting your filters." : "Add your first book to get started!"}
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {paginated.map((book) => (
            <BookCard key={book.id} book={book} onRefresh={loadBooks} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="p-2 rounded-lg border border-border text-muted-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-8 h-8 text-sm rounded-lg font-medium transition-colors ${
                p === safePage
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:bg-accent"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="p-2 rounded-lg border border-border text-muted-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}