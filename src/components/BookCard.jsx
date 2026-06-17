

import { deleteBook, toggleFavorite } from "../utils/localStorage";
import { Link } from "wouter";
import { Pencil, Trash2, Heart, Calendar, Tag, User } from "lucide-react";

const categoryColors = {
  "Self Help": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Fiction: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  "Non-Fiction": "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
  Science: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  History: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Biography: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  Technology: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Fantasy: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Mystery: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Romance: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  Other: "bg-gray-100 text-gray-700 dark:bg-gray-800/60 dark:text-gray-300",
};

export default function BookCard({ book, onRefresh }) {
  const handleDelete = () => {
    if (confirm(`Delete "${book.title}"?`)) {
      deleteBook(book.id);
      onRefresh();
    }
  };

  const handleToggleFavorite = () => {
    toggleFavorite(book.id);
    onRefresh();
  };

  const colorClass = categoryColors[book.category] ?? categoryColors["Other"];

  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-foreground leading-snug line-clamp-2 flex-1">{book.title}</h3>
        <button onClick={handleToggleFavorite}
          className={`flex-shrink-0 p-1.5 rounded-lg transition-colors ${book.favorite ? "text-rose-500" : "text-muted-foreground hover:text-rose-400"}`}>
          <Heart className={`w-5 h-5 ${book.favorite ? "fill-current" : ""}`} />
        </button>
      </div>
      <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /><span className="truncate">{book.author}</span></div>
        <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /><span>{book.createdAt}</span></div>
      </div>
      <div className="flex items-center gap-1.5">
        <Tag className="w-3.5 h-3.5 text-muted-foreground" />
        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${colorClass}`}>{book.category}</span>
      </div>
      <div className="flex items-center gap-2 pt-1 border-t border-border mt-auto">
        <Link href={`/edit/${book.id}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors">
          <Pencil className="w-3.5 h-3.5" />Edit
        </Link>
        <button onClick={handleDelete}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
          <Trash2 className="w-3.5 h-3.5" />Delete
        </button>
      </div>
    </div>
  );
}