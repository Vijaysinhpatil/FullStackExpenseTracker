// const express = require('express')
// const Expense = require('../models/expense')
// const router = express.Router()

// router.get('/' , async (req , res) => {
   
//       // displaying all expense data at once
//       try{
//         const expense = await Expense.find()
//         res.json(expense)
//       }
//       catch(err){
//         return res.status(400).json({
//             error : "Getting Error While Displaying Data at Once"
//         })
//       }
// })


// //post new expense and save them
// router.post('/' , async(req , res) => {

//     const {description , amount , category} = req.body;
   
//     // creating new Expense Data
//     try{
//         const NewData = new Expense({
//             description : description,
//             amount : amount,
//             category : category,
//         })
//          await NewData.save()
//          res.status(200).json(NewData)
//     }
//     catch(err){
//         res.status(400).json({
//             error : "Getting Error While saving data"
//         })
//     }
// })

// //DELETE Expense
// router.delete("/:id" , async(req,res) => {

//    try{

//     const deltedExpense = await Expense.findByIdAndDelete(req.params.id)

//     if(!deltedExpense)
//     {
//         return res.status(400).json({
//             error : "Expense Data is not found"
//         })
//     }

//     res.status(200).json({
//         success : "Expense Data is deleted Successfully"
//     })
//    }
//    catch(err){
//      return res.status(404).json({
//         error : "Failed To deleted Expense Data"
//      })
//    }
// })

// module.exports = router;

import express from 'express'
const router = express.Router()
import Expense from '../models/expense.js'

router.get('/' , async (req , res) => {

    try {
         const expense = await Expense.find()

         if(!expense)
         {
            return res.status(400).json({
                error : "Expense Data is not Found"
            })
         }

         res.json({
          success : "Data Fetched SuccessFully",
          expense : expense,
         })
    }
    catch(err) {
        
        return res.status(400).json({
            error : "Something Went Wrong",
        })
    }
})

router.post('/' , async(req , res) => {

       console.log('POST request received');
    console.log('Request body:', req.body);


    const {description , amount , category} = req.body;

         // Add basic validation
    if (!description || !amount || !category) {
        return res.status(400).json({
            error: "Description, amount, and category are required"
        })
    }


    try {
        
        const NewData = new Expense({
             description : description,
             amount : amount ,
             category : category
        })
        await NewData.save()
        // If we didnot send any responce then it can cause for apiTesting tool hang
       res.status(200).json({
            success : "Data Saved SuccessFully",
            SavedData : NewData,
        })
    }
    catch(err) {
        if(err)
        {
            return res.status(400).json({
                error : "An Error Is Been Occured",
            })
        }
    }
})

router.delete('/:id' , async(req , res) => {

   try
   {
       const deletedData = await Expense.findByIdAndDelete(req.params.id)

    if(!deletedData)
    {
        return res.status(400).json({
            error : "Data is not Deleted Properly"
        })
    }

    res.status(200).json({
        success : "Data is Deleted",
        deletedData : deletedData
    })
   }
   catch(err)
   {
    if(err)
    {
        return res.status(500).json({
            error : "An Error Is Been Occured"
        })
    }
   }
})

export default router;