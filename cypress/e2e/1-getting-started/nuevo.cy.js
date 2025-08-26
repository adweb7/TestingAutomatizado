describe ('HAppyPath-Direccion a IU', ()=> {
    it('Direccion a UI', () => {
    cy.visit ('https://endearing-lollipop-19f16d.netlify.app/')
    cy.get('[data-cy="nav-interacciones-ui"]').click()
    cy.get('[data-cy="email-input"]').type('agus@gmail.com')
    cy.get('#username').type('Agus')
    cy.get('input[type=password]').eq(1).type('Password')
    cy.get('[data-cy="role-select"]').select('Manager')
    cy.contains('sms').click()
    cy.contains('accept').click()
   //cy.get('[data-cy="submit=button"]').should('be.eabled')
   // cy.get('[data-cy="terms-error"]').should('be.visible')
   cy.get('[data-cy="submit-button"]').click()
})

})