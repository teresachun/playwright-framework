import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Home page loads successfully', async({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();
    await expect(page).toHaveURL('/');
});