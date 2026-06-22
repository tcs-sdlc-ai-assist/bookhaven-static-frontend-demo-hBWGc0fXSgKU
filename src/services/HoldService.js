// HoldService.js
// Business logic and localStorage CRUD for holds

const HOLDS_KEY = 'holds';

function getAllHolds() {
  try {
    const data = localStorage.getItem(HOLDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to get holds:', e);
    return [];
  }
}

function getHoldById(id) {
  try {
    const holds = getAllHolds();
    return holds.find(h => h.id === id) || null;
  } catch (e) {
    console.error('Failed to get hold by id:', e);
    return null;
  }
}

function addHold(hold) {
  try {
    const holds = getAllHolds();
    holds.push(hold);
    localStorage.setItem(HOLDS_KEY, JSON.stringify(holds));
    return hold;
  } catch (e) {
    console.error('Failed to add hold:', e);
    return null;
  }
}

function updateHold(id, updates) {
  try {
    let holds = getAllHolds();
    const idx = holds.findIndex(h => h.id === id);
    if (idx === -1) return null;
    holds[idx] = { ...holds[idx], ...updates };
    localStorage.setItem(HOLDS_KEY, JSON.stringify(holds));
    return holds[idx];
  } catch (e) {
    console.error('Failed to update hold:', e);
    return null;
  }
}

function deleteHold(id) {
  try {
    let holds = getAllHolds();
    holds = holds.filter(h => h.id !== id);
    localStorage.setItem(HOLDS_KEY, JSON.stringify(holds));
    return true;
  } catch (e) {
    console.error('Failed to delete hold:', e);
    return false;
  }
}

export default {
  getAllHolds,
  getHoldById,
  addHold,
  updateHold,
  deleteHold
};
