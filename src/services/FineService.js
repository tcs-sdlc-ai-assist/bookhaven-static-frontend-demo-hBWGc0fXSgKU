// FineService.js
// Business logic and localStorage CRUD for fines

const FINES_KEY = 'fines';

function getAllFines() {
  try {
    const data = localStorage.getItem(FINES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to get fines:', e);
    return [];
  }
}

function getFineById(id) {
  try {
    const fines = getAllFines();
    return fines.find(f => f.id === id) || null;
  } catch (e) {
    console.error('Failed to get fine by id:', e);
    return null;
  }
}

function addFine(fine) {
  try {
    const fines = getAllFines();
    fines.push(fine);
    localStorage.setItem(FINES_KEY, JSON.stringify(fines));
    return fine;
  } catch (e) {
    console.error('Failed to add fine:', e);
    return null;
  }
}

function updateFine(id, updates) {
  try {
    let fines = getAllFines();
    const idx = fines.findIndex(f => f.id === id);
    if (idx === -1) return null;
    fines[idx] = { ...fines[idx], ...updates };
    localStorage.setItem(FINES_KEY, JSON.stringify(fines));
    return fines[idx];
  } catch (e) {
    console.error('Failed to update fine:', e);
    return null;
  }
}

function deleteFine(id) {
  try {
    let fines = getAllFines();
    fines = fines.filter(f => f.id !== id);
    localStorage.setItem(FINES_KEY, JSON.stringify(fines));
    return true;
  } catch (e) {
    console.error('Failed to delete fine:', e);
    return false;
  }
}

export default {
  getAllFines,
  getFineById,
  addFine,
  updateFine,
  deleteFine
};
