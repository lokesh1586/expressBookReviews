const express = require("express");
const axios = require("axios");
const books = require("./booksdb.js");
const users = require("./auth_users.js").users;

const public_users = express.Router();

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    if (users.some(user => user.username === username)) {
        return res.status(409).json({
            message: "User already exists"
        });
    }

    users.push({ username, password });

    return res.status(200).json({
        message: "User successfully registered. Now you can login"
    });
});

// Task 1: Get all books
public_users.get("/", (req, res) => {
    res.status(200).json(books);
});

// Task 2: Get book by ISBN
public_users.get("/isbn/:isbn", (req, res) => {
    const book = books[req.params.isbn];

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.status(200).json(book);
});

// Task 3: Get books by author
public_users.get("/author/:author", (req, res) => {
    const result = Object.values(books).filter(
        book => book.author.toLowerCase() ===
        req.params.author.toLowerCase()
    );

    res.status(200).json(result);
});

// Task 4: Get books by title
public_users.get("/title/:title", (req, res) => {
    const result = Object.values(books).filter(
        book => book.title.toLowerCase() ===
        req.params.title.toLowerCase()
    );

    res.status(200).json(result);
});

// Task 5: Get book review
public_users.get("/review/:isbn", (req, res) => {
    const book = books[req.params.isbn];

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.status(200).json(book.reviews);
});

const BASE_URL = "http://localhost:5000";

// Task 10: Get all books using async/await
async function getAllBooks() {
    const response = await axios.get(BASE_URL + "/");
    return response.data;
}

// Task 11: Search by ISBN using Axios
async function getBookByISBN(isbn) {
    const response = await axios.get(
        BASE_URL + "/isbn/" + encodeURIComponent(isbn)
    );
    return response.data;
}

// Task 12: Search by author using Axios
async function getBooksByAuthor(author) {
    const response = await axios.get(
        BASE_URL + "/author/" + encodeURIComponent(author)
    );
    return response.data;
}

// Task 13: Search by title using Axios
async function getBooksByTitle(title) {
    const response = await axios.get(
        BASE_URL + "/title/" + encodeURIComponent(title)
    );
    return response.data;
}

module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
