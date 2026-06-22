// LoanService.js
// Business logic and localStorage CRUD for loans

const LOANS_KEY = 'loans';

function getAllLoans() {
  try {
    const data = localStorage.getItem(LOANS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to get loans:', e);
    return [];
  }
}

function getLoanById(id) {
  try {
    const loans = getAllLoans();
    return loans.find(l => l.id === id) || null;
  } catch (e) {
    console.error('Failed to get loan by id:', e);
    return null;
  }
}

function addLoan(loan) {
  try {
    const loans = getAllLoans();
    loans.push(loan);
    localStorage.setItem(LOANS_KEY, JSON.stringify(loans));
    return loan;
  } catch (e) {
    console.error('Failed to add loan:', e);
    return null;
  }
}

function updateLoan(id, updates) {
  try {
    let loans = getAllLoans();
    const idx = loans.findIndex(l => l.id === id);
    if (idx === -1) return null;
    loans[idx] = { ...loans[idx], ...updates };
    localStorage.setItem(LOANS_KEY, JSON.stringify(loans));
    return loans[idx];
  } catch (e) {
    console.error('Failed to update loan:', e);
    return null;
  }
}

function deleteLoan(id) {
  try {
    let loans = getAllLoans();
    loans = loans.filter(l => l.id !== id);
    localStorage.setItem(LOANS_KEY, JSON.stringify(loans));
    return true;
  } catch (e) {
    console.error('Failed to delete loan:', e);
    return false;
  }
}

export default {
  getAllLoans,
  getLoanById,
  addLoan,
  updateLoan,
  deleteLoan
};
