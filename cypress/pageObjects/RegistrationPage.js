export class RegistrationPage {
  // Селектори
  get heroBtn() {
    return cy.get('button.hero-descriptor_btn');
  }
  get modalTitle() {
    return cy.get('.modal-title');
  }

  get nameInput() {
    return cy.get('#signupName');
  }
  get lastNameInput() {
    return cy.get('#signupLastName');
  }
  get emailInput() {
    return cy.get('#signupEmail');
  }
  get passwordInput() {
    return cy.get('#signupPassword');
  }
  get repeatPasswordInput() {
    return cy.get('#signupRepeatPassword');
  }

  get registerSubmitBtn() {
    return cy.get('.modal-footer button');
  }

  // Методи взаємодії
  openPage() {
    const user = Cypress.env('httpAuthUser');
    const pass = Cypress.env('httpAuthPass');
    const baseUrl = Cypress.config('baseUrl');

    // Формуємо URL з безпечною перевіркою наявності Basic Auth
    const urlWithAuth =
      user && pass ? baseUrl.replace('https://', `https://${user}:${pass}@`) : baseUrl;

    cy.visit(urlWithAuth);
    return this;
  }

  openRegistrationModal() {
    this.heroBtn.click();
    this.modalTitle.should('have.text', 'Registration');
    return this;
  }

  fillName(name) {
    this.nameInput.clear();
    if (name) this.nameInput.type(name);
    this.nameInput.blur();
    return this;
  }

  fillLastName(lastName) {
    this.lastNameInput.clear();
    if (lastName) this.lastNameInput.type(lastName);
    this.lastNameInput.blur();
    return this;
  }

  fillEmail(email) {
    this.emailInput.clear();
    if (email) this.emailInput.type(email);
    this.emailInput.blur();
    return this;
  }

  fillPassword(password) {
    this.passwordInput.clear();
    if (password) this.passwordInput.type(password);
    this.passwordInput.blur();
    return this;
  }

  fillRepeatPassword(repeatPassword) {
    this.repeatPasswordInput.clear();
    if (repeatPassword) this.repeatPasswordInput.type(repeatPassword);
    this.repeatPasswordInput.blur();
    return this;
  }

  submitRegistration() {
    this.registerSubmitBtn.click();
    return this;
  }
}

export const registrationPage = new RegistrationPage();
