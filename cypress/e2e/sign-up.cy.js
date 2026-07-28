/// <reference types="cypress" />

describe('Sign Up Form Validation Tests', () => {
  beforeEach(() => {
    // Перед кожним тестом заходимо на сайт через базову авторизацію
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    // Відкриваємо модалку реєстрації
    cy.get('button.hero-descriptor_btn').click();
    cy.get('.modal-title').should('have.text', 'Registration');
  });

  // --- Перевірки поля Name ---

  it('1. Name Error: Should display error text when field is empty after interaction', () => {
    cy.get('#signupName').focus().blur();
    cy.get('#signupName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name is required');
  });

  it('2. Name Error: Should have red border color and is-invalid class when empty', () => {
    cy.get('#signupName').focus().blur();
    cy.get('#signupName')
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('3. Name Error: Should display error for invalid characters', () => {
    cy.get('#signupName').type('John123').blur();
    cy.get('#signupName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name is invalid');
  });

  it('4. Name Error: Should display error when name length is less than 2 characters', () => {
    cy.get('#signupName').type('J').blur();
    cy.get('#signupName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name has to be from 2 to 20 characters long');
  });

  it('5. Name Error: Should display error when name length is more than 20 characters', () => {
    cy.get('#signupName').type('JohnJohnJohnJohnJohnJ').blur();
    cy.get('#signupName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name has to be from 2 to 20 characters long');
  });

  it('6. Name Validation: Should ignore spaces and trim the input value', () => {
    cy.get('#signupName').type('  John  ').blur();
    cy.get('#signupName').should('have.value', 'John');
  });

  it('7. Name Validation: Should remove red border and error message when valid data entered', () => {
    cy.get('#signupName').type('John').blur();
    cy.get('#signupName').should('not.have.class', 'is-invalid');
    cy.get('#signupName').closest('.form-group').find('.invalid-feedback').should('not.exist');
  });

  it('8. Name Validation: Should accept maximum boundary value of 20 valid characters', () => {
    cy.get('#signupName').type('A'.repeat(20)).blur();
    cy.get('#signupName').should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Last Name ---

  it('9. Last Name Error: Should display error text when field is empty after interaction', () => {
    cy.get('#signupLastName').focus().blur();
    cy.get('#signupLastName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name is required');
  });

  it('10. Last Name Error: Should have red border color and is-invalid class when empty', () => {
    cy.get('#signupLastName').focus().blur();
    cy.get('#signupLastName')
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('11. Last Name Error: Should display error for invalid characters', () => {
    cy.get('#signupLastName').type('Doe!').blur();
    cy.get('#signupLastName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name is invalid');
  });

  it('12. Last Name Error: Should display error when length is less than 2 characters', () => {
    cy.get('#signupLastName').type('D').blur();
    cy.get('#signupLastName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name has to be from 2 to 20 characters long');
  });

  it('13. Last Name Error: Should display error when length is more than 20 characters', () => {
    cy.get('#signupLastName').type('DoeDoeDoeDoeDoeDoeDoeD').blur();
    cy.get('#signupLastName')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name has to be from 2 to 20 characters long');
  });

  it('14. Last Name Validation: Should ignore spaces and trim the value', () => {
    cy.get('#signupLastName').type('  Doe  ').blur();
    cy.get('#signupLastName').should('have.value', 'Doe');
  });

  it('15. Last Name Validation: Should remove red border and error message when valid data entered', () => {
    cy.get('#signupLastName').type('Doe').blur();
    cy.get('#signupLastName').should('not.have.class', 'is-invalid');
  });

  it('16. Last Name Validation: Should accept maximum boundary value of 20 valid characters', () => {
    cy.get('#signupLastName').type('B'.repeat(20)).blur();
    cy.get('#signupLastName').should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Email ---

  it('17. Email Error: Should display error text when field is empty after interaction', () => {
    cy.get('#signupEmail').focus().blur();
    cy.get('#signupEmail')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email required');
  });

  it('18. Email Error: Should have red border color and is-invalid class when empty', () => {
    cy.get('#signupEmail').focus().blur();
    cy.get('#signupEmail')
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('19. Email Error: Should display error when email misses @ symbol', () => {
    cy.get('#signupEmail').type('testgmail.com').blur();
    cy.get('#signupEmail')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('20. Email Error: Should display error when email misses domain part', () => {
    cy.get('#signupEmail').type('test@').blur();
    cy.get('#signupEmail')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('21. Email Error: Should display error when email contains spaces inside', () => {
    cy.get('#signupEmail').type('test qa@gmail.com').blur();
    cy.get('#signupEmail')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('22. Email Error: Should display error when email has double dots in domain', () => {
    cy.get('#signupEmail').type('test@gmail..com').blur();
    cy.get('#signupEmail')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('23. Email Error: Should display error when email contains cyrillic characters', () => {
    cy.get('#signupEmail').type('тест@gmail.com').blur();
    cy.get('#signupEmail')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('24. Email Validation: Should successfully accept a valid standard email format', () => {
    cy.get('#signupEmail').type('test.qa@gmail.com').blur();
    cy.get('#signupEmail').should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Password ---

  it('25. Password Error: Should display error text when field is empty after interaction', () => {
    cy.get('#signupPassword').focus().blur();
    cy.get('#signupPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Password required');
  });

  it('26. Password Error: Should have red border color and is-invalid class when empty', () => {
    cy.get('#signupPassword').focus().blur();
    cy.get('#signupPassword')
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('27. Password Error: Should display error when password is less than 8 characters', () => {
    cy.get('#signupPassword').type('Pass12').blur();
    cy.get('#signupPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('28. Password Error: Should display error when password is more than 15 characters', () => {
    cy.get('#signupPassword').type('Password123456789').blur();
    cy.get('#signupPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('29. Password Error: Should display error when password lacks any digits', () => {
    cy.get('#signupPassword').type('PasswordNoDigits').blur();
    cy.get('#signupPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('30. Password Error: Should display error when password lacks a capital letter', () => {
    cy.get('#signupPassword').type('passwordwith1').blur();
    cy.get('#signupPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('31. Password Error: Should display error when password lacks a small letter', () => {
    cy.get('#signupPassword').type('PASSWORDWITH1').blur();
    cy.get('#signupPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('32. Password Validation: Should accept minimal boundary value of 8 valid characters', () => {
    cy.get('#signupPassword').type('Passwo12').blur();
    cy.get('#signupPassword').should('not.have.class', 'is-invalid');
  });

  it('33. Password Validation: Should accept maximal boundary value of 15 valid characters', () => {
    cy.get('#signupPassword').type('Password1234567').blur();
    cy.get('#signupPassword').should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Re-enter password ---

  it('34. Re-enter Password Error: Should display error text when field is empty after interaction', () => {
    cy.get('#signupRepeatPassword').focus().blur();
    cy.get('#signupRepeatPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Re-enter password required');
  });

  it('35. Re-enter Password Error: Should have red border color and is-invalid class when empty', () => {
    cy.get('#signupRepeatPassword').focus().blur();
    cy.get('#signupRepeatPassword')
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('36. Re-enter Password Error: Should display error when passwords do not match', () => {
    cy.get('#signupPassword').type('Password123');
    cy.get('#signupRepeatPassword').type('Password321').blur();
    cy.get('#signupRepeatPassword')
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Passwords do not match');
  });

  it('37. Re-enter Password Validation: Should remove red border when passwords match perfectly', () => {
    cy.get('#signupPassword').type('Password123');
    cy.get('#signupRepeatPassword').type('Password123').blur();
    cy.get('#signupRepeatPassword').should('not.have.class', 'is-invalid');
  });

  // --- Загальний стан форми та реєстрація ---

  it('38. Form State: Register button must have disabled attribute when form is invalid', () => {
    cy.get('#signupName').type('J');
    cy.get('.modal-footer button').should('have.attr', 'disabled');
  });

  it('39. Success Registration: Should register a new user using unique email logic', () => {
    // Генеруємо унікальний email через timestamp
    const uniqueEmail = `test.qa+${Date.now()}@gmail.com`;

    cy.get('#signupName').type('John');
    cy.get('#signupLastName').type('Doe');
    cy.get('#signupEmail').type(uniqueEmail);
    cy.get('#signupPassword').type('Password123');
    cy.get('#signupRepeatPassword').type('Password123');

    // Перевіряємо, що кнопка стала активною
    cy.get('.modal-footer button').should('not.have.attr', 'disabled');

    // Окремим кроком знаходимо кнопку та клікаємо по ній
    cy.get('.modal-footer button').click();

    // Перевірка успішного переходу в кабінет
    cy.url().should('include', '/panel');
  });
});
