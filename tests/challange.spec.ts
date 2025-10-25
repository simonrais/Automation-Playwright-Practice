import { test, expect } from '@playwright/test';

// Challange 1 
test.describe ("CheckOut item ", async () => {
    test.use ({ storageState : ".auth/customer01.json"});

    test.beforeEach (async ({ page }) => { 
         await page.goto("https://practicesoftwaretesting.com/");
    });
    test ("buy now pay later", async ({ page, headless} ) => {
        await page.getByText(" Claw Hammer with Shock Reduction Grip ").click();
        await page.getByTestId("add-to-cart").click();
        await expect(page.getByTestId("cart-quantity")).toHaveText("1");
        await page.getByTestId("nav-cart").click();
        await page.getByTestId("proceed-1").click();
        await page.getByTestId("proceed-2").click();
        await expect (
            page.locator(".step-indicator").filter({hasText : "2"})
        ).toHaveCSS("background-color", "rgb(51, 153, 51)");  
    })
});
