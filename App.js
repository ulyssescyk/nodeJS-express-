const express = require('express');
const app = express();

// listen for requests
app.listen(3100);

app.get('/', (req, res) => {
  // res.send('<p>home page</p>');
  res.sendFile('./views/index.html', { root: __dirname });
  // what is action object?
});

app.get('/about', (req, res) => {
  // res.send('<p>about page</p>');
  res.sendFile('./views/about.html', { root: __dirname });

});

app.get('/about-us', (req, res) => {
  // res.send('<p>home page</p>');
  res.redirect('/about');
  // what is action object?
});

// use as a finally complie req with res if a finally reach the function at the end (means miss above paths)
app.use((req, res, next) => {
  res.sendFile('./views/404.html', { root: __dirname });
});