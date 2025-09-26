// Archivo: cocreobot.js
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

// Token y número de WhatsApp Business
const token = 'TU_TOKEN_DE_ACCESO';
const phoneNumberId = 'TU_PHONE_NUMBER_ID';

app.post('/webhook', async (req, res) => {
  const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (!message) return res.sendStatus(200);

  const from = message.from;
  const text = message.text?.body.toLowerCase();

  let response = '';

  if (text.includes('hola')) {
    response = '¡Hola! 👋 Bienvenido a COPECREO. ¿Querés asociarte, recibir fichas o conocer nuestros valores institucionales?';
  } else if (text.includes('fichas')) {
    response = 'Aquí están nuestras fichas institucionales 📄: https://tusitio.com/fichas';
  } else if (text.includes('requisitos')) {
    response = 'Estos son los requisitos para asociarte 🤝: https://tusitio.com/requisitos';
  } else if (text.includes('contacto')) {
    response = 'Podés escribirnos a contacto@copecreo.gt o visitar https://tusitio.com/contacto';
  } else {
    response = 'COCREOBOT está para ayudarte. Escribí "fichas", "requisitos" o "contacto" para comenzar.';
  }

  await axios.post(`https://graph.facebook.com/v17.0/${phoneNumberId}/messages`, {
    messaging_product: 'whatsapp',
    to: from,
    text: { body: response }
  }, {
    headers: { Authorization: `Bearer ${token}` }
  });

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log('COCREOBOT está activo en el puerto 3000 🚀');
});