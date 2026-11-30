import express from 'express';
import { config } from './config/config.js';
import { makeContainer } from './container/container.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use(makeContainer());
app.use(notFound);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Servidor escuchando en http://localhost:${config.port}`);
});