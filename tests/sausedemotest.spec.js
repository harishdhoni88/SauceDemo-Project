import {test,expect} from '@playwright/test'
import logger from '../utils/logger';
import assclick from '../utils/assestions'
import 'dotenv/config';
import userData from '../testdata/userData.json'



test.skip('01 To verify the title of the login page',async ({page}) =>{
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
    await page.locator("//*[@id='user-name']").fill("standard")
    await page.locator("//*[@id='password']").fill("secret_sauce")
    await page.locator("//*[@id='login-button']").click()
    await page.locator("//*[@id='add-to-cart-sauce-labs-backpack']").click()
    await page.locator("//*[@class='shopping_cart_link']").click()
    await expect(page.locator(".inventory_item_name")).toHaveText("Sauce Labs Backpack") 
    await page.waitForTimeout(5000)
})

test.skip("03 remove an item from the cart" , async ({page}) =>{ 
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

test.skip("04 Checkout of an item" , async ({page}) =>{  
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

test.skip("05 shuffle of an item from ZtoA" , async ({page}) =>{  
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
    await page.locator("//input[@id='file-upload']").setInputFiles("tests/emptyfile.txt") //--->choose file is what file-uploadlocator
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


test.skip("08 visual testing", async ({page}) => {
    await page.goto("https://www.instagram.com/")
    await page.waitForURL("https://www.instagram.com/")
    await page.waitForTimeout(5000)//----->important to take ss
    expect(await page.screenshot()).toMatchSnapshot("insta.png")
    await page.waitForTimeout(5000)
})

test.skip("10 yatraa depature dropdown",async({page}) =>{ 
    await page.goto("https://www.yatra.com/")
    await page.locator("//img[@src='/react-home/_next/static/media/close.e57bf4bf.svg']").first().click()
    await page.locator("//p[text()='DEL, Indira Gandhi International']").click()
    await page.locator("//div[text()='Kempegowda International ']").click();
    await page.waitForTimeout(3000)
    await page.locator("//p[text()='BOM, Chhatrapati Shivaji International']").click()
    await page.locator("//div[text()='Lohegaon ']").click()
    await page.waitForTimeout(3000)
})

test.skip("11 yatraa goingto dropdown",async({page}) =>{ 
    await page.goto("https://www.yatra.com/")
    await page.locator("//img[@src='/react-home/_next/static/media/close.e57bf4bf.svg']").first().click()
    //await page.locator("//div[@class='css-13lub7m']").click()
    //await page.locator("//span[text()='January 2026']").click()
    //await page.locator("//span[text()='08']").click()
    await page.locator("//div[@class='position-relative css-sy1wy9']").click()
    await page.locator("//span[@class='css-1yg1iqs']").selectOption('2')
    await page.waitForTimeout(3000)
 })   
    //Or
   

test.skip('Select dropdown by index, value and label', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  //Select by INDEX (starts from 0)
  await page.selectOption('#dropdown', { index: 1 });
  await expect(page.locator('#dropdown')).toHaveValue('1');

  //Select by VALUE
  await page.selectOption('#dropdown', { value: '2' });
  await expect(page.locator('#dropdown')).toHaveValue('2');

  //Select by LABEL (visible text)
  await page.selectOption('#dropdown', { label: 'Option 1' });
  await expect(page.locator('#dropdown')).toHaveValue('1');
});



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

test.skip("TC13 handling tables in playwright",async ({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")
    //prints all rows
    let rows = await page.locator('//table[@id="customers"]/tbody/tr')
    let rowscount=await rows.count()
    console.log("no of rows are : " +rowscount)

    for(let i=2;i<=rowscount;i++){
        let companyname = await page.locator("//table[@id='customers']/tbody/tr["+i+"]/td[3]").textContent()
        let country = await page.locator("//table[@id='customers']/tbody/tr["+i+"]/td[1]").textContent()
        console.log("Country Name: "+companyname, "company: "+country)
    }

})

test.skip("TC14 multiple pages/tabs for paytm", async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.paytm.com/")
    await page.waitForTimeout(5000)
    await page.locator('//li[text()="Recharge & Bills"]').hover()
    const MobileRechargeLink = await page.locator('//li[text()="Recharge & Bills"]/..//a[text()="Mobile Recharge"]')
    await page.waitForTimeout(5000)
    const [newPage] =await Promise.all([   //-----[newPage] []bracket is important
        context.waitForEvent('page'),
        MobileRechargeLink.click()   
    ])
    await page.waitForTimeout(5000)
    await newPage.locator("//label[text()='Postpaid']").click() 
    await newPage.waitForTimeout(5000)
})

test.skip ("TC15 Checkbox handling and iframe handling", async ({page})=>{
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_type_checkbox")
    await page.waitForTimeout(5000)
    //Get the iframe Element
    const iframeElement = page.frameLocator("//iframe[@name='iframeResult']") //=====> Locator L is caps
    let statusbefore=await iframeElement.locator("//input[@value='Bike']").isChecked()
    console.log("beforestatus " +statusbefore)
    expect(await iframeElement.locator("//input[@value='Bike']").isChecked()).toBeFalsy()

    // Check the Bike checkbox inside iframe
    await iframeElement.locator("//input[@value='Bike']").click()
     let statusafter = await iframeElement.locator("//input[@value='Bike']").isChecked()
     console.log("afterstatus " +statusafter)
     await page.waitForTimeout(5000)
})

test.skip("Example for handling frames", async ({page})=>{  //------> optional
    await page.goto("https://vinothqaacademy.com/iframe/")
    const frameElement= page.frameLocator("//iframe[@name='employeetable']")//=====> Locator L is caps
    await frameElement.locator("//input[@id='nameInput']").fill("harry")
    await page.waitForTimeout(5000)
})

test.skip ("handling dropdown by own", async ({page}) =>{
    await page.goto("https://paytm.com/recharge")
    //await page.goto('https://the-internet.herokuapp.com/dropdown');
    await page.waitForTimeout(5000)
    await page.selectOption('Operator',{label:'Jio'})
    //await page.selectOption('#dropdown',{label:'Option 2'})
    await page.waitForTimeout(3000)
})

test.skip('TC-16 - File download using playwright',async ({page})=>{
  await page.goto("https://www.selenium.dev/downloads/");
  // click on download link
  const [download]=await Promise.all([
    page.waitForEvent('download'),
    page.locator("//div[@class='row justify-content-center px-5 pb-5']//div[3]//div[1]//div[2]//p[2]//a[1]").click()
  ]); 
  // save download to specific location
  const downloadPath = "D:\\NammaQA\\Saucedemo\\downloads\\" + download.suggestedFilename();
  await download.saveAs(downloadPath);
  console.log("Download saved to: "+ downloadPath);
  
})

test.skip("TC 17 dropdown", async ({page}) => {

    await page.goto("https://semantic-ui.com/modules/dropdown.html")
    await page.waitForTimeout(3000)
    await page.locator("//div[text()='File']").click();
    await page.locator("//div[text()='Make a copy']").click();
    await expect(page.locator("//div[text()='Make a copy']")).toBeVisible("Make a copy")
    await page.waitForTimeout(3000)
})

test.skip("TC 17 dropdown 2", async ({page}) => { 

    await page.goto("https://www.hyrtutorials.com/p/html-dropdown-elements-practice.html")
    await page.selectOption("#course","js")
    await expect(page.locator("//select[@id='course']")).toHaveValue("js")
}) 

test.skip ("TC 17 auto suggest dropdown " , async ({page}) => {

    await page.goto("https://www.wikipedia.org/")
    await page.locator("//input[@name='search']").fill("harish")
    await page.waitForTimeout(2000)
    await page.locator("//h3[text()='Harisree Ashokan']").click()
    await expect(page).toHaveTitle("Harisree Ashokan - Wikipedia") //important
    await page.waitForTimeout(2000)

})

test.skip("TC 18 download", async ({page}) => {
    await page.goto("https://sourceforge.net/projects/empty/")
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("//a[@class='button download big-text green ']").click()
    ])

    const filename = download.suggestedFilename()
    await download.saveAs(`D:\\NammaQA\\Saucedemo\\downloads\\${filename}`)
})

test.skip('TC-19 - Handling alerts in playwright',async ({page})=>{
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.on('dialog', async dialog => {
    await dialog.accept();
  })
  await page.locator("//button[text()='Click for JS Alert']").click();
  await page.waitForTimeout(5000);   
})

test.skip("TC 20 handling mouse events", async ({ page }) => {
    await page.goto("https://www.selenium.dev/downloads/")
    await page.evaluate(() => window.scrollBy(0, 10000));
    await page.waitForTimeout(2000)
    await page.evaluate(() => window.scrollBy(0, -10000));
    await page.waitForTimeout(2000)
})

test.skip("TC21 dragable droppable", async ({page}) => {
    await page.goto("https://demoqa.com/droppable")
    const source = page.locator("#draggable")
    const target = page.locator("#droppable")
    await source.dragTo(target)
    await page.waitForTimeout(2000)
})

test.skip('TC-22 - Handling js prompt alert in playwright',async ({page})=>{
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  await page.pause();
  
  // click on js prompt button
  page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept("Harry is entering the prompt");
  }); 
  await page.locator("//button[text()='Click for JS Prompt']").click(); //---->  need towrite at last
  await page.waitForTimeout(5000);   
  page.pause();
})

test.skip ("@smoke TC23 Check and uncheck", async ({page}) => {
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_type_checkbox")
    const frame = page.frameLocator('#iframeResult')  //======doesnt accepts Xpath
    //await frame.locator("#vehicle1").check()
    await page.waitForTimeout(2000)
    //expect (await frame.locator("#vehicle1").isChecked()).toBeFalsy()

    await frame.locator("#vehicle1").check()
    await page.waitForTimeout(2000)
    expect (await frame.locator("#vehicle1").isChecked()).toBeTruthy()
})

test.skip('TC-24 - Handling browser context storage state in playwright',async ({browser})=>{
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto(process.env.BASE_URL);
  await page.locator("//input[@data-test='username']").fill(process.env.user_Name);
  await page.locator("//input[@data-test='password']").fill(process.env.PASSWORD);
  await page.locator("//input[@id='login-button']").click();
  await context.storageState({path: 'D://NammaQA//Saucedemo//auth//storageState.json'}); 
  console.log("Storage state saved");
});

test.skip("TC-24- using storagestate from config.js(use the above tc n run once for storing state)", async ({browser}) => {
    const context = await browser.newContext({
    storageState:'D://NammaQA//Saucedemo//auth//storageState.json'
    })
    const page = await context.newPage()
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.waitForTimeout(5000);  
    console.log("Storage state loaded");
    console.log(page.url());
    await page.locator("//button[@id='add-to-cart-sauce-labs-bike-light']").click()
    await page.locator("//span[@data-test='shopping-cart-badge']").click()
    console.log(" Stored session is used");
    await expect(page.locator("//div[text()='1']")).toBeVisible();
    await page.waitForTimeout(1000)
})
    


test.skip('TC-26 - Handling http authentication in playwright',async ({browser})=>{
  const context=await browser.newContext({ //--->need 
    httpCredentials: {
      username: 'admin',
      password: 'admin' 
    }
  }); 
  const page=await context.newPage();
  await page.goto("https://the-internet.herokuapp.com/basic_auth");  
  await page.waitForTimeout(5000);   
});

test("TC-@26 Handling Testdata from json", async ({page}) => {

    await page.goto("https://www.saucedemo.com/")
    await page.locator("//*[@id='user-name']").fill(userData.ValidUser.Username)
    await page.locator("//*[@id='password']").fill(userData.ValidUser.Password)
    await page.locator("//*[@id='login-button']").click()
    await expect(page.locator("//div[text()='Swag Labs']")).toContainText("Swat")
    await page.waitForTimeout(2000)
})

test.skip ("TC-26 handling utils asserstion", async ({page}) => {
    const cart = new assclick()
    await page.goto("https://www.amazon.com/")
    await page.waitForTimeout(2000)
    await cart.clickon(page)
    await page.waitForTimeout(2000)

})

test.skip("Handling rows and columns printing", async ({page})=> {
    await page.goto("https://demo.guru99.com/test/web-table-element.php")
    const coumns = await page.locator("//table[@class='dataTable']//following::th").allTextContents()
    console.log(coumns)
    const rows = await page.locator("//tbody//tr//td//a").allTextContents()
    console.log(rows)
})


