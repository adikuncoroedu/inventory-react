const itemRoute = require('express').Router()
const ItemController = require('../controllers/ItemControllers')

itemRoute.get('/', ItemController.getItems);
itemRoute.post('/', ItemController.add);
itemRoute.delete('/:id', ItemController.delete);
itemRoute.put('/:id', ItemController.update);

module.exports = itemRoute;
