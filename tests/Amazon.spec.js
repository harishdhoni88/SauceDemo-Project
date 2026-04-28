import {test,expect} from '@playwright/test'

test.skip("01 loging to Amazon", async ({page}) =>{
    await page.goto("https://www.amazon.com/")
    //await page.pause()
    await page.locator("//input[@id='twotabsearchtextbox']").fill("samsung smart tv")
    await page.locator("//input[@id='nav-search-submit-button']").click()
    await page.locator("//span[@class='a-label a-checkbox-label']/following::span[text()='Samsung']").click()
   // await page.locator("//span[text()='Top Brands']/self::span[@class='a-size-base a-color-base a-text-bold']").click()
    await page.locator("//span[text()='11,729']").click()
    await page.locator("//input[@aria-labelledby='submit.add-to-cart-announce']").click()
    await expect(page.locator("//h1[contains(text(),'Added')]")).toHaveText("Added to cart")

})

test.skip("01 loging to Amazon displaying all products", async ({page}) =>{
    await page.goto("https://www.amazon.com/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("samsung smart tv")
    await page.locator("//input[@id='nav-search-submit-button']").click()
    await page.waitForSelector("//span[contains(text(),'32-Inch')]");
    const alldisplay = await page.locator("//span[contains(text(),'32-Inch')]").allInnerTexts()
    console.log(alldisplay)

})    

test.skip ("02 clicking on DTH on pyatm", async ({page}) => {
    await page.goto("https://paytm.com/")
    await page.locator("//li[text()='Recharge & Bills']").click()
    const context = page.context();
    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("//li[text()='Recharge & Bills']//following::a[text()='DTH recharge']").click()
    ])
    await newpage.waitForLoadState('networkidle')
    await newpage.locator("//label[text()='DTH Operator']").click({force: true})
    await newpage.locator("//span[text()='Dish TV']").click()
})
