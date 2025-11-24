import express from 'express'
import AuthRouter from '../src/routers/auth.router';

const app = express()
const PORT = 8000

app.use(express.json())
app.use('/api/auth', AuthRouter)

app.use(express.json());
app.listen(PORT, () => console.log("Server running on https://localhost:", PORT))