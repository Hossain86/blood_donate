// builder/pageBuilder.js
class PageBuilder {
    constructor() {
        this.page = {};
    }

    addNavbar() {
        this.page.navbar = `
        <nav class="navbar">
            <h2>BloodCare</h2>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="#login">Login</a></li>
                <li><a href="#donate">Donate</a></li>
            </ul>
        </nav>`;
        return this;
    }

    addLanding() {
        this.page.landing = `
        <section class="landing">
            <h1>Donate Blood, Save Lives ❤️</h1>
            <p>Your blood can bring someone back to life!</p>
        </section>`;
        return this;
    }

    addDonationSection() {
        this.page.donate = `
        <section id="donate">
            <h2>Blood Donation Form</h2>
            <form id="donationForm">
                <input type="text" placeholder="Full Name" required />
                <input type="date" id="lastDate" required />
                <button type="submit">Submit</button>
            </form>
            <p id="result"></p>
        </section>`;
        return this;
    }

    build() {
        return this.page;
    }
}

module.exports = PageBuilder;
