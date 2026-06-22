// CatalogSearchService.js
// Business logic for searching catalog (books and copies) in localStorage

const BOOKS_KEY = 'books';
const COPIES_KEY = 'copies';

function getAllBooks() {
  try {
    const data = localStorage.getItem(BOOKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to get books:', e);
    return [];
  }
}

function getAllCopies() {
  try {
    const data = localStorage.getItem(COPIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to get copies:', e);
    return [];
  }
}

function searchBooks(query) {
  try {
    const books = getAllBooks();
    const q = query.toLowerCase();
    return books.filter(b =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      (b.isbn && b.isbn.toLowerCase().includes(q))
    );
  } catch (e) {
    console.error('Failed to search books:', e);
    return [];
  }
}

function searchCopies(query) {
  try {
    const copies = getAllCopies();
    const q = query.toLowerCase();
    return copies.filter(c =>
      c.copyId && c.copyId.toLowerCase().includes(q)
    );
  } catch (e) {
    console.error('Failed to search copies:', e);
    return [];
  }
}

export default {
  getAllBooks,
  getAllCopies,
  searchBooks,
  searchCopies
};
