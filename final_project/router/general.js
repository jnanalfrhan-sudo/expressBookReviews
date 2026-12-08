const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

const BASE_URL = 'http://localhost:5000';

public_users.post("/register", (req, res) => {
    return res.status(501).json({ message: "Registration not implemented" });
});

// Get all books
public_users.get('/', async (req, res) => {
    try {
        const response = await axios.get(`${BASE_URL}/`);
        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(404).json({ message: "Books not found", error: error.message });
    }
});

// Get book by ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const response = await axios.get(`${BASE_URL}/`);
        const book = response.data[isbn];

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        return res.status(200).json(book);
    } catch (error) {
        return res.status(404).json({ message: "Book not found", error: error.message });
    }
});

// Get books by author
public_users.get('/author/:author', async (req, res) => {
    try {
        const author = req.params.author;
        const response = await axios.get(`${BASE_URL}/`);
        const result = Object.values(response.data).filter(
            book => book.author.toLowerCase() === author.toLowerCase()
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "Author not found" });
        }

        return res.status(200).json(result);
    } catch (error) {
        return res.status(404).json({ message: "Error retrieving books", error: error.message });
    }
});

// Get books by title
public_users.get('/title/:title', async (req, res) => {
    try {
        const title = req.params.title;
        const response = await axios.get(`${BASE_URL}/`);
        const result = Object.values(response.data).filter(
            book => book.title.toLowerCase() === title.toLowerCase()
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "Title not found" });
        }

        return res.status(200).json(result);
    } catch (error) {
        return res.status(404).json({ message: "Error retrieving books", error: error.message });
    }
});

// Get book review
public_users.get('/review/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const response = await axios.get(`${BASE_URL}/`);
        const book = response.data[isbn];

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        return res.status(200).json(book.reviews);
    } catch (error) {
        return res.status(404).json({ message: "Error retrieving review", error: error.message });
    }
});

module.exports.general = public_users;