import { expect } from '@wdio/globals';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Scroll and Click Test', () => {
    it('should click button inside scrollable container without manual scrolling', async () => {
        // Load the test HTML file
        const testPagePath = path.resolve(__dirname, '../../test.html');
        await browser.url(`file://${testPagePath}`);

        // Wait for the page to load
        await browser.pause(1000);

        // Find the button (it's not visible initially - requires scrolling in the container)
        const button = await $('#hiddenButton');

        // Just click - let WebDriverIO handle the scrolling
        await button.click({});

        // Verify the button was clicked by checking if the result div is displayed
        const result = await $('#result');
        const isDisplayed = await result.isDisplayed();

        expect(isDisplayed).toBe(true);

        console.log('Test passed: Button was clicked successfully!');
    });
});
