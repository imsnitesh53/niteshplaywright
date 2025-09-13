/**
 * Test fixtures and hooks for Playwright tests
 */
import { test as base } from '@playwright/test';
import { expect, chromium} from '@playwright/test';
import Actions from '../utils/actions';
import zephyrApiFlows from '../Zephyr/ZephyrApiFlows';
import path from 'path'
import fs from 'fs';
import * as allure from "allure-js-commons";
import AllureReporter from 'allure-playwright';

let publishTestResultInZephyr=true
let donotPublishResultInZephyr
let testCycleId='KIN-C25'
let testCase_testCycle_MetaData
let testStartTime

export const test = base.extend({
  page: async ({ page }, use) => {
    await use(page);
  },
  
});

// Before all tests
test.beforeAll(async ({},testInfo) => {

  let folders=['../allure-report','../videos','../screenshots','../test-results', '../allure-results']

  for (const folder of folders) {
    let resultsPath = await path.join(__dirname, folder);
    console.log(resultsPath)
    if (fs.existsSync(resultsPath)) {
      await fs.rmSync(resultsPath, { recursive: true, force: true });
      console.log(`✅ Cleared old ${folder}  folder`);
    }
    
  }
 
});

// After all tests
test.afterAll(async () => {
  console.log('AFTER ALL TESTS - GLOBAL TEARDOWN');
  
});

// Before each test
test.beforeEach(async ({ page }, testInfo) => {
 

    if (publishTestResultInZephyr == true) {
        const extractedTestCaseIdArray = await Actions.splitTestStringAndReturnTestCaseIds(testInfo.title);
        if (extractedTestCaseIdArray.length > 0) {
            donotPublishResultInZephyr = true;
            testCase_testCycle_MetaData = await zephyrApiFlows.getTestCycleAndTestCaseMetaData(testCycleId, extractedTestCaseIdArray);
            testStartTime = new Date();
            testCase_testCycle_MetaData.actualStartDate = new Date().toISOString().split('.')[0];
        } else {
            donotPublishResultInZephyr = false;
        }
        console.log('📌 Extracted Zephyr Test Case IDs:', extractedTestCaseIdArray);
        await zephyrApiFlows.getTcDetailsFromZephyrAndReportInRP(extractedTestCaseIdArray.join(','));
    } else {
        console.log('⚠️ Zephyr update skipped as PUBLISH_TO_ZEPHYR is false');
    }
  
 
});

// After each test
test.afterEach(async ({ page }, testInfo) => {
  console.log("After each test case")
  console.log("Test case name: ", testInfo.status);
  try {
    // Ensure directories exist
    if (!fs.existsSync('screenshots')) fs.mkdirSync('screenshots');
    if (!fs.existsSync('videos')) fs.mkdirSync('videos');

    let testEndTime = new Date();
    let testDuration = testEndTime - testStartTime;

    if (publishTestResultInZephyr && donotPublishResultInZephyr) {
        for (const testCase of testCase_testCycle_MetaData.testCasesData) {
            let testCaseMetaData = {
                testCycleId: testCycleId,
                testCaseId: testCase.key,
                actualStartDate: testCase.actualStartDate,
                actualEndDate: testEndTime.toISOString().split('.')[0],
                testStatus: testInfo.status === 'passed' ? 'Pass' :  'Fail',
                executionTime: testDuration,
                comment: testInfo.status === 'failed' ? 'This test has failed in automation' : 'This test passed successfully in automation',
            };

            let resultId = await zephyrApiFlows.updateTestCycleResultForTestCase(testCaseMetaData);
            console.log(
                `✅ Zephyr Update: TestCase-Result-ID ${resultId} for TC-ID ${testCaseMetaData.testCaseId} under Test Cycle ${testCaseMetaData.testCycleId}`
            );
        }
    } else {
        console.log('⚠️ Zephyr update skipped as PUBLISH_TO_ZEPHYR is false');
    }

    // ✅ Properly close browser context and page
    console.log(`✅ Browser closed properly after scenario: ${testInfo.title}`);
} catch (error) {
    console.error('❌ Error during After hook:', error);
}
if (testInfo.status == 'failed' || testInfo.status == 'timedOut') {
  const screenshotPath = `./screenshots/${testInfo.title}.png`;
  await page.screenshot({ path: screenshotPath });

  allure.attachment('Failure Screenshot', {
    contentType: 'image/png',
    source:screenshotPath
  });
  const videoPath = `./videos/${testInfo.title}.mp4`;
  console.log(`Video saved at: ${videoPath}`);
  console.log(`Screenshot saved at: ${screenshotPath}`);
}

});

