/// <reference types="cypress" />
import { garagePage } from '../../pageObjects/GaragePage';

describe('Garage Section with API Cleanup (Post-condition & Pre-condition)', () => {
  const carsPool = [
    { brand: 'Audi', model: 'TT', mileage: '200' },
    { brand: 'BMW', model: '5', mileage: '250' },
    { brand: 'Ford', model: 'Fiesta', mileage: '300' },
  ];

  beforeEach(() => {
    // Використовуємо стандартний UI-логін та ініціалізацію з Page Object,
    // щоб браузер гарантовано отримав валідну сесію та куки
    garagePage.loginAndEnsureCar(Cypress.env('userEmail'), Cypress.env('userPassword'));

    // Очищаємо гараж через API одразу після логіну (тепер куки будуть передані автоматично)
    cy.request('GET', '/api/cars').then((response) => {
      const cars = response.body.data;
      cars.forEach((car) => {
        cy.request('DELETE', `/api/cars/${car.id}`);
      });
    });

    // Перезавантажуємо сторінку, щоб інтерфейс відобразив порожній гараж після очищення
    cy.reload();
  });

  it('Should successfully add cars from the pool after cleaning garage', () => {
    carsPool.forEach((car) => {
      garagePage.addCar(car.brand, car.model, car.mileage);
      cy.contains('.car_name', `${car.brand} ${car.model}`).should('be.visible');
    });
  });
});
