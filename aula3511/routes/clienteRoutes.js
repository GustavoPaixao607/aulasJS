import express from 'express';

import {
    adicionar,
    listar,
    buscarPorId,
    atualizar,
    excluir
} from '../controllers/clienteController.js';

const rotas = express.Router();

rotas.post('/add', adicionar);
rotas.get('/', listar);
rotas.get('/:id', buscarPorId);
rotas.put('/:id', atualizar);
rotas.delete('/:id', excluir);

export default rotas;