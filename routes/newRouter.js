import { Router } from 'express';
import { messages } from './indexRouter.js';

const newRouter = Router();

newRouter.get('/', (req, res) => {
    res.render('form', {});
});

newRouter.post('/', (req, res) => {
    messages.push({
        text: req.body.message,
        user: req.body.author,
        added: new Date()
    });
    res.redirect('/');
})

export default newRouter;