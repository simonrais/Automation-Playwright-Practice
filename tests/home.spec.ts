import { beforeEach } from "node:test";
import { test, expect} from "playwright/test";

test.describe("Home Page with no Auth", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practicesoftwaretesting.com/");
    });
    test ("Visual Test ", async({ page }) => {
        await expect(page).toHaveScreenshot("home-page-no-auth.png");
    });

    test("Check Sign In", async ({page }) => {
        // Ensure the sign-in link is present
        await expect (page.getByTestId ("nav-sign-in")).toHaveText("Sign in");
    });

    test ("Check Tittle of the Page", async ({page}) => {
          //  Check the title of the page
        await expect (page).toHaveTitle(" Practice Software Testing - Toolshop - v5.0 ");
    });

    test ("Check the count of items displayed", async ({page}) => {
        //Check the count of items displayed
        const productGrid = page.locator( " .col-md-9 " );
        await expect (productGrid.getByRole("link")).toHaveCount(9);
        expect(await productGrid.getByRole("link").count()).toBe(9);
    });

    test ("Search for Thor Hammer and Check the Result", async ({ page }) => {
          // //  Search for Thor Hammer and Check the result
        const productGrid = page.locator( " .col-md-9 " );
        await page.getByTestId("search-query").fill ("Thor Hammer");
        await page.getByTestId("search-submit").click;
        await expect (productGrid.getByRole("link")).toHaveCount(9);
        await expect ( page.getByAltText ("Thor Hammer")).toBeVisible();
        });
});

test.describe("Home Page with Customer Auth 01", () => {
    test.use({ storageState: ".auth/customer01.json" });
    test.beforeEach(async ({page}) => { 
        await page.goto("https://practicesoftwaretesting.com/");
    });

    test ("Visual test with authorized", async({page}) => {
        await expect(page).toHaveScreenshot("home-page-customer01.png");
    });

    test("Check customer 01 is signed in", async({page}) => {
        await expect (page.getByTestId("nav-sign-in")).not.toBeVisible();
        await expect (page.getByTestId("nav-menu")).toContainText(" Jack Howe");
    });
    });