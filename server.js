const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 3000 });

let peers = [];

wss.on('connection', ws => {
    peers.push(ws);
    console.log('New peer connected');

    ws.on('message', message => {
        // जब कोई peer message भेजे, बाकी peers को forward करें
        peers.forEach(peer => {
            if (peer !== ws && peer.readyState === WebSocket.OPEN) {
                peer.send(message);
            }
        });
    });

    ws.on('close', () => {
        peers = peers.filter(peer => peer !== ws);
        console.log('Peer disconnected');
    });
});

console.log('WebSocket signaling server running on ws://localhost:3000');