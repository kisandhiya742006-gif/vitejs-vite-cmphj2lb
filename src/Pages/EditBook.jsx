
import { useLocation, useParams } from "wouter";
import BookForm from "@/components/BookForm";
import { getBooks, updateBook } from "@/utils/localStorage";
import { Pencil, ArrowLeft, BookX } from "lucide-react";
import { Link } from "wouter";

export default function EditBook() {
  const { id } = useParams();
  const [, navigate] = useLocation();

  const bookId = Number(id);
  const books = getBooks();
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <BookX className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">Book Not Found</h2>
        <p className="text-sm text-muted-foreground mb-6">The book you are looking for does not exist.</p>
        <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity">
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </Link>
      </div>
    );
  }

  function handleSubmit(values) {
    updateBook(bookId, values);
    navigate("/");
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-600 dark:text-amber-400">
            <Pencil className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Edit Book</h1>
            <p className="text-sm text-muted-foreground mt-0.5 truncate max-w-xs">{book.title}</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <BookForm
          initialValues={{ title: book.title, author: book.author, category: book.category }}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}