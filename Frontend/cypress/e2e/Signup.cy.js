describe("Signup", () => {
  it("tests Signup", () => {
    cy.viewport(966, 769);
    cy.visit("https://myportfolio-audreyanulegeh.onrender.com/");
    cy.get("header button").click();
    cy.get("header div > div > a").click();
    cy.get("div.flex > div a").click();
    cy.get("#firstname").rightclick();
    cy.get("#firstname").type("audrey");
    cy.get("#lastname").click();
    cy.get("#lastname").type("Anu");
    cy.get("#email").click();
    cy.get("#email").type("audre@");
    cy.get("#email").type("audre@gmail.com");
    cy.get("#password").click();
    cy.get("#password").type("qwertyui");
    cy.get("#confirmPassword").click();
    cy.get("#confirmPassword").type("qwertyui");
    cy.get("form > button").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJBKBLBMBNANBOBPBQBRBSB
