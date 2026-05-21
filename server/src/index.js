import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get("/health", (req, res) => {
    // Fixed: Added backticks around the HTML string
    res.send(`
        <html style="height:100%; width:100%;">
            <body style="margin:0; padding:0; background-color: #000000; height : 100%; width:100%; color:white;">
                <h1>Ok</h1>
            </body>
        </html>
    `);


});

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});
