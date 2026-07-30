export class ExpensesPage {
  // --- Селектори сторінки Fuel Expenses ---
  get pageHeading() {
    return cy.get('h1');
  }
  get addExpenseBtn() {
    return cy.get('button.btn-primary').contains('Add an expense');
  }
  get carSelectDropdown() {
    return cy.get('#carSelectDropdown');
  }

  // --- Селектори модального вікна "Add an expense" ---
  get modalTitle() {
    return cy.get('.modal-title');
  }
  get vehicleSelect() {
    return cy.get('#addExpenseCar');
  }
  get dateInput() {
    return cy.get('#addExpenseDate');
  }
  get mileageInput() {
    return cy.get('#addExpenseMileage');
  }
  get litersInput() {
    return cy.get('#addExpenseLiters');
  }
  get totalCostInput() {
    return cy.get('#addExpenseTotalCost');
  }
  get submitExpenseBtn() {
    return cy.get('.modal-footer button.btn-primary');
  }
  get cancelModalBtn() {
    return cy.get('.modal-footer button.btn-secondary');
  }

  // --- Таблиця витрат ---
  get expensesTableRows() {
    return cy.get('table.expenses_table tbody tr');
  }

  // --- Методи взаємодії ---
  openExpenses() {
    cy.visit('/panel/expenses');
    return this;
  }

  clickAddExpense() {
    this.addExpenseBtn.click();
    return this;
  }

  selectVehicle(carName) {
    this.vehicleSelect.select(carName);
    return this;
  }

  fillMileage(mileage) {
    this.mileageInput.clear();
    if (mileage) this.mileageInput.type(mileage);
    return this;
  }

  fillLiters(liters) {
    this.litersInput.clear();
    if (liters) this.litersInput.type(liters);
    return this;
  }

  fillTotalCost(cost) {
    this.totalCostInput.clear();
    if (cost) this.totalCostInput.type(cost);
    return this;
  }

  submitExpense() {
    this.submitExpenseBtn.click();
    return this;
  }

  addExpense(carName, mileage, liters, cost) {
    this.clickAddExpense();
    this.selectVehicle(carName);
    this.fillMileage(mileage);
    this.fillLiters(liters);
    this.fillTotalCost(cost);
    this.submitExpense();
    return this;
  }
}

export const expensesPage = new ExpensesPage();
