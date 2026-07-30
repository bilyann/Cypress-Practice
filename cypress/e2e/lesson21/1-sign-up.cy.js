/// <reference types="cypress" />
import { registrationPage } from '../../pageObjects/RegistrationPage';

describe('Sign Up Form Validation Tests (POM)', () => {
  beforeEach(() => {
    registrationPage.openPage().openRegistrationModal();
  });

  // --- Перевірки поля Name ---

  it('1. Name Error: Should display error text when field is empty after interaction', () => {
    registrationPage.fillName('');
    registrationPage.nameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name is required');
  });

  it('2. Name Error: Should have red border color and is-invalid class when empty', () => {
    registrationPage.fillName('');
    registrationPage.nameInput
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('3. Name Error: Should display error for invalid characters', () => {
    registrationPage.fillName('John123');
    registrationPage.nameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name is invalid');
  });

  it('4. Name Error: Should display error when name length is less than 2 characters', () => {
    registrationPage.fillName('J');
    registrationPage.nameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name has to be from 2 to 20 characters long');
  });

  it('5. Name Error: Should display error when name length is more than 20 characters', () => {
    registrationPage.fillName('JohnJohnJohnJohnJohnJ');
    registrationPage.nameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Name has to be from 2 to 20 characters long');
  });

  it('6. Name Validation: Should ignore spaces and trim the input value', () => {
    registrationPage.fillName('  John  ');
    registrationPage.nameInput.should('have.value', 'John');
  });

  it('7. Name Validation: Should remove red border and error message when valid data entered', () => {
    registrationPage.fillName('John');
    registrationPage.nameInput.should('not.have.class', 'is-invalid');
    registrationPage.nameInput.closest('.form-group').find('.invalid-feedback').should('not.exist');
  });

  it('8. Name Validation: Should accept maximum boundary value of 20 valid characters', () => {
    registrationPage.fillName('A'.repeat(20));
    registrationPage.nameInput.should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Last Name ---

  it('9. Last Name Error: Should display error text when field is empty after interaction', () => {
    registrationPage.fillLastName('');
    registrationPage.lastNameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name is required');
  });

  it('10. Last Name Error: Should have red border color and is-invalid class when empty', () => {
    registrationPage.fillLastName('');
    registrationPage.lastNameInput
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('11. Last Name Error: Should display error for invalid characters', () => {
    registrationPage.fillLastName('Doe!');
    registrationPage.lastNameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name is invalid');
  });

  it('12. Last Name Error: Should display error when length is less than 2 characters', () => {
    registrationPage.fillLastName('D');
    registrationPage.lastNameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name has to be from 2 to 20 characters long');
  });

  it('13. Last Name Error: Should display error when length is more than 20 characters', () => {
    registrationPage.fillLastName('DoeDoeDoeDoeDoeDoeDoeD');
    registrationPage.lastNameInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Last name has to be from 2 to 20 characters long');
  });

  it('14. Last Name Validation: Should ignore spaces and trim the value', () => {
    registrationPage.fillLastName('  Doe  ');
    registrationPage.lastNameInput.should('have.value', 'Doe');
  });

  it('15. Last Name Validation: Should remove red border and error message when valid data entered', () => {
    registrationPage.fillLastName('Doe');
    registrationPage.lastNameInput.should('not.have.class', 'is-invalid');
  });

  it('16. Last Name Validation: Should accept maximum boundary value of 20 valid characters', () => {
    registrationPage.fillLastName('B'.repeat(20));
    registrationPage.lastNameInput.should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Email ---

  it('17. Email Error: Should display error text when field is empty after interaction', () => {
    registrationPage.fillEmail('');
    registrationPage.emailInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email required');
  });

  it('18. Email Error: Should have red border color and is-invalid class when empty', () => {
    registrationPage.fillEmail('');
    registrationPage.emailInput
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('19. Email Error: Should display error when email misses @ symbol', () => {
    registrationPage.fillEmail('testgmail.com');
    registrationPage.emailInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('20. Email Error: Should display error when email misses domain part', () => {
    registrationPage.fillEmail('test@');
    registrationPage.emailInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('21. Email Error: Should display error when email contains spaces inside', () => {
    registrationPage.fillEmail('test qa@gmail.com');
    registrationPage.emailInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('22. Email Error: Should display error when email has double dots in domain', () => {
    registrationPage.fillEmail('test@gmail..com');
    registrationPage.emailInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('23. Email Error: Should display error when email contains cyrillic characters', () => {
    registrationPage.fillEmail('тест@gmail.com');
    registrationPage.emailInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Email is incorrect');
  });

  it('24. Email Validation: Should successfully accept a valid standard email format', () => {
    registrationPage.fillEmail('test.qa@gmail.com');
    registrationPage.emailInput.should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Password ---

  it('25. Password Error: Should display error text when field is empty after interaction', () => {
    registrationPage.fillPassword('');
    registrationPage.passwordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Password required');
  });

  it('26. Password Error: Should have red border color and is-invalid class when empty', () => {
    registrationPage.fillPassword('');
    registrationPage.passwordInput
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('27. Password Error: Should display error when password is less than 8 characters', () => {
    registrationPage.fillPassword('Pass12');
    registrationPage.passwordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('28. Password Error: Should display error when password is more than 15 characters', () => {
    registrationPage.fillPassword('Password123456789');
    registrationPage.passwordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('29. Password Error: Should display error when password lacks any digits', () => {
    registrationPage.fillPassword('PasswordNoDigits');
    registrationPage.passwordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('30. Password Error: Should display error when password lacks a capital letter', () => {
    registrationPage.fillPassword('passwordwith1');
    registrationPage.passwordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('31. Password Error: Should display error when password lacks a small letter', () => {
    registrationPage.fillPassword('PASSWORDWITH1');
    registrationPage.passwordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('32. Password Validation: Should accept minimal boundary value of 8 valid characters', () => {
    registrationPage.fillPassword('Passwo12');
    registrationPage.passwordInput.should('not.have.class', 'is-invalid');
  });

  it('33. Password Validation: Should accept maximal boundary value of 15 valid characters', () => {
    registrationPage.fillPassword('Password1234567');
    registrationPage.passwordInput.should('not.have.class', 'is-invalid');
  });

  // --- Перевірки поля Re-enter password ---

  it('34. Re-enter Password Error: Should display error text when field is empty after interaction', () => {
    registrationPage.fillRepeatPassword('');
    registrationPage.repeatPasswordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Re-enter password required');
  });

  it('35. Re-enter Password Error: Should have red border color and is-invalid class when empty', () => {
    registrationPage.fillRepeatPassword('');
    registrationPage.repeatPasswordInput
      .should('have.class', 'is-invalid')
      .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  });

  it('36. Re-enter Password Error: Should display error when passwords do not match', () => {
    registrationPage.fillPassword('Password123');
    registrationPage.fillRepeatPassword('Password321');
    registrationPage.repeatPasswordInput
      .closest('.form-group')
      .find('.invalid-feedback p')
      .should('be.visible')
      .and('have.text', 'Passwords do not match');
  });

  it('37. Re-enter Password Validation: Should remove red border when passwords match perfectly', () => {
    registrationPage.fillPassword('Password123');
    registrationPage.fillRepeatPassword('Password123');
    registrationPage.repeatPasswordInput.should('not.have.class', 'is-invalid');
  });

  // --- Загальний стан форми та реєстрація ---

  it('38. Form State: Register button must have disabled attribute when form is invalid', () => {
    registrationPage.fillName('J');
    registrationPage.registerSubmitBtn.should('have.attr', 'disabled');
  });

  it('39. Success Registration: Should register a new user using unique email logic', () => {
    const uniqueEmail = `test.qa+${Date.now()}@gmail.com`;

    registrationPage.fillName('John');
    registrationPage.fillLastName('Doe');
    registrationPage.fillEmail(uniqueEmail);
    registrationPage.fillPassword('Password123');
    registrationPage.fillRepeatPassword('Password123');

    registrationPage.registerSubmitBtn.should('not.have.attr', 'disabled');
    registrationPage.registerSubmitBtn.click();

    cy.url().should('include', '/panel');
  });
});