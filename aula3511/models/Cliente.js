import { DataTypes, Model } from 'sequelize';
import conexao from '../config/database.js';

const Cliente = conexao.define('Cliente', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: 'O nome não pode ser vazio' }
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: { msg: 'O email não pode ser vazio' },
            isEmail: { msg: 'O email deve ser válido' }
        }
    },
    telefone: {
        type: DataTypes.STRING
    },
    cpf: {
        type: DataTypes.STRING
    }
}, {
    tableName: 'clientes'
});

export default Cliente;