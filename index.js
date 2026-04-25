const express = require("express");
const app = express();

const instaData = require("./users.json");

const port =  8080;

app.set("view engine", "ejs");

app.listen(port, "0.0.0.0",() => {
    console.log(`Listning on http://localhost:${port}`);
});

app.get("/social/feed", (req, res) => {
    res.render("feed", { instaData });

});

app.get("/social/:user_Id", (req, res) => {
    let { user_Id } = req.params;
    const data = instaData[user_Id];

    if (!data) {
        return res.status(404).render("404", { user_Id });
    }
    res.render("insta", { data, userId: user_Id });
});
