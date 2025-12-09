import { Router } from 'express';

const messages = [
    {
        text: 'Hi there!',
        user: 'Louis',
        added: new Date()
    },
    {
        text: 'Hello World!',
        user: 'Hugo',
        added: new Date()
    }
];

const indexRouter = Router();

indexRouter.get('/', (req, res) => {
    res.render('index', { messages: messages });
});

export {messages, indexRouter};