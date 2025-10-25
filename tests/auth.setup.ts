import { test as setup, expect } from "@playwright/test" ;

setup (" Create customer 01 auth ", async({ page, context}) => {
    const email = "customer2@practicesoftwaretesting.com	"
    const password = "welcome01"
    const customer01AuthFile = ".auth/customer01.json";

    await page.goto("https://practicesoftwaretesting.com/auth/login");

    // Fill field email
    await page.getByTestId("email").fill(email);
    // Fill field password
    await page.getByTestId("password").fill(password);
    //  Click Submit
    await page.getByTestId("login-submit").click( );

    await expect (page.getByTestId("nav-menu")).toContainText(" Jack Howe");
    await context.storageState({path : customer01AuthFile});
});