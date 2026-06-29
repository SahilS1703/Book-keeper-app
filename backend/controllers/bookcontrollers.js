const Book = require("../models/book");

const getbook = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addbook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const deleteBook = async (req, res) => {
    try {
        const Book = require("../models/book");

        const deleted = await Book.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updatebook = async (req,res) => {
    try{
        const book = require("../models/book");
        const updated = await book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        if(!updated){
            return res.status.json({
                message:"book not found"
            })
        }
        res.json(updated);
    } catch(error){
        res.status(500).json({message : error.message});
    }
}

module.exports = { addbook, getbook,deleteBook,updatebook};
