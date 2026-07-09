describe('Homework 19: Header and Contacts elements search', () => {
  // Селектори в константах
  const headerBlock = 'header.header';
  const contactsSection = '#contactsSection';

  beforeEach(() => {
    // Переходимо на головну сторінку, де є всі необхідні елементи
    cy.visit('/');
  });

  // --- ТЕСТИ ДЛЯ ХЕДЕРА ---

  it('1. Should verify the header logo is visible', () => {
    cy.get(headerBlock).find('.header_logo').should('be.visible');
  });

  it('2. Should verify navigation buttons and links in the header', () => {
    cy.get(headerBlock).within(() => {
      // "Home" — це тег 'a', а "About" та "Contacts" — кнопки 'button'
      cy.contains('a.header-link', 'Home').should('be.visible');
      cy.contains('button.header-link', 'About').should('be.visible');
      cy.contains('button.header-link', 'Contacts').should('be.visible');
    });
  });

  it('3. Should verify auth buttons in the header', () => {
    cy.get(headerBlock).within(() => {
      cy.get('.header_signin').should('be.visible').and('have.text', 'Sign In');
      cy.get('.header-link.-guest').should('be.visible').and('have.text', 'Guest log in');
    });
  });

  // --- ТЕСТИ ДЛЯ СЕКЦІЇ КОНТАКТІВ ---

  it('4. Should verify web and email links in the contacts section', () => {
    cy.get(contactsSection).within(() => {
      // Перевіряємо посилання на сайт Hillel
      cy.contains('a', 'ithillel.ua')
        .should('be.visible')
        .and('have.attr', 'href', 'https://ithillel.ua');
      // Перевіряємо email за видимим текстом та реальним href атрибутом з DOM
      cy.contains('a', 'support@ithillel.ua')
        .should('be.visible')
        .and('have.attr', 'href', 'mailto:developer@ithillel.ua');
    });
  });

  it('5. Should verify all 5 social media icons and links', () => {
    cy.get(contactsSection).within(() => {
      // Збираємо іконки за загальним класом і перевіряємо кількість (Best Practice)
      cy.get('.socials_icon')
        .should('have.length', 5)
        .each(($icon) => {
          cy.wrap($icon).should('be.visible');
        });

      // Додатково перевіряємо наявність конкретних соцмереж за їхніми класами
      cy.get('.icon-facebook').should('exist');
      cy.get('.icon-telegram').should('exist');
      cy.get('.icon-youtube').should('exist');
      cy.get('.icon-instagram').should('exist');
      cy.get('.icon-linkedin').should('exist');
    });
  });
});
