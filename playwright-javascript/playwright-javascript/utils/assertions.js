/**
 * Common assertion methods for Playwright tests
 */
import { test,expect } from '@playwright/test';
import { page} from '@playwright/test';

class Assertions {
  static async toBeVisible(locator, options = {} ) {
    await expect(locator).toBeVisible(options);
  }

  
  static async toBeHidden(locator, options = {}) {
    await expect(locator).toBeHidden(options);
  }

  
  static async toContainText(locator, text, options = {}) {
    await expect(locator).toContainText(text, options);
  }

  
  static async toHaveText(locator, text, options = {}) {
    await expect(locator).toHaveText(text, options);
  }

  
  static async toHaveAttribute(locator, name, value) {
    await expect(locator).toHaveAttribute(name, value);
  }

  
  static async toHaveTitle(page, title) {
    await expect(page).toHaveTitle(title);
  }

  static async toHaveURL(page, url) {
    await expect(page).toHaveURL(url);
  }

  
  static async toBeEnabled(locator) {
    await expect(locator).toBeEnabled();
  }

  
  static async toBeDisabled(locator) {
    await expect(locator).toBeDisabled();
  }
}

export default Assertions; 