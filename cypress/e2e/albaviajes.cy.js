describe('AlbaViajes - Pruebas E2E con MSW (REST + GraphQL)', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('1. Carga la estructura principal y los 6 destinos del catálogo desde la API REST', () => {
    cy.get('nav').should('be.visible');
    cy.get('footer').should('be.visible');
    cy.get('h1').should('be.visible');

    cy.get('article').should('have.length', 6);
    cy.contains('Kioto').should('be.visible');
    cy.contains('Marrakech').should('be.visible');
  });

  it('2. Filtra destinos en tiempo real con el buscador y muestra mensaje si no hay coincidencias', () => {
    cy.contains('Kioto').should('be.visible');

    cy.get('input[type="search"]').type('Japón');
    cy.contains('Kioto').should('be.visible');
    cy.contains('Patagonia').should('not.exist');

    cy.get('input[type="search"]').clear().type('DestinoInexistenteXYZ');
    cy.contains(/no encontramos destinos que coincidan con tu búsqueda/i).should('be.visible');
  });

  it('3. Navega al detalle de Kioto (GraphQL), usa el filtro de disponibilidad y vuelve al inicio', () => {
    cy.contains('article', 'Kioto').contains('Ver vuelos y hoteles').click();

    cy.url().should('include', '/destino/1');
    cy.contains('h1', 'Kioto').should('be.visible');

    // Verifica la respuesta GraphQL de vuelos y hoteles
    cy.contains(/vuelos/i).should('be.visible');
    cy.contains(/hoteles/i).should('be.visible');

    // Verifica datos concretos de la respuesta GraphQL (vuelos y hoteles)
    cy.contains('Japan Airlines').should('be.visible');
    cy.contains('10 Nov - 24 Nov').should('be.visible');
    cy.contains('Ryokan Tradicional').should('be.visible');
    cy.contains('10 Nov - 25 Nov').should('be.visible');

    // Interactúa con el filtro "Solo disponibles"
    cy.get('input[type="checkbox"]').first().check().should('be.checked');
    cy.get('input[type="checkbox"]').first().uncheck().should('not.be.checked');

    // Verifica que el filtro de hoteles disponibles oculte los sin disponibilidad
    cy.get('input[type="checkbox"]').last().check().should('be.checked');
    cy.contains('Kyoto Modern Hotel').should('not.exist');
    cy.get('input[type="checkbox"]').last().uncheck().should('not.be.checked');
    cy.contains('Kyoto Modern Hotel').should('be.visible');

    // Regresa al catálogo principal
    cy.contains(/volver a todos los destinos/i).click();
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
  });

  it('4. Muestra alerta de error y botón Reintentar cuando falla la consulta GraphQL en Marrakech', () => {
    cy.contains('article', 'Marrakech').contains('Ver vuelos y hoteles').click();

    cy.url().should('include', '/destino/6');
    cy.contains('h1', 'Marrakech').should('be.visible');

    cy.get('[role="alert"]').should('be.visible');
    cy.contains('button', /reintentar/i).should('be.visible').click();
    cy.get('[role="alert"]').should('be.visible');
  });

  it('5. Maneja correctamente un ID de destino inexistente y la ruta 404 (NotFound)', () => {
    cy.visit('/destino/999');
    cy.contains(/el destino que buscas no existe en nuestro catálogo/i).should('be.visible');

    cy.visit('/ruta-que-no-existe');
    cy.contains('404').should('be.visible');
    cy.contains('a', /volver/i).click();
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
  });
});
