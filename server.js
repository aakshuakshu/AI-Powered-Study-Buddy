const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 8080;
const API_KEY = "YOUR_OPENAI_API_KEY";

app.post("/explain", async (req, res) => {
    const topic = req.body.topic;
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: topic }]
            })
        });

        const data = await response.json();
        res.json({ explanation: data.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ explanation: "Error fetching explanation." });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
