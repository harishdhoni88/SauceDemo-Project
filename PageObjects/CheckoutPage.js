class CheckoutPage{
     constructor(page){
        this.page = page
        this.FirstnameField = page.locator("//input[@id='first-name']")
        this.LastnameField = page.locator("//input[@id='last-name']")
        this.PostalcodeField = page.locator("//input[@id='postal-code']")
        this.ContinueButton = page.locator("//input[@id='continue']")
        this.FinishButton = page.locator("//button[@id='finish']")
     }

     async enterFirstname(FirstName){
        await this.FirstnameField.fill(FirstName)
     }
     async enterLastname(LastName){
        await this.LastnameField.fill(LastName)
     }
     async enterPostalcode(PostalCode){
        await this.PostalcodeField.fill(PostalCode)
     }
     async clickcontinue(){
        await this.ContinueButton.click()
     }
     async ClickFinish(){
        await this.FinishButton.click()
     }
}
module.exports={CheckoutPage}