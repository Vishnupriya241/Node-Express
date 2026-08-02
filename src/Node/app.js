const exp = require('express');
const app = exp();
const path = require('path');
const morgan = require('morgan');
app.listen(3000);

app.use(morgan('dev'));

app.get('/', (req, res) => {
    // res.status(200).send('<h1>Hello, World!</h1>');
    res.sendFile(path.join(__dirname, 'exampleDir', 'index.html'));
});


app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'exampleDir', 'about.html'));
});


app.get('/join', (req, res) => {
    res.sendFile(path.join(__dirname, 'exampleDir', 'join.html'));
});

app.get('/index', (req, res) => {
    res.redirect('/');
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'exampleDir', 'notFound.html'));
});