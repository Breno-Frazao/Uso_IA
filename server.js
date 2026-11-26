const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const usuarioRoutes = require('./src/routes/usuario.router');
const usoiaRoutes = require('./src/routes/usoia.router');

app.use('/usuario', usuarioRoutes);
app.use('/usoia', usoiaRoutes);

app.listen(3000, () => {
    console.log('Servidor online na porta 3000');
});
