const book = require('../models/bookModel')

const Stripe = require('stripe')(process.env.stripeKey);

//add book :POST
exports.addBooks = async (req, res) => {

    console.log("inside addbooks");

    console.log(req.body);
    console.log(req.files);

    const { title, author, noofpages, imageUrl, price, dprice, abstract, publisher, language, isbn, category } = req.body
    const userMail = req.payload

    const uploadedImages = []

    req.files.map(item => uploadedImages.push(item.filename))

    console.log(title, author, noofpages, imageUrl, price, dprice, abstract, publisher, language, isbn, category, userMail, uploadedImages);

    const existingBook = await book.findOne({ title, userMail })
    if (existingBook) {

        res.status(401).json({ message: "Book already existing..." })
    }
    else {
        const newBook = book({
            title, author, noofpages, imageUrl, price, dprice, abstract, publisher, language, isbn, category, userMail, uploadedImages

        })
        await newBook.save()
        res.status(200).json({ message: "Book added successfully", newBook })
    }

}

//view book :GET

exports.viewBooks = async (req, res) => {


    console.log('inside try view book');

    console.log(req.query);

    searchKey = req.query.search

    try {

        // regex and casesensitive

        const query =
        {
            title: {
                $regex: searchKey,
                $options: 'i'

            }

        }



        const viewBook = await book.find(query)
        res.status(200).json({ message: "All books fetched.", viewBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })


    }


}

//view Home books
exports.viewLandingBooks = async (req, res) => {

    console.log('inside try view limit book');


    try {

        const viewBook = await book.find().sort({ _id: -1 }).limit(4)
        res.status(200).json({ message: "All books fetched.", viewBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })


    }


}

//get a book

exports.getABook = async (req, res) => {

    console.log('inside try get a book book');

    const { id } = req.params


    try {

        const aBook = await book.findOne({ _id: id })
        res.status(200).json({ message: "A book fetched.", aBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })


    }


}

//get all books

exports.getAllBooks = async (req, res) => {

    console.log('inside get all books ');
    try {

        const aBook = await book.find()
        res.status(200).json({ message: " book fetched.", aBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })


    }


}
//delete a book :admin side

exports.deleteABook = async (req, res) => {

    console.log('inside delete a  book book');

    const { id } = req.params

    try {

        const aBook = await book.deleteOne({ _id: id })
        res.status(200).json({ message: "A book deleted successfully.", aBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })

    }

}

//approve a book :admin side

exports.approveBook = async (req, res) => {

    console.log('inside approve a  book');

    const { id } = req.params

    try {

        const aBook = await book.findById({ _id: id })
        console.log(aBook);

        if (!aBook) {
            res.status(404).json({ message: "Book not found ", err })

        }
        aBook.status = 'Approved'
        aBook.save()
        res.status(200).json({ message: "A book updated.", aBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })

    }

}

//Reject a book :admin side

exports.rejectBook = async (req, res) => {

    console.log('inside Reject a  book');

    const { id } = req.params

    try {

        const aBook = await book.findById({ _id: id })
        console.log(aBook);

        if (!aBook) {
            res.status(404).json({ message: "Book not found ", err })

        }
        aBook.status = 'Rejected'
        aBook.save()
        res.status(200).json({ message: "A book updated.", aBook })

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })

    }

}

//make payment
exports.makePayment = async (req, res) => {

    console.log('inside payment');
    const email = req.payload

    const { bookDetails } = req.body

    try {

        const bookPayment = await book.findByIdAndUpdate(bookDetails.id, {

            title: bookDetails.title,
            author: bookDetails.author,
            noofpages: bookDetails.noofpages,
            imageUrl: bookDetails.imageUrl,
            price: bookDetails.price,
            dprice: bookDetails.dprice,
            abstract: bookDetails.abstract,
            publisher: bookDetails.publisher,
            language: bookDetails.language,
            isbn: bookDetails.isbn,
            category: bookDetails.category,
            userMail: bookDetails.userMail,
            uploadedImages: bookDetails.uploadedImages,
            status: "Sold",
            brought: email

        }, { new: true })

        const line_items = [
            {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: bookDetails.title,
                        description: `${bookDetails.author} | ${bookDetails.publisher} `,
                        images: [bookDetails.imageUrl],
                        metadata: {
                            title: bookDetails.title,
                            author: bookDetails.author,
                            noofpages: bookDetails.noofpages,
                            imageUrl: bookDetails.imageUrl,
                            price: bookDetails.price,
                            dprice: bookDetails.dprice,
                            abstract: bookDetails.abstract,
                            publisher: bookDetails.publisher,
                            language: bookDetails.language,
                            isbn: bookDetails.isbn,
                            category: bookDetails.category,
                            uploadedImages: bookDetails.uploadedImages,
                            status: "Sold",
                            userMail: bookDetails.userMail,
                            brought: email,
                        },
                    },
                    unit_amount: Math.round(Number(bookDetails.dprice) * 100),
                },
                quantity: 1,
            },
        ];
        const session = await Stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            success_url: "https://bookstore-frontend-14tu-eta.vercel.app//payment-success",
            cancel_url: "https://bookstore-frontend-14tu-eta.vercel.app//payment-error",
            line_items,
            mode: "payment",
        });
        console.log(session)


        res.status(200).json({ message: "Payment Success." ,session})

    }
    catch (err) {

        res.status(500).json({ message: "Server Error", err })

    }

}
