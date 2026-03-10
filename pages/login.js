exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page
        this.userNameTextBox = page.getByRole('textbox', { name: 'Username' })
        this.passwordTextBox = page.getByRole('textbox', { name: 'Password' })
        this.loginButton = page.getByRole('button', { name: 'Login' })

    }
    async gotoLoginPage() {
        await this.page.goto('https://the-internet.herokuapp.com/login')
    }
    async login(username, password) {
        await this.userNameTextBox.fill(username)
        await this.passwordTextBox.fill(password)
        await this.loginButton.click()
    }


}