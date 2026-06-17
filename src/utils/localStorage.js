
const STORAGE_KEY = "book_library_books";

export function getBooks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

export function addBook(book) {
  const books = getBooks();
  const newBook = {
    ...book,
    id: Date.now(),
    createdAt: new Date().toISOString().slice(0, 10),
  };
  saveBooks([...books, newBook]);
  return newBook;
}

export function updateBook(id, updates) {
  const books = getBooks();
  const idx = books.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  books[idx] = { ...books[idx], ...updates };
  saveBooks(books);
  return books[idx];
}

export function deleteBook(id) {
  const books = getBooks();
  saveBooks(books.filter((b) => b.id !== id));
}

export function toggleFavorite(id) {
  const books = getBooks();
  const idx = books.findIndex((b) => b.id === id);
  if (idx === -1) return;
  books[idx].favorite = !books[idx].favorite;
  saveBooks(books);
}

export function exportBooks() {
  const books = getBooks();
  const blob = new Blob([JSON.stringify(books, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "book-library.json";
  a.click();
  URL.revokeObjectURL(url);
}

export function importBooks(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!Array.isArray(data)) throw new Error("Invalid format");
        saveBooks(data);
        resolve();
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("File read error"));
    reader.readAsText(file);
  });
}

export const CATEGORIES = [
  "Self Help", "Fiction", "Non-Fiction", "Science",
  "History", "Biography", "Technology", "Fantasy",
  "Mystery", "Romance", "Other",
];