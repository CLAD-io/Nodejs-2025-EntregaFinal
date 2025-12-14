import jwt from "jsonwebtoken"

export const login = (req, res) => {
  const { mail, pass } = req.body;

  if (mail == "admin@mail.com" && pass == "1234") {
    const token = jwt.sign({ mail }, process.env.LLAVE, {
    expiresIn: "1h",
    });
    return res.json({token})
  }
  res.status(401).json({error: "Credenciales incorrectas"})

};
