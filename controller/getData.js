const users = require("../assets/data")

const getData = async function (req, res) {

    try{
          
        return res.status(200).json({message:"Data fetched successfully!", data:users})

    }catch(error){
        console.log(error)
        return res.status(500).json({error:error})
    }
}

module.exports.getData=getData