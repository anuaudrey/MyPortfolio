describe("EditProject", () => {
  it("tests EditProject", () => {
    cy.viewport(966, 825);
    cy.visit("https://myportfolio-audreyanulegeh.onrender.com/admin/projects");
    cy.get("tr:nth-of-type(4) button.btn-outline").click();
    cy.get("div:nth-of-type(7) > div > label").click();
    cy.get("#crud-image").type("C:\\fakepath\\134412188084251103.jpg");
    cy.get("form > div.flex > button.btn-pink").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHB
