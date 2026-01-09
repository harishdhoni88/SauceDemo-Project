class InventoryPage{
     constructor(page) {
        this.page = page
        this.myproduct = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
        this.cartbadge = page.locator("//span[@class='shopping_cart_badge']")
     }

     async clickMyProduct(){
        await this.myproduct.click()
     }

     async clickcartbadge(){    //additional i added
        await this.cartbadge.click()
     }

}

module.exports={InventoryPage}
