import express from "express"
import usuariosRouter from './src/routers/usuarios.router.js'
import "dotenv/config"
import authRouter from './src/routers/auth.router.js'


const app = express();

app.use(express.json());
app.use("/api", authRouter)
app.use("/api", usuariosRouter);
app.use((req, res, next) =>{
    res.status(404).json({error: "Error en la ruta"})
})

const PORT = process.env.PORT ||  5055;

app.listen(PORT, ()=> console.log(`Servidor arriba, puerto: ${PORT}`))