import Usuario from "../models/Usuario.js";

export const adicionar = async (req, res) =>{
    try{
        const {nome, email, idade} = req.body;

        const usuario = await Usuario.create({
            nome, 
            email, 
            idade
        });

        res.status(201).json(usuario);

    }catch(erro){
        res.status(500).json({
            message: 'Erro ao cadastrar usuário',
            erro: erro.message
        });
    }
};