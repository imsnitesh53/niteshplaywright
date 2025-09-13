import { test } from "../tests/fixtures";
class Actions {
    static async click(locator, options = {}) {
    await locator.click(options);
  }
  static async enterText(locator, text, options = {}) {
    await locator.fill(text, options);
  }
  static async clearText(locator) {
    await locator.clear();
  }
  
  static async selectOption(locator, value) {
    await locator.selectOption(value);
  }
  
  static async hover(locator) {
    await locator.hover();
  }

  static async waitForVisible(locator, options = {}) {
    await locator.waitFor({ state: 'visible', ...options });
  }
  static async splitTestStringAndReturnTestCaseIds(testString) {
    const splitArray = testString.split('@');
    return splitArray.length > 1 ? splitArray[1].split(',').map((id) => id.trim()) : [];
}
}

export default Actions; 