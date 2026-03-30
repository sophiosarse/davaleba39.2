const express = require('express');
const app = express();
app.use(express.json());
const checkPassword = (req, res, next) => {
    const password = req.body.password;
    if (password === "mySecret123"){
        next();
    }else{
        res.status(401).send("Wrong Password!");
    }
};

app.post('/secret-data', checkPassword, (req, res) => {
    res.json({
        secret: "თქვენ მოხვდით საიდუმლო გვერდზე"
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});