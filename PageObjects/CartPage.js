class CartPage{
    constructor(page){
        this.page = page
        this.cartitem = page.locator("//div[@class='cart_item']")
        this.checkoutbutton = page.locator("//button[@id='checkout']")
    }

    async getcartitemcount(){
        return await this.cartitem.count()
    }
    async clickcheckout(){
        await this.checkoutbutton.click()
    }
}

module.exports={CartPage}