const WebSocket = require('ws');
const PORT = process.env.PORT || 3000;
const wss = new WebSocket.Server({ port: PORT });

console.log(`Сервер запущен на порту ${PORT}`);

wss.on('connection', (ws) => {
  console.log('Устройство подключилось!');

  ws.on('message', (message) => {
    console.log(`Сообщение: ${message}`);
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on('close', () => {
    console.log('Устройство отключилось.');
  });
});