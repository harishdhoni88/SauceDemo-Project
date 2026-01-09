import {test,expect} from '@playwright/test'
import logger from '../utils/logger';
import 'dotenv/config';



test('01 To verify the title of the login page',async ({page}) =>{
    logger.info('Test started');
    await page.goto(process.env.Base_URL)
    logger.info('Navigated to application');
    await page.locator("//*[@id='user-name']").fill(process.env.user_Name)
    await page.locator("//*[@id='password']").fill(process.env.PASSWORD)
    await page.locator("//*[@id='login-button']").click()
    logger.warn('This is a sample warning');
    await expect(page).toHaveTitle("Swag La")
    logger.error('Title is matched so it didnt failed');
    await page.waitForTimeout(5000)
})


test.skip ('02 To verify the item is selected to the cart',async ({page}) =>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//*[@id='user-name']").fill("standard_user")
    await page.locator("//*[@id='password']").fill("secret_sauce")
    await page.locator("//*[@id='login-button']").click()
    await page.locator("//*[@id='add-to-cart-sauce-labs-backpack']").click()
    await page.locator("//*[@class='shopping_cart_link']").click()
    await expect(page.locator(".inventory_item_name")).toHaveText("Sauce Labs Backpack") //need to ask the trainer how .came
    await page.waitForTimeout(5000)
})

test.skip("03 remove an item from the cart" , async ({page}) =>{  //need to ask with trainer
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//*[@id='user-name']").fill("standard_user")
    await page.locator("//*[@id='password']").fill("secret_sauce")
    await page.locator("//*[@id='login-button']").click()
    await page.locator("//*[@id='add-to-cart-sauce-labs-backpack']").click()
    await page.locator("//*[@class='shopping_cart_link']").click()
    await page.waitForTimeout(3000)
    await page.locator("//*[@id='remove-sauce-labs-backpack']").click()
    await page.waitForTimeout(3000)
    await page.goBack()
    await expect(page.locator("//*[@id='add-to-cart-sauce-labs-backpack']")).toHaveText("Add to cart")
    await page.waitForTimeout(5000)

})

test.skip("04 Checkout of an item" , async ({page}) =>{  //need to ask with trainer
    await page.goto("https://www.saucedemo.com/")
    await page.pause()
    await page.locator("//*[@id='user-name']").fill("standard_user")
    await page.locator("//*[@id='password']").fill("secret_sauce")
    await page.locator("//*[@id='login-button']").click()
    await page.locator("//*[@id='add-to-cart-sauce-labs-backpack']").click()
    await page.locator("//*[@class='shopping_cart_link']").click()
    await page.locator("//*[@id='checkout']").click()
    await page.locator("//*[@id='first-name']").fill("harry")
    await page.locator("//*[@id='last-name']").fill("harry123")
    await page.locator("//*[@id='postal-code']").fill("560420")
    await page.locator("//*[@id='continue']").click()
    await page.locator("//*[@id='finish']").click()
    await expect(page.locator("//*[@class='complete-header']")).toHaveText("Thank you for your order!")
    await page.waitForTimeout(5000)

})

test.skip("05 shuffle of an item from ZtoA" , async ({page}) =>{  //need to ask with trainer
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//*[@id='user-name']").fill("standard_user")
    await page.locator("//*[@id='password']").fill("secret_sauce")
    await page.locator("//*[@id='login-button']").click()
    await expect(page.selectOption("//*[@class='product_sort_container']","za")).toBeTruthy()
    //await expect (page.locator("//*[@class='product_sort_container']")).toHaveValue("Price(low to high)")
    await page.waitForTimeout(5000)

})

test.skip("06 file upload",async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("//input[@id='file-upload']").setInputFiles("tests/emptyfile.txt")
    await page.locator("//input[@id='file-submit']").click()
    await expect(page.locator("//h3")).toContainText("File Uploaded!")
    await page.waitForTimeout(5000)

})

test.skip("07 Paytm mouse hover with screenshot" , async ({page}) => {
   await page.goto("https://paytm.com/")
   await page.locator("//li[contains(text(),'Recharge & Bills')]").hover()
   await page.screenshot({path:'tests/Screenshots/paytm.png'});
   await page.goBack()
   await page.goForward()
   await page.waitForTimeout(5000)

})

test.skip("07(1) Paytm mouse hover with browser context" , async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
   await page.goto("https://paytm.com/")
   await page.locator("//li[contains(text(),'Recharge & Bills')]").hover()
   await page.locator("//a[@href='https://paytm.com/recharge']").click()
   //await page.locator("//a[text()='Mobile Recharge']").click()
   await page.waitForTimeout(5000)

})  


test.skip ("08 visual testing", async ({page}) => {
    await page.goto("https://www.instagram.com/")
    await page.waitForTimeout(5000)//----->important to take ss
    expect(await page.screenshot()).toMatchSnapshot("insta.png")
    await page.waitForTimeout(5000)
})

test.skip("10 yatraa depature dropdown",async({page}) =>{ //--->need to check all dropdown methods
    await page.goto("https://www.yatra.com/")
    await page.locator("//img[@src='/react-home/_next/static/media/close.e57bf4bf.svg']").first().click()
    await page.locator("//p[text()='DEL, Indira Gandhi International']").click()
    await page.locator("//div[text()='Kempegowda International ']").click();
    await page.waitForTimeout(3000)
    await page.locator("//p[text()='BOM, Chhatrapati Shivaji International']").click()
    await page.locator("//div[text()='Lohegaon ']").click()
    await page.waitForTimeout(3000)
})

test.skip("11 yatraa goingto dropdown",async({page}) =>{ //--->need to check all dropdown methods
    await page.goto("https://www.yatra.com/")
    await page.locator("//img[@src='/react-home/_next/static/media/close.e57bf4bf.svg']").first().click()
    //await page.locator("//div[@class='css-13lub7m']").click()
    //await page.locator("//span[text()='January 2026']").click()
    //await page.locator("//span[text()='08']").click()
    await page.locator("//div[@class='position-relative css-sy1wy9']").click()
    await page.locator("//span[@class='css-1yg1iqs']").selectOption('2')
    await page.waitForTimeout(3000)
})

test.skip("mouse events",async({page}) =>{
    await page.goto("https://www.facebook.com/")
    await page.locator("//input[@id='email']").fill("harry")
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.mouse.up()
    await page.mouse.move(300,300)
    await page.waitForTimeout(3000)
    await page.mouse.click(300,300)
    await page.locator("//input[@id='email']").press("Control+A")
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='email']").press("Backspace")
    await page.waitForTimeout(3000)
})
