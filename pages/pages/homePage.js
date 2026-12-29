const { expect } = require('@playwright/test');
const credentials = require('../../config/credentials');

class HomePage {

    constructor(page) {

        this.page = page;

        this.heading =
            page.getByRole('heading', { name: 'NBK Youth', exact: true });

        this.sideMenuButton = page.getByRole('button', { name: 'Toggle Sidebar' });

        this.momentsButton = page.locator('a[href="/moments"]');
    }

    async navigate() {

       await this.page.goto(credentials.url);
    }

    async verifyHomePageLoaded() {

        await expect(this.heading)
            .toBeVisible();
    }

    async getTitle() {

        return await this.page.title();
    }


    async clickSideMenuButton(){

        await this.sideMenuButton.click();

        await this.momentsButton.click();

        await expect(this.page).toHaveURL(/moments/);
    }
}

module.exports = HomePage;