const con = require('../config/db');

const cadastrar = async ({ usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana }) => {
    const [resultado] = await con.query(
        "INSERT INTO usoia (usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana) VALUES (?, ?, ?, ?, ?, ?, ?);",
        [usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco || 'Medio', revisaoHumana || 0]
    );
    return { id: resultado.insertId, usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana };
};

const listar = async () => {
    const [resultado] = await con.query(
        `SELECT o.id, o.usuarioId, u.nome AS nomeUsuario, o.sistema, o.tipo, o.finalidade, o.tecnologia, o.nivelRisco, o.revisaoHumana
         FROM usoia o 
         INNER JOIN usuario u ON o.usuarioId = u.id;`
    );
    return resultado;
};

const alterar = async (dados, id) => {
    const [resultado] = await con.query(
        "UPDATE usoia SET ? WHERE id = ?",
        [dados, id]
    );
    return resultado;
};

const excluir = async (id) => {
    const [resultado] = await con.query(
        "DELETE FROM usoia WHERE id = ?",
        [id]
    );
    return resultado;
};

module.exports = { cadastrar, listar, alterar, excluir };
