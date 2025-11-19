const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const cors = require('cors');
const helmet = require('helmet');
const ejs = require('ejs');

//middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(express.static('public'));
app.set("view engine", "ejs");



app.get('/', (req, res) => {res.render('index');});
app.get('/about', (req, res) => {res.render('about');});
app.get('/projects', (req, res) => {res.render("projects");});
app.get('/contact', (req, res) => {res.render('contact');});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
