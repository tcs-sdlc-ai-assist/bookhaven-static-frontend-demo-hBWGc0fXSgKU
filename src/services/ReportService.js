// ReportService.js
// Business logic for generating reports from localStorage

import LoanService from './LoanService';
import HoldService from './HoldService';
import FineService from './FineService';

function generateLoanReport() {
  try {
    const loans = LoanService.getAllLoans();
    // Example: group by userId
    const byUser = {};
    loans.forEach(loan => {
      if (!byUser[loan.userId]) byUser[loan.userId] = [];
      byUser[loan.userId].push(loan);
    });
    return byUser;
  } catch (e) {
    console.error('Failed to generate loan report:', e);
    return {};
  }
}

function generateHoldReport() {
  try {
    const holds = HoldService.getAllHolds();
    // Example: group by userId
    const byUser = {};
    holds.forEach(hold => {
      if (!byUser[hold.userId]) byUser[hold.userId] = [];
      byUser[hold.userId].push(hold);
    });
    return byUser;
  } catch (e) {
    console.error('Failed to generate hold report:', e);
    return {};
  }
}

function generateFineReport() {
  try {
    const fines = FineService.getAllFines();
    // Example: group by userId
    const byUser = {};
    fines.forEach(fine => {
      if (!byUser[fine.userId]) byUser[fine.userId] = [];
      byUser[fine.userId].push(fine);
    });
    return byUser;
  } catch (e) {
    console.error('Failed to generate fine report:', e);
    return {};
  }
}

export default {
  generateLoanReport,
  generateHoldReport,
  generateFineReport
};
