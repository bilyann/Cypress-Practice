/// <reference types="cypress" />
import { garagePage } from '../../pageObjects/GaragePage';

describe('Garage Section Comprehensive Tests (POM)', () => {
  const carsPool = [
    { brand: 'Audi', model: 'TT', mileage: '200' },
    { brand: 'BMW', model: '5', mileage: '250' },
    { brand: 'Ford', model: 'Fiesta', mileage: '300' },
    { brand: 'Porsche', model: '911', mileage: '350' },
    { brand: 'Fiat', model: 'Palio', mileage: '400' },
  ];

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
  });

  it('1. Should open Add car modal when clicking header button', () => {
    garagePage.clickAddCar();
    garagePage.modalTitle.should('have.text', 'Add a car');
  });

  it('2. Submit button should be disabled by default in Add car modal', () => {
    garagePage.clickAddCar();
    garagePage.submitAddCarBtn.should('have.attr', 'disabled');
  });

  it('3. Mileage field should show validation error when empty and blurred', () => {
    garagePage.clickAddCar();
    garagePage.mileageInput.focus().blur();
    garagePage.mileageInput.should('have.class', 'is-invalid');
  });

  it('4. Should display error for negative mileage value', () => {
    garagePage.clickAddCar();
    garagePage.selectBrand('Audi');
    garagePage.selectModel('TT');
    garagePage.fillMileage('-50');
    garagePage.mileageInput.should('have.class', 'is-invalid');
    garagePage.submitAddCarBtn.should('have.attr', 'disabled');
  });

  it('5. Should display error for mileage exceeding maximum limit', () => {
    garagePage.clickAddCar();
    garagePage.selectBrand('BMW');
    garagePage.selectModel('5');
    garagePage.fillMileage('1000000');
    garagePage.mileageInput.should('have.class', 'is-invalid');
    garagePage.submitAddCarBtn.should('have.attr', 'disabled');
  });

  it('6. Should close modal via Cancel button', () => {
    garagePage.clickAddCar();
    garagePage.cancelModalBtn.click();
    garagePage.modalTitle.should('not.exist');
  });

  it('7. Should close modal via X cross icon', () => {
    garagePage.clickAddCar();
    garagePage.closeModalBtn.click();
    garagePage.modalTitle.should('not.exist');
  });

  it('8. Successfully generate and add Audi TT from pool', () => {
    const car = carsPool[0];
    garagePage.addCar(car.brand, car.model, car.mileage);
    cy.contains('.car_name', `${car.brand} ${car.model}`).should('be.visible');
  });

  it('9. Successfully generate and add BMW 5 from pool', () => {
    const car = carsPool[1];
    garagePage.addCar(car.brand, car.model, car.mileage);
    cy.contains('.car_name', `${car.brand} ${car.model}`).should('be.visible');
  });

  it('10. Successfully generate and add Ford Fiesta from pool', () => {
    const car = carsPool[2];
    garagePage.addCar(car.brand, car.model, car.mileage);
    cy.contains('.car_name', `${car.brand} ${car.model}`).should('be.visible');
  });

  it('11. Successfully generate and add Porsche 911 from pool', () => {
    const car = carsPool[3];
    garagePage.addCar(car.brand, car.model, car.mileage);
    cy.contains('.car_name', `${car.brand} ${car.model}`).should('be.visible');
  });

  it('12. Successfully generate and add Fiat Palio from pool', () => {
    const car = carsPool[4];
    garagePage.addCar(car.brand, car.model, car.mileage);
    cy.contains('.car_name', `${car.brand} ${car.model}`).should('be.visible');
  });
});
