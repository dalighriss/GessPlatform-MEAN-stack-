const express=require('express')
const router=express.Router()


const livreComptabiliteModel=require('../model/livre_comptabiliteModel')

router.post('/ajout', async (req,res)=>{
    try {
        const livreComptabilite=new livreComptabiliteModel(req.body)
        newlivreComptabilite = await livreComptabilite.save()
        console.log(livreComptabilite)
        res.status(201).send(newlivreComptabilite)
    } catch (error) {
        res.status(400).send(error)
    }
})

router.get('/afficher', async (req,res)=>{
    try {
        const livreComptabilite=await livreComptabiliteModel.find()
        res.status(200).send(livreComptabilite)
    } catch (error) {
        res.status  (500).send(error)
    }
})

module.exports=router

