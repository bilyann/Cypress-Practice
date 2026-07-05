describe('Перевірка головної сторінки QAuto', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  context('Візуальні елементи головної сторінки', () => {
    it('Тест 1: Перевірка головного заголовку', () => {
      cy.get('h1').should('be.visible').and('have.text', 'Do more!');
    });

    it('Тест 2: Перевірка наявності базової структури сторінки', () => {
      cy.get('body').should('be.visible');
    });
  });

  context('Перевірка блоків та контенту', () => {
    it('Тест 3: Перевірка наявності блоку Log fuel expenses та його зображення', () => {
      // Знаходимо параграф із текстом 'Log fuel expenses' і перевіряємо, що він видимий
      cy.contains('p.about-block_title', 'Log fuel expenses').should(
        'be.visible',
      );

      // Знаходимо зображення поруч за атрибутом alt="Instructions"
      cy.get('img[alt="Instructions"]').should('be.visible');
    });

    it.skip('Тест 4: Пропущений тест для демонстрації анотації .skip', () => {
      cy.get('#non-existent-element').click();
    });
  });
});
