// Importa módulos necessários
var createError = require('http-errors'); // Cria erros HTTP (como 404 ou 500)
var express = require('express');         // Framework principal do servidor
var path = require('path');               // Manipula caminhos de diretórios e arquivos
var cookieParser = require('cookie-parser'); // Faz o parse de cookies nas requisições
var logger = require('morgan');           // Faz log das requisições HTTP no console

// Importa arquivos de rotas
var indexRouter = require('./routes/index'); // Rotas da raiz "/"
var usersRouter = require('./routes/users'); // Rotas "/users"
var coolRouter = require('./routes/cool');
const catalogRouter = require("./routes/catalog");


// Cria a aplicação Express
var app = express();

// Configura o mecanismo de visualização (template engine)
app.set('views', path.join(__dirname, 'views')); // Define o diretório das views
app.set('view engine', 'pug');                   // Define o Pug como template engine

// Middlewares da aplicação
app.use(logger('dev'));                          // Exibe logs das requisições
app.use(express.json());                         // Permite receber JSON no corpo da requisição
app.use(express.urlencoded({ extended: false })); // Permite receber dados de formulários
app.use(cookieParser());                         // Habilita leitura e uso de cookies
app.use(express.static(path.join(__dirname, 'public'))); // Serve arquivos estáticos (CSS, JS, imagens, etc.)

// Define as rotas principais
app.use('/', indexRouter);      // Usa o roteador da raiz "/"
app.use('/users', usersRouter); // Usa o roteador de "/users"
app.use('/users/cool', coolRouter);
app.use("/catalog", catalogRouter);

// Captura erro 404 (rota não encontrada)
app.use(function (req, res, next) {
  next(createError(404)); // Cria e envia erro 404 para o middleware de erro
});

// Middleware de tratamento de erros
app.use(function (err, req, res, next) {
  // Define variáveis locais de erro (mostra detalhes apenas no modo dev)
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Define o status HTTP e renderiza a página de erro
  res.status(err.status || 500);
  res.render('error');
});


// Exporta a aplicação para ser usada em outro arquivo (geralmente bin/www)
module.exports = app;