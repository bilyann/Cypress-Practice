/// <reference types="cypress" />
import { garagePage } from '../../pageObjects/GaragePage';
import { expensesPage } from '../../pageObjects/ExpensesPage';

describe('Fuel Expenses Section Tests (POM)', () => {
  beforeEach(() => {
    const user = Cypress.env('userEmail');
    const pass = Cypress.env('userPassword');
    const authUser = Cypress.env('httpAuthUser');
    const authPass = Cypress.env('httpAuthPass');
    const baseUrl = Cypress.config('baseUrl');
    const urlWithAuth = baseUrl.replace('https://', `https://${authUser}:${authPass}@`);

    cy.visit(urlWithAuth);
    cy.get('.header_signin').click();
    cy.get('#signinEmail').type(user);
    cy.get('#signinPassword').type(pass);
    cy.get('.modal-footer button.btn-primary').click();
    cy.url().should('include', '/panel/garage');

    // Перевіряємо наявність машини, і якщо її немає (бо попередні тести в гаражі видалили її) — створюємо базу для витрат
    cy.get('body').then(($body) => {
      if ($body.find('.car-item').length === 0) {
        garagePage.addCar('Audi', 'TT', '200');
      }
    });

    garagePage.navigateToExpensesViaHeader();
    cy.url().should('include', '/panel/expenses');
  });

  it('1. Should open Add expense modal', () => {
    expensesPage.clickAddExpense();
    expensesPage.modalTitle.should('have.text', 'Add an expense');
  });

  it('2. Submit button should be disabled when expense form is empty', () => {
    expensesPage.clickAddExpense();
    expensesPage.submitExpenseBtn.should('have.attr', 'disabled');
  });

  it('3. Liters field should show validation error when empty after blur', () => {
    expensesPage.clickAddExpense();
    expensesPage.litersInput.focus().blur();
    expensesPage.litersInput.should('have.class', 'is-invalid');
  });

  it('4. Total cost field should show validation error for negative number', () => {
    expensesPage.clickAddExpense();
    expensesPage.fillTotalCost('-15');
    expensesPage.totalCostInput.blur();
    expensesPage.totalCostInput.should('have.class', 'is-invalid');
    expensesPage.submitExpenseBtn.should('have.attr', 'disabled');
  });

  it('5. Successfully add fuel expense for the existing car from Garage', () => {
    expensesPage.addExpense('Audi TT', '215', '1', '2.50');

    expensesPage.expensesTableRows.should('have.length.greaterThan', 0);
    cy.contains('td', '215').should('be.visible');
    cy.contains('td', '1.00L').should('be.visible');
    cy.contains('td', '2.00 USD').should('be.visible');
  });
});
