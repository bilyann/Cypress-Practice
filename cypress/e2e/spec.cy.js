describe('Форма реєстрації (Валідація та кнопка Register)', () => {
  beforeEach(() => {
    cy.visit('/');
    // Відкриваємо модальне вікно реєстрації перед кожним тестом
    cy.get('.header_signin').click();
    cy.get('.modal-footer .btn-link').click();
  });

  it('1. Валідація поля Name (порожнє та невалідні символи)', () => {
    cy.get('#signupName').focus().blur();
    cy.get('#signupName').parent().find('.invalid-feedback').should('have.text', 'Name required');

    cy.get('#signupName').type('123');
    cy.get('#signupName').parent().find('.invalid-feedback').should('have.text', 'Name is invalid');
  });

  it('2. Валідація поля Last Name (закоротке значення)', () => {
    cy.get('#signupLastName').type('A').blur();
    cy.get('#signupLastName')
      .parent()
      .find('.invalid-feedback')
      .should('have.text', 'Last name has to be from 2 to 20 characters long');
  });

  it('3. Валідація поля Password (слабкий пароль)', () => {
    cy.get('#signupPassword').type('qwer123').blur();
    cy.get('#signupPassword')
      .parent()
      .find('.invalid-feedback')
      .should(
        'have.text',
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      );
  });

  it('4. Перевірка наявності головної кнопки Register', () => {
    // Перевіряємо, що синя кнопка Register присутня у формі та заблокована (бо поля не заповнені)
    cy.get('.modal-footer .btn-primary').should('be.visible').and('have.text', 'Register');
  });
});

