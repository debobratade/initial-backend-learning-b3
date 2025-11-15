const express = require('express')
const router = express.Router()

const cretaeData  = require('../controller/createData')
const getData = require('../controller/getData')
const deleteData  = require('../controller/deleteData')
const updateDataById = require('../controller/updateData')







//api endopint
router.post('/createdata', cretaeData.cretaeData)
router.get('/getdata', getData.getData)
router.patch('/updatedata/:id', updateDataById.updateDataById)
router.delete('/deletedata/:id', deleteData.deleteData)





module.exports = router