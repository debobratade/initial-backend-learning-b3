const users = require("../assets/data")

const updateDataById = async function (req, res) {

    try{

         const userId = parseInt(req.params.id)  // 3

         const user = users.find(u=>u.id === userId)

         if(!user){
            return res.status(404).json({message:'user not found!'})
         }
          
         user.name = req.body.name
         user.age = req.body.age

        return res.status(200).json({message:"Data fetched successfully!", data:users})

    }catch(error){
        console.log(error)
        return res.status(500).json({error:error})
    }
}

module.exports.updateDataById=updateDataById