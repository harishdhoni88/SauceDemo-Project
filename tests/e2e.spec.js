const {test} = require('@playwright/test')
const {LoginPage} = require('../PageObjects/LoginPage')
const {InventoryPage} = require('../PageObjects/InventoryPage')
const {CartPage} = require('../PageObjects/CartPage')
const {CheckoutPage} = require('../PageObjects/CheckoutPage')
const logger = require('../utils/logger')
import 'dotenv/config'

test("TC-01 - E2E test using Page Object Model", async ({page}) =>{
    const loginpage = new LoginPage(page)
    
    await loginpage.goTo()
    //await page.pause()
    logger.info("Navigated to sauce demo application")
    await loginpage.enterusername(process.env.user_Name)
    logger.info("Entered UserName")
    await loginpage.enterpassword(process.env.PASSWORD)
    logger.info("Entered Password")
    await loginpage.clicklogin()


    const inventorypage = new InventoryPage(page)
    await inventorypage.clickMyProduct()
    logger.info("Clicked on the add to cart for product")
    await inventorypage.clickcartbadge()
    logger.info("clicked on the shopping cartbadge")


    const cartpage = new CartPage(page)
    const count = await cartpage.getcartitemcount()
    logger.info("The total number of cart items are :" +count)
    await cartpage.clickcheckout()
    logger.info("Clicked on checkout of an product")
    

    const checkoutpage = new CheckoutPage(page)
    await checkoutpage.enterFirstname(process.env.Firstname)
    logger.info("Entered the FirstName")
    await checkoutpage.enterLastname(process.env.Lastname)
    logger.info("Entered the LastName")
    await checkoutpage.enterPostalcode(process.env.Postalcode)
    logger.info("Entered the PostalCode")
    await checkoutpage.clickcontinue()
    logger.info("Clicked on continue button")
    await checkoutpage.ClickFinish()
    logger.info("Checkout done after clickin on finish")
    await page.waitForTimeout(3000)

})

/*test("web handling", async({page}) =>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")
    const  row =  page.locator("//tbody/tr[1]/th[3]").count
    await page.locator("//tbody/tr[1]/th[i]")
    console.log(row)
})*/

