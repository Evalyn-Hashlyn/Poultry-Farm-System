require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');

const { Server } = require('socket.io');

const auth = require('./middleware/auth');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const salesRoutes = require('./routes/salesRoutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Secure DB connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log('DB Connected'))
.catch(err=>console.log(err));

// Socket
io.on('connection', (socket) => {
    socket.on('sendMessage', (msg) => {
        io.emit('receiveMessage', msg);
    });
});

app.set('io', io);

// Routes
function safeRequire(path) {
    try {
        const mod = require(path);
        console.log(path, typeof mod);
        return mod;
    } catch (err) {
        console.error('ERROR loading:', path);
        throw err;
    }
}

app.use('/api/auth/register', safeRequire('./routes/authRoutes'));
app.use('/api/auth', safeRequire('./routes/authRoutes'));
app.use('/api/birds', safeRequire('./routes/birdRoutes'));
app.use('/api/eggs', safeRequire('./routes/eggRoutes'));
app.use('/api/feeds', safeRequire('./routes/feedRoutes'));
app.use('/api/mortality', safeRequire('./routes/mortalityRoutes'));
app.use('/api/sales', safeRequire('./routes/salesRoutes'))

// Views
app.get('/register', (req, res) => res.sendFile(__dirname + '/views/register.html'));
app.get('/', (req, res) => res.sendFile(__dirname + '/views/login.html'));
app.get('/birds', (req, res) => res.sendFile(__dirname + '/views/birds.html'));
app.get('/eggs', (req, res) => res.sendFile(__dirname + '/views/eggs.html'));
app.get('/feeds', (req, res) => res.sendFile(__dirname + '/views/feeds.html'));
app.get('/mortality', (req, res) => res.sendFile(__dirname + '/views/mortality.html'));
app.get('/sales', (req, res) => res.sendFile(__dirname + '/views/sales.html'));
app.get('/dashboard', (req,res)=>{
    res.sendFile(
        path.join(__dirname,'views','dashboard.html')
    );
});

server.listen(process.env.PORT || 3000);