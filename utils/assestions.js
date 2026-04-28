import { expect } from "@playwright/test";
class assclick {
   async  clickon(page){
    await page.locator("//div[@id='nav-cart-text-container']").click()
    await expect(page.locator("//div[@class='a-column a-span8 a-span-last']")).toContainText("Your Amazon Cart is empty")
 }
}

module.exports = assclick;