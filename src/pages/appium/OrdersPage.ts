class OrdersPage {
  // Locators
  get ordersScreen() { return $('~orders-screen'); }
  get ordersList() { return $$('~order-item'); }
  get orderDetail() { return $('~order-detail'); }

  // Métodos
  async waitForOrdersScreen() {
    await this.ordersScreen.waitForDisplayed();
  }

  async selectOrder(index: number = 0) {
    const orders = await this.ordersList;
    await orders[index].click();
  }

  async waitForOrderDetail() {
    await this.orderDetail.waitForDisplayed();
  }
}

export default new OrdersPage();
