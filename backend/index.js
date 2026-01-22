import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser';
import { corsOrigin } from './config/corsOrigin.js';
import router from './routes/root.js';
import { fileURLToPath } from 'node:url'
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json())
app.use(cors(corsOrigin))
app.use(cookieParser())

app.use('/', router)

app.use(express.static('public'))
app.use((req,res) => {
    if(req.accepts('html')) {
        res.sendFile(fileURLToPath(new URL('./views/404.html', import.meta.url)))
    } else if(req.accepts('json')) {
        res.json({ message: 'Page not found'})
    } else {
        res.type('txt').send({ message: 'Page not found'})
    }
})


app.listen(PORT, () => console.log(`Server running on port ${PORT}`))