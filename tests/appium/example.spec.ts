describe("App Launch", () => {
  it("should launch the app successfully", async () => {
    const el = await $("~home-screen");
    await expect(el).toBeDisplayed();
  });
});
