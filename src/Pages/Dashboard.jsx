
import { useState, useEffect } from "react";
import { getBooks } from "@/utils/localStorage";
import StatsCard from "@/components/StatsCard";
import { BookOpen, Heart, Tag, Clock, TrendingUp, Library } from "lucide-react";

export default function Dashboard() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(getBooks());
  }, []);

  const favorites = books.filter((b) => b.favorite);
  const categories = Array.from(new Set(books.map((b) => b.category)));

  const recent = [...books]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  const categoryCount = categories
    .map((cat) => ({
      name: cat,
      count: books.filter((b) => b.category === cat).length,
    }))
    .sort((a, b) => b.count - a.count);

  const topCategory = categoryCount[0];

  const thisMonth = books.filter((b) => {
    const now = new Date().toISOString().slice(0, 7);
    return b.createdAt.startsWith(now);
  }).length;

  const maxCount = Math.max(...categoryCount.map((c) => c.count), 1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Overview of your book collection</p>
      </div>

      {/* Stats cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Books"
          value={books.length}
          icon={BookOpen}
          color="text-primary"
          subtitle="In your library"
        />
        <StatsCard
          title="Favorites"
          value={favorites.length}
          icon={Heart}
          color="text-rose-500"
          subtitle={`${books.length ? Math.round((favorites.length / books.length) * 100) : 0}% of collection`}
        />
        <StatsCard
          title="Categories"
          value={categories.length}
          icon={Tag}
          color="text-violet-500"
          subtitle="Unique genres"
        />
        <StatsCard
          title="Added This Month"
          value={thisMonth}
          icon={TrendingUp}
          color="text-emerald-500"
          subtitle="New additions"
        />
      </div>

      {/* Recent + Category breakdown */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-base font-semibold text-foreground">Recent Books</h2>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No books yet</p>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {recent.map((book) => (
                <div key={book.id} className="py-3 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">{book.title}</p>
                    <p className="text-xs text-muted-foreground">{book.author} · {book.createdAt}</p>
                  </div>
                  {book.favorite && (
                    <Heart className="w-4 h-4 text-rose-500 fill-current flex-shrink-0 mt-0.5" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Library className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-base font-semibold text-foreground">Books by Category</h2>
          </div>
          {categoryCount.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No books yet</p>
          ) : (
            <div className="flex flex-col gap-3">
              {categoryCount.map(({ name, count }) => (
                <div key={name} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground truncate">{name}</span>
                    <span className="text-muted-foreground ml-2 flex-shrink-0">
                      {count} book{count !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top category callout */}
      {topCategory && (
        <div className="mt-6 bg-primary/5 border border-primary/20 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Most Read Category: <span className="text-primary">{topCategory.name}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {topCategory.count} book{topCategory.count !== 1 ? "s" : ""} — keep expanding your{" "}
                {topCategory.name.toLowerCase()} collection!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}