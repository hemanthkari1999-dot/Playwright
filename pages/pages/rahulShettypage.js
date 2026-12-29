class RahulShettyPage {

    constructor(page) {
        this.page = page;

        this.loginButton = page.locator(
            "//button[contains(text(),'Login')]"
        );
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }
}

module.exports = RahulShettyPage;