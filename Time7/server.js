
require('dotenv').config();
const express = require('express');
const app = express();


app.use(express.json());


const APP_NAME = process.env.APP_NAME || "EventHub";
const APP_VERSION = process.env.APP_VERSION || "1.0";


app.use((req, res, next) => {
    const dataHora = new Date().toISOString();
    console.log(`[${dataHora}] [REQUISIÇÃO] Método: ${req.method} | Rota: ${req.url}`);
    next();
});


app.get('/health', (req, res) => {
  
    console.log(`[LOG SUCESSO] Healthcheck solicitado na app: ${APP_NAME} (v${APP_VERSION})`);


    return res.status(200).json({
        "status": "ok"
    });
});


app.post('/eventos', (req, res) => {
    try {
        const { nome } = req.body;
        if (!nome) {
            throw new Error("O nome do evento é obrigatório!");
        }


        console.log(`[LOG SUCESSO] Evento "${nome}" criado com sucesso!`);
        return res.status(201).json({ "success": true });
    } catch (erro) {

        console.error(`[LOG ERRO/EXCEÇÃO] Falha: ${erro.message}`);
        return res.status(400).json({ "success": false, "message": erro.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(` Serviço Ativo: ${APP_NAME}`);
    console.log(` Versão: ${APP_VERSION}`);
    console.log(` Servidor independente a rodar na porta ${PORT}`);
    console.log(` Acede a: http://localhost:${PORT}/health`);
    console.log(`=========================================`);
});