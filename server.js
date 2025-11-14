// Import WebSocket library
const WebSocket = require('ws');

//what is websocket?
//WebSocket ek real-time, two-way communication protocol hai jisme client aur server dono ek doosre ko message bhej sakte hain without refreshing the page. 

//Where we use this- chat apps, live notifications, games, stock updates 

// Create WebSocket server at port 8080
const wss = new WebSocket.Server({ port: 8080 });

console.log("✅ WebSocket Server started on ws://localhost:8080");

// Event: When a client connects
wss.on('connection', (ws) => {
  console.log("🎉 New client connected!");

  // Send message to client
  ws.send("Hello from Server 👋");

  // Event: When server receives a message from client
  ws.on('message', (message) => {
    console.log("📩 Received from client:", message.toString());

    // Reply back to client
    ws.send(`Server got your message: ${message}`);
  });

  // Event: When client disconnects
  ws.on('close', () => {
    console.log("❌ Client disconnected");
  });
});

// Test WebSocket Connection
//Use Browser Console or Online Tool 👉 https://www.piesocket.com/websocket-tester

