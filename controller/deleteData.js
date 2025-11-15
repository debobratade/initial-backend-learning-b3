const users = require("../assets/data")


const deleteData = async function (req, res) {

    
    const userId = parseInt(req.params.id)

    console.log("query.params", req.query)

    const user = users.filter(u => u.id !== userId)

    if (!user) {
        return res.status(404).json({ message: "User not found!" })
    }

    return res.status(200).json({ message: "Data deleted!", data: user })

}


module.exports.deleteData = deleteData