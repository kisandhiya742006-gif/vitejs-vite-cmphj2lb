

import { useState, useEffect, useCallback } from "react";
import { getBooks } from "@/utils/localStorage";
import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";
import { Heart, BookOpen } from "lucide-react";
import { Link } from "wouter";

export default function Favorites() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const loadBooks = useCallback(() => {
    setBooks(getBooks().filter((b) => b.favorite));
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const filtered = books.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-rose-500/10 rounded-xl text-rose-500">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Favorites</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{books.length} favorite books</p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} placeholder="Search favorites..." />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Heart className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {search ? "No favorites match your search" : "No favorites yet"}
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            {search
              ? "Try a different search term."
              : "Click the heart icon on any book to add it here."}
          </p>
          {!search && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <BookOpen className="w-4 h-4" />
              Browse Library
            </Link>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} onRefresh={loadBooks} />
          ))}
        </div>
      )}
    </div>
  );
}