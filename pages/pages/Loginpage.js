const credentials = require('../../config/credentials');

class LoginPage {

    constructor(page) {
        this.page = page;

        this.phoneNumber =
            page.getByPlaceholder('Email or Phone Number');

        this.password =
            page.getByPlaceholder('Password');

        this.signInButton =
            page.getByRole('button', { name: 'Sign in' });
    }

    async navigate() {
        await this.page.goto(`${credentials.url}/signin`);
    }

    async login(phone, password) {

        await this.phoneNumber.fill(phone);

        await this.password.fill(password);

        await this.signInButton.click();
    }
}

module.exports = LoginPage;