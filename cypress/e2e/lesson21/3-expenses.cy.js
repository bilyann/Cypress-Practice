/// <reference types="cypress" />
import { garagePage } from '../../pageObjects/GaragePage';
import { expensesPage } from '../../pageObjects/ExpensesPage';

describe('Fuel Expenses Section Tests (POM)', () => {
  beforeEach(() => {
    // Використовуємо універсальний метод логіну та створення машини з Page Object
    garagePage.loginAndEnsureCar(Cypress.env('userEmail'), Cypress.env('userPassword'));

    // Переходимо на сторінку витрат пального
    garagePage.navigateToExpensesViaHeader();
    cy.url().should('include', '/panel/expenses');
  });

  // Група тестів, де модалка "Add an expense" відкривається перед кожним тестом
  describe('Add Expense Modal Validation Tests', () => {
    beforeEach(() => {
      expensesPage.clickAddExpense();
    });

    it('1. Should open Add expense modal', () => {
      expensesPage.modalTitle.should('have.text', 'Add an expense');
    });

    it('2. Submit button should be disabled when expense form is empty', () => {
      expensesPage.submitExpenseBtn.should('have.attr', 'disabled');
    });

    it('3. Liters field should show validation error when empty after blur', () => {
      expensesPage.litersInput.focus().blur();
      expensesPage.litersInput.should('have.class', 'is-invalid');
    });

    it('4. Total cost field should show validation error for negative number', () => {
      expensesPage.fillTotalCost('-15');
      expensesPage.totalCostInput.blur();
      expensesPage.totalCostInput.should('have.class', 'is-invalid');
      expensesPage.submitExpenseBtn.should('have.attr', 'disabled');
    });
  });

  // Тест успішного додавання витрат (тут модалка відкривається всередині методу addExpense)
  describe('Successfully Add Expense Tests', () => {
    it('5. Successfully add fuel expense for the existing car from Garage', () => {
      expensesPage.addExpense('Audi TT', '215', '1', '2.50');

      expensesPage.expensesTableRows.should('have.length.greaterThan', 0);
      cy.contains('td', '215').should('be.visible');
      cy.contains('td', '1.00L').should('be.visible');
      cy.contains('td', '2.00 USD').should('be.visible');
    });
  });
});
