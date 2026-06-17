
import { useLocation } from "wouter";
import BookForm from "@/components/BookForm";
import { addBook } from "@/utils/localStorage";
import { BookPlus, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function AddBook() {
  const [, navigate] = useLocation();

  function handleSubmit(values) {
    addBook({ ...values, favorite: false });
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
          <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
            <BookPlus className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Add New Book</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Add a book to your collection</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <BookForm onSubmit={handleSubmit} submitLabel="Add Book" />
      </div>
    </div>
  );
}