import 'dotenv/config'

class LoginPage {
    constructor(page){
      this.page = page
      this.usernamefield = page.locator("//*[@id='user-name']")
      this.passwordfeild = page.locator("//*[@id='password']")
      this.loginbutton = page.locator("//*[@id='login-button']")   
   }
    async goTo(){
      await this.page.goto(process.env.Base_URL)
   }
    /*async ValidLogin(){
      await this.usernamefield.fill(username)   
      await this.passwordfeild.fill(password)
      await this.loginbutton.click()
   } */
    async enterusername(username){
        await this.usernamefield.fill(username) 
        //await this.page.screenshot({path :"D://NammaQA//Saucedemo//tests//Screenshots//dummy.png"})
    }
    async enterpassword(password){
        await this.passwordfeild.fill(password)
    }
    async clicklogin(){
        await this.loginbutton.click()
    }

}
module.exports={LoginPage}