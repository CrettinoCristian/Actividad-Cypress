describe('Tests de Usuarios - API y Frontend', () => {
  
  // Test 1: Hacer un request GET a la API de usuarios y validar respuesta
  it('Debe hacer un request GET a la API y validar que devuelva usuarios', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        // Validar que el status sea 200
        expect(response.status).to.eq(200);
        
        // Validar que la respuesta sea un array
        expect(response.body).to.be.an('array');
        
        // Validar que devuelva al menos un usuario
        expect(response.body.length).to.be.greaterThan(0);
        
        // Validar estructura del primer usuario
        expect(response.body[0]).to.have.property('id');
        expect(response.body[0]).to.have.property('name');
        expect(response.body[0]).to.have.property('email');
        
        cy.log(`Se obtuvieron ${response.body.length} usuarios de la API`);
      });
  });

  // Test 2: Abrir index.html y validar que se rendericen usuarios en la lista
  it('Debe cargar la página y mostrar usuarios en la lista', () => {
    // Visitar la página index.html
    cy.visit('./index.html');
    
    // Esperar a que desaparezca el mensaje de carga
    cy.get('#loading').should('not.be.visible');
    
    // Validar que existe la lista de usuarios
    cy.get('#user-list').should('exist');
    
    // Validar que la lista contenga elementos (usuarios)
    cy.get('#user-list li').should('have.length.greaterThan', 0);
    
    // Validar que los elementos de la lista contengan texto (nombres de usuarios)
    cy.get('#user-list li').each(($li) => {
      cy.wrap($li).should('not.be.empty');
      cy.wrap($li).invoke('text').should('have.length.greaterThan', 0);
    });
    
    // Verificar que se muestren al menos 5 usuarios (la API devuelve 10)
    cy.get('#user-list li').should('have.length.at.least', 5);
  });

  // Test 3: Interceptar la llamada a la API y devolver un usuario falso (mock)
  it('Debe interceptar la API y mostrar un usuario falso en el frontend', () => {
    // Interceptar la llamada a la API y devolver datos mock
    cy.intercept('GET', 'https://jsonplaceholder.typicode.com/users', {
      statusCode: 200,
      body: [
        {
          id: 999,
          name: 'Usuario Falso',
          username: 'usuariofalso',
          email: 'usuario.falso@test.com',
          address: {
            street: 'Calle Falsa',
            suite: '123',
            city: 'Ciudad Falsa',
            zipcode: '12345-678',
            geo: {
              lat: '-37.3159',
              lng: '81.1496'
            }
          },
          phone: '1-770-736-8031 x56442',
          website: 'hildegard.org',
          company: {
            name: 'Empresa Falsa',
            catchPhrase: 'Multi-layered client-server neural-net',
            bs: 'harness real-time e-markets'
          }
        }
      ]
    }).as('getUsersMock');
    
    // Visitar la página
    cy.visit('./index.html');
    
    // Esperar a que se complete la llamada interceptada
    cy.wait('@getUsersMock');
    
    // Validar que el mensaje de carga desaparezca
    cy.get('#loading').should('not.be.visible');
    
    // Validar que la lista contenga exactamente un elemento
    cy.get('#user-list li').should('have.length', 1);
    
    // Validar que el elemento contenga el texto "Usuario Falso"
    cy.get('#user-list li').first().should('contain.text', 'Usuario Falso');
    
    // Verificar que el texto sea exactamente "Usuario Falso"
    cy.get('#user-list li').first().invoke('text').should('eq', 'Usuario Falso');
  });

  // Test adicional: Validar manejo de errores
  it('Debe manejar errores de la API correctamente', () => {
    // Interceptar la llamada a la API y simular un error
    cy.intercept('GET', 'https://jsonplaceholder.typicode.com/users', {
      statusCode: 500,
      body: { error: 'Internal Server Error' }
    }).as('getUsersError');
    
    // Visitar la página
    cy.visit('./index.html');
    
    // Esperar a que se complete la llamada interceptada
    cy.wait('@getUsersError');
    
    // Validar que se muestre un mensaje de error
    cy.get('#loading').should('contain.text', 'Error al cargar los usuarios');
    cy.get('.error').should('be.visible');
  });

});