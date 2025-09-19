const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let messages = [];
let nextId = 1;

app.post('/send', (req, res) => {
    const message = {
        id: nextId++,
        ...req.body,
        timestamp: Date.now()
    };
    messages.push(message);
    
    if (messages.length > 1000) {
        messages = messages.slice(-1000);
    }
    
    res.json({success: true, id: message.id});
});

app.get('/messages', (req, res) => {
    const after = parseInt(req.query.after) || 0;
    const filteredMessages = messages.filter(msg => msg.id > after);
    res.json({messages: filteredMessages});
});

app.listen(3000, () => {
    console.log('Chat server running on port 3000');
});
