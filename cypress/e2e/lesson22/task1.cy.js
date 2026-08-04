/// <reference types="cypress" />

describe('API Testing - Cars and Brands Endpoints', () => {
  let carId;

  it('1. GET - Get list of car brands', () => {
    // Отримання списку марок автомобілів
    cy.request('GET', '/api/cars/brands').should((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.be.an('array');
      expect(response.body.data.length).to.be.greaterThan(0);
    });
  });

  it('2. GET - Get list of car models', () => {
    // Отримання списку моделей автомобілів
    cy.request('GET', '/api/cars/models').should((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.be.an('array');
    });
  });

  it('3. POST - Create a new car', () => {
    // Авторизація за допомогою твоїх реальних даних з конфігу / env
    cy.request('POST', '/api/auth/signin', {
      email: Cypress.env('userEmail'),
      password: Cypress.env('userPassword'),
      remember: false,
    }).then(() => {
      // Створення нового автомобіля
      cy.request({
        method: 'POST',
        url: '/api/cars',
        body: {
          carBrandId: 1,
          carModelId: 1,
          mileage: 150,
        },
      }).should((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.status).to.eq('ok');
        carId = response.body.data.id;
      });
    });
  });

  it('4. PUT - Update the created car', () => {
    // Спочатку логінимось, щоб відновити сесію для цього тесту
    cy.request('POST', '/api/auth/signin', {
      email: Cypress.env('userEmail'),
      password: Cypress.env('userPassword'),
      remember: false,
    })
      .then(() => {
        // Отримуємо список машин, щоб гарантовано мати валідний ID для PUT
        return cy.request('GET', '/api/cars');
      })
      .then((response) => {
        const currentCarId = response.body.data[0].id;
        // Редагування пробігу автомобіля
        cy.request({
          method: 'PUT',
          url: `/api/cars/${currentCarId}`,
          body: {
            carBrandId: 1,
            carModelId: 1,
            mileage: 300,
          },
        }).should((response) => {
          expect(response.status).to.eq(200);
          expect(response.body.data.mileage).to.eq(300);
        });
      });
  });

  it('5. DELETE - Delete the created car', () => {
    // Логінимось і видаляємо створену машину
    cy.request('POST', '/api/auth/signin', {
      email: Cypress.env('userEmail'),
      password: Cypress.env('userPassword'),
      remember: false,
    })
      .then(() => {
        return cy.request('GET', '/api/cars');
      })
      .then((response) => {
        const currentCarId = response.body.data[0].id;
        cy.request({
          method: 'DELETE',
          url: `/api/cars/${currentCarId}`,
        }).should((response) => {
          expect(response.status).to.eq(200);
          expect(response.body.status).to.eq('ok');
        });
      });
  });
});