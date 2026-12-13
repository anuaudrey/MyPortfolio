describe("SignIn", () => {
  it("tests SignIn", () => {
    cy.viewport(966, 825);
    cy.visit("https://myportfolio-audreyanulegeh.onrender.com/login");
    cy.get("#email").click();
    cy.get("#email").type("anul@gmail.com");
    cy.get("#password").click();
    cy.get("#password").click();
    cy.get("#password").type("qwertyui");
    cy.get("form > button").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJB
