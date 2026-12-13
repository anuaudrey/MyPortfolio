describe("SignOut", () => {
  it("tests SignOut", () => {
    cy.viewport(966, 825);
    cy.visit("https://myportfolio-audreyanulegeh.onrender.com/admin/projects");
    cy.get("header > div svg").click();
    cy.get("#radix-_r_2_ button.text-red-600").click();
    cy.get("header button").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGB
