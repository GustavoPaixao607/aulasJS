import { DataTypes } from "sequelize";
import conexao from '../config/database.js';

const Usuario = conexao.define('Usuario', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

export default Usuario;