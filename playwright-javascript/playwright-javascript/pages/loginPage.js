import Assertions from "../utils/assertions";
import Actions  from "../utils/actions";
import { test , expect} from '@playwright/test';


class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginPageHeader_h1 = page.locator("//div[@class='login-header']//h1"),
        this.usernameInput_input = page.locator("//input[@id='email']"); 
        this.usernameRequiredErrorMsg_span = page.locator("//*[@id='emailRequiredMessage']");
        this.passwordInput_input = page.locator("//input[@id='pass']");
        this.passwordRequiredErrorMsg_span = page.locator("//*[@id='passwordRequiredMessage']");
        this.loginBtn_button = page.locator("//button[normalize-space()='Login']"); //id missing BE
        this.inavlidCredentialsErrorMsg_div = page.locator("//div[@class='alert-message validation-summary-errors']//ul"); //id missing BE
        this.forgotPasswordLink_a = page.locator("//a[normalize-space()='Forgot password?']"); // id missing BE
        this.signupBtn_a = page.locator("//a[normalize-space()='Sign Up now']"); // id missing BE
    }

    async navigateToLoginPage(page) {
        page.goto('/');
        console.log('Login page header is visible');
    }

    async login(username, password) {
        await Actions.enterText(this.usernameInput_input, username);
        console.log(`Entered username: ${username}`);
        Assertions.toBeVisible(this.passwordInput_input);
        await Actions.enterText(this.passwordInput_input, password);
        console.log(`Entered password: ${password}`);
        await Actions.click(this.loginBtn_button);
        console.log('Clicked the login button');
    }


}

export default LoginPage; 