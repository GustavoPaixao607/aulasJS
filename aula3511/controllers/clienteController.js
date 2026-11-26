import Cliente from '../models/Cliente.js';

export const adicionar = async (req, res) => {
    try {
        const { nome, email, telefone, cpf } = req.body;

        if (!nome || !email) {
            return res.status(400).json({ 
                message: 'Nome e email são obrigatórios' 
            }); 
        }

        const cliente = await Cliente.create({ nome, email, telefone, cpf });

        res.status(201).json(cliente);
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao adicionar cliente',
            error: error.message
        });
    }
};

export const listar = async (req, res) => {
    try {
        const clientes = await Cliente.findAll();
        res.status(200).json(clientes);
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao listar clientes',
            error: error.message
        });
    }
};

export const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const cliente = await Cliente.findByPk(id);

        if (!cliente) {
            return res.status(404).json({
                message: 'Cliente não encontrado'
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar cliente',
            error: error.message
        });
    }
};

export const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email, telefone, cpf } = req.body;

        const cliente = await Cliente.findByPk(id);

        if (!cliente) {
            return res.status(404).json({
                message: 'Cliente não encontrado'
            });
        }

        const dados = {};
        if (nome !== undefined) dados.nome = nome;
        if (email !== undefined) dados.email = email;
        if (telefone !== undefined) dados.telefone = telefone;
        if (cpf !== undefined) dados.cpf = cpf;

        await cliente.update(dados);

        res.status(200).json(cliente);
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao atualizar cliente',
            error: error.message
        });
    }
};

export const excluir = async (req, res) => {
    try {
        const { id } = req.params;
        const cliente = await Cliente.findByPk(id);

        if (!cliente) {
            return res.status(404).json({ message: 'Cliente não encontrado' });
        }

        await cliente.destroy();

        res.status(200).json({ message: 'Cliente excluído com sucesso' });
    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao excluir cliente',
            erro: erro.message
        });
    }
};