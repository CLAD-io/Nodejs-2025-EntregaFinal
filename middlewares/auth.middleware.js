import jwt from 'jsonwebtoken'

export const auth = (req, res, next) =>{
    const token = req.headers['authorization']?.split(" ")[1]
    console.log(token)
    if(!token){
       return res.status(401).json({error:"No autorizado"})
    } 

//VERIFICO SI EL TOKEN ES CORRECTO SINO RESTORNO UN 403
        jwt.verify(token, process.env.LLAVE, (error)=>{
            if (error) { return res.sendStatus(403) }
            next();
        } )
    }