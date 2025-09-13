import { test , expect} from './fixtures';
import LoginPage from "../pages/loginPage";
import Assertions from '../utils/assertions';



test.describe('Login tests', () => {
    test('should login @KIN-T2371', async ({page}) => {
        let loginPage=new LoginPage(page);
        loginPage.navigateToLoginPage(page);
        await loginPage.login("voyita_automation@yopmail.com","Taazaa!123")
        await page.waitForTimeout(5000)
        // await Assertions.toBeVisible(loginPage.passwordRequiredErrorMsg_span)
        console.log("ghjegdye")
    });
    test('report passed case @KIN-T2371', async ({page}) => {
        let loginPage=new LoginPage(page);
        loginPage.navigateToLoginPage(page);

        await loginPage.login("voyita_automation@yopmail.com","Taazaa!123")

        //to be failed
        await Assertions.toBeVisible(loginPage.forgotPasswordLink_a)
    });
    test('report third case @KIN-T2371', async ({page}) => {
        let loginPage=new LoginPage(page);
        loginPage.navigateToLoginPage(page);
        Assertions.toBeVisible(loginPage.forgotPasswordLink_a)

        await loginPage.login("voyita_automation@yopmail.com","Taazaa!123")

        await Assertions.toBeVisible(loginPage.forgotPasswordLink_a)
    });
});