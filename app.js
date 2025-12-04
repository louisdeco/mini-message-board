import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import indexRouter from './routes/indexRouter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsPath = path.join(__dirname, "public");

const app = express();

app.use(express.static(assetsPath));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
const PORT = 3000;

app.use('/', indexRouter);

app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Mini Message Board - Listening on port ${PORT}`);
});