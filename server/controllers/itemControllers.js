const {item} = require('../models');

class ItemController{
    static getItems(req, res){
        //logika untuk mengambil data item akan ditulis disini
        //tambahkan kodingan ini
        item.findAll()
            .then(items=>{
                res.json(items);
        })
            .catch(err =>{
                res.json(err);
        });
    }

    static add(req,res){
        //logika untuk menambah data item akan ditulis disini
        //tambahkan kodingan ini
        const { name, type, price, stock} = req.body;
        item.create({
            name, type,price, stock
        })
            .then(result => {
                res.json(result);
        })
            .catch(err => {
                res.json(err);
        });
    }

    static delete(req, res){
        //logika untuk menghapus data item akan ditulis disini
        //tambahkan kodingan ini
        const id = +req.params.id;

        item.destroy({
            where:{
                id
            }
        })
            .then(result => {
                res.json(result);
        })
            .catch(err => {
                res.json(err);
        });
    }

    static update(req, res){
        //logika untuk mengupdate data item akan ditulis disini
        //tambahkan kodingan ini
        const id = +req.params.id;
        const {name, type, price, stock} = req.body;

        item.update({
            name, type,price,stock
        }, {
            where :{
                id
            }
        })
            .then(result => {
                res.json(result);
        })
            .catch(err => {
                res.json(err);
        });
    }
}

module.exports = ItemController;
