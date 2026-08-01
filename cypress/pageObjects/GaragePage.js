export class GaragePage {
  // --- Селектори Хедера та Навігації ---
  get headerGarageLink() {
    return cy.get('header nav.header_nav a[href="/panel/garage"]');
  }
  get headerExpensesLink() {
    return cy.get('header nav.header_nav a[href="/panel/expenses"]');
  }
  get userNavDropdownBtn() {
    return cy.get('#userNavDropdown');
  }
  get dropdownGarageLink() {
    return cy.get('.user-nav_menu a[href="/panel/garage"]');
  }
  get dropdownExpensesLink() {
    return cy.get('.user-nav_menu a[href="/panel/expenses"]');
  }

  // --- Селектори сторінки Garage ---
  get pageHeading() {
    return cy.get('h1');
  }
  get addCarBtn() {
    return cy.get('button.btn-primary').contains('Add car');
  }

  // --- Селектори модального вікна "Add a car" ---
  get modalTitle() {
    return cy.get('.modal-title');
  }
  get closeModalBtn() {
    return cy.get('.modal-header button.close');
  }
  get brandSelect() {
    return cy.get('#addCarBrand');
  }
  get modelSelect() {
    return cy.get('#addCarModel');
  }
  get mileageInput() {
    return cy.get('#addCarMileage');
  }
  get cancelModalBtn() {
    return cy.get('.modal-footer button.btn-secondary');
  }
  get submitAddCarBtn() {
    return cy.get('.modal-footer button.btn-primary');
  }
  get errorMessage() {
    return cy.get('.alert-danger');
  }

  // --- Методи взаємодії ---
  openGarage() {
    cy.visit('/panel/garage');
    return this;
  }

  clickAddCar() {
    this.addCarBtn.click();
    return this;
  }

  selectBrand(brandName) {
    this.brandSelect.select(brandName);
    return this;
  }

  selectModel(modelName) {
    this.modelSelect.select(modelName);
    return this;
  }

  fillMileage(mileage) {
    this.mileageInput.clear();
    if (mileage !== undefined && mileage !== '') {
      this.mileageInput.type(mileage);
    }
    return this;
  }

  submitCar() {
    this.submitAddCarBtn.click();
    return this;
  }

  // Комплексний метод для створення машини через UI
  addCar(brand, model, mileage) {
    this.clickAddCar();
    this.selectBrand(brand);
    this.selectModel(model);
    this.fillMileage(mileage);
    this.submitCar();
    return this;
  }

  // --- Рекомендації викладача: Логін та перевірка/створення авто ---
  loginAndEnsureCar(email, password) {
    const baseUrl = Cypress.config('baseUrl');
    const authUser = Cypress.env('httpAuthUser');
    const authPass = Cypress.env('httpAuthPass');

    const urlWithAuth =
      authUser && authPass
        ? baseUrl.replace('https://', `https://${authUser}:${authPass}@`)
        : baseUrl;

    cy.visit(urlWithAuth);
    cy.get('.header_signin').click();
    cy.get('#signinEmail').type(email);
    cy.get('#signinPassword').type(password);
    cy.get('.modal-footer button.btn-primary').click();
    cy.url().should('include', '/panel/garage');

    // Перевіряємо наявність машини, і якщо її немає — створюємо базу для витрат
    cy.get('body').then(($body) => {
      if ($body.find('.car-item').length === 0) {
        this.addCar('Audi', 'TT', '200');
      }
    });

    return this;
  }

  // Навігаційні методи через хеадер
  navigateToExpensesViaHeader() {
    this.headerExpensesLink.click();
    return this;
  }

  // Навігація через випадашку My Profile
  openUserDropdown() {
    this.userNavDropdownBtn.click();
    return this;
  }

  navigateToExpensesViaDropdown() {
    this.openUserDropdown();
    this.dropdownExpensesLink.click();
    return this;
  }
}

export const garagePage = new GaragePage();
