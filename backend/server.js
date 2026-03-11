const express = require("express");
const cors = require("cors");
const Joi = require("joi"); // 
const app = express();

app.use(cors());
app.use(express.json());

const JSON_SERVER_URL = "http://localhost:3000/quotes";

// Verificăm dacă id-ul din PUT și DELETE este un număr valid 
const validateId = (req, res, next) => {
    if (isNaN(req.params.id)) {
        return res.status(400).json({ error: "Invalid ID format" }); // 
    }
    next(); // 
};

// Schema Joi pentru validarea citatelor 
const quoteSchema = Joi.object({
    author: Joi.string().min(2).required(), // 
    quote: Joi.string().min(5).required()   // 
});

// API route placeholder
app.get("/", (req, res) => {
    res.send("Printing Quotes API is running..."); // 
});

// Extragem citatele
app.get("/api/quotes", async (req, res) => {
    try {
        const response = await fetch(JSON_SERVER_URL);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error("Error fetching quotes:", error);
        res.status(500).json({ error: "Failed to fetch quotes" });
    }
});

// Adaugă un nou citat cu VALIDARE 
app.post("/api/quotes", async (req, res) => {
    const { error } = quoteSchema.validate(req.body); // 
    if (error) {
        return res.status(400).json({ error: error.details[0].message }); // 
    }

    try {
        const response = await fetch(JSON_SERVER_URL);
        const quotes = await response.json();
        const newId = quotes.length > 0 ? Math.max(...quotes.map(q => Number(q.id))) + 1 : 1;
        const newQuote = { id: newId.toString(), ...req.body };

        const postResponse = await fetch(JSON_SERVER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newQuote),
        });

        const data = await postResponse.json();
        res.status(postResponse.status).json(data);
    } catch (error) {
        res.status(500).json({ error: "Failed to add quote" });
    }
});

// Actualizăm un citat 
app.put("/api/quotes/:id", validateId, async (req, res) => {
    const { error } = quoteSchema.validate(req.body); // 
    if (error) {
        return res.status(400).json({ error: error.details[0].message }); // 
    }

    try {
        const quoteId = req.params.id;
        const updatedQuote = { id: quoteId, ...req.body };
        const response = await fetch(`${JSON_SERVER_URL}/${quoteId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedQuote),
        });

        if (!response.ok) {
            return res.status(404).json({ error: "Quote not found" }); // 
        }

        const data = await response.json();
        res.json({ id: data.id, author: data.author, quote: data.quote });
    } catch (error) {
        res.status(500).json({ error: "Failed to update quote" });
    }
});

// Ștergem un citat 
app.delete("/api/quotes/:id", validateId, async (req, res) => {
    try {
        const quoteId = req.params.id;
        const response = await fetch(`${JSON_SERVER_URL}/${quoteId}`, { method: "DELETE" });

        if (!response.ok) {
            return res.status(404).json({ error: "Quote not found" }); // 
        }
        res.status(200).json({ message: "Quote deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete quote" });
    }
});

const port = 5000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));