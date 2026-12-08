import {Page,Locator} from '@playwright/test';

export class LoginPage {

  readonly page:Page;
  readonly emailInput:Locator;
  readonly passwordInput:Locator;

  constructor(page:Page){
    this.page = page;
    this.emailInput = page.locator('input[data-qa$="login-email"]');
    this.passwordInput = page.locator('input[data-qa$="login-password"]');
  }

  async navigateToLoginPage(){
    await this.page.goto('login');
  }

  async login(email:string,password:string){
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.page.locator('button[data-qa$="login-button"]').click();
  }
}
