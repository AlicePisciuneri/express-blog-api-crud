const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// prova endpoint
app.get('/', (req, res) => {
    res.send('Server attivo!');
});

const menuRouter = require('./routes/menu');
app.use('/api', menuRouter);

// Avvio server
app.listen(PORT, () => {
    console.log(`Server in ascolto su http://localhost:${PORT}`);
});




// app.use('/api', require('./routes/menu'));

