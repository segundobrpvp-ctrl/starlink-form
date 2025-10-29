const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Rota para receber o formulário
app.post('/avaliacao', async (req, res) => {
  const { Nome, Nota, Comentario } = req.body;

  // Configuração do transporte de e-mail
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'segundobrpvp@gmail.com',       // substitua pelo seu e-mail
      pass: 'wiyd wucc cuyk cjzj'  // substitua pela senha ou senha de app
    }
  });

  const mailOptions = {
    from: 'SEU_EMAIL@gmail.com',
    to: 'segundobrpvp@gmail.com',
    subject: 'Nova Avaliação Recebida',
    text: `Nome: ${Nome}\nNota: ${Nota}\nComentário: ${Comentario || 'Nenhum'}`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send('Avaliação enviada com sucesso!');
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao enviar avaliação.');
  }
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});



