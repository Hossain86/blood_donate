const express = require("express");
const app = express();
const PageBuilder = require("./builder/pageBuilder");
require("dotenv").config();

app.use(express.json());
app.use(express.static("public"));

// Build page using Builder Pattern
app.get("/page", (req, res) => {
    const builder = new PageBuilder()
        .addNavbar()
        .addLanding()
        .addDonationSection()
        .build();

    res.json(builder);
});

// Simple API
app.post("/api/last-donation", (req, res) => {
    res.json({ lastDate: req.body.lastDate });
});

app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
});
