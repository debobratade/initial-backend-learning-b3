const users = require("../assets/data")


const cretaeData = async function (req, res) {

    let userName = null
    let userAge = null

    console.log(req.body)

    // Required field validation
    if (req.body.name) {
        userName = req.body.name
    } else {
        return res.status(400).json({ message: "Name is missing!" })
    }

    // Data type validation
    if (req.body.age && typeof (req.body.age) == "number") {
        userAge = req.body.age
    } else {
        return res.status(400).json({ message: "Age is missing or the age is not a number!" })
    }

    const newUser = {
        id: users.length + 1,
        name: userName,
        age: req.body.age
    }

    users.push(newUser)

    return res.status(201).json({ message: 'User created successfully', user: users })
}


module.exports.cretaeData = cretaeData