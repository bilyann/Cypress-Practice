/// <reference types="cypress" />

describe('Profile Page Stubbing (cy.intercept)', () => {
  it('Should intercept user profile request and display "Polar Bear" name on UI', () => {
    // 1. Налаштовуємо intercept для запиту даних профілю з правильними полями імені та прізвища
    cy.intercept('GET', '/api/users/profile', {
      statusCode: 200,
      body: {
        status: 'ok',
        data: {
          name: 'Polar',
          lastName: 'Bear',
          photoFilename: 'default-user.png',
        },
      },
    }).as('getProfile');

    // 2. Відкриваємо головну сторінку з HTTP-авторизацією та логінимося
    cy.visit('/', {
      auth: {
        username: Cypress.env('httpAuthUser'),
        password: Cypress.env('httpAuthPass'),
      },
    });

    cy.get('.header_signin').click();
    cy.get('#signinEmail').type(Cypress.env('userEmail'));
    cy.get('#signinPassword').type(Cypress.env('userPassword'));
    cy.get('.modal-footer button.btn-primary').click();

    // Переконуємося, що ми успішно увійшли в систему
    cy.url().should('include', '/panel');

    // 3. Переходимо на сторінку профілю з урахуванням HTTP-авторизації
    cy.visit('/panel/profile', {
      auth: {
        username: Cypress.env('httpAuthUser'),
        password: Cypress.env('httpAuthPass'),
      },
    });

    // 4. Чекаємо на завершення перехопленого запиту
    cy.wait('@getProfile');

    // 5. Перевіряємо через UI, що відображається "Polar Bear"
    cy.get('.profile_name').should('have.text', 'Polar Bear');
  });
});
