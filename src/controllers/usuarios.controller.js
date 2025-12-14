import * as modeloDB from "../models/Usuarios.js"




// FUNCION PARA OBTENER A LOS USUARIOS

export const obtenerUsuarios = async (req, res) => {
  res.json(await modeloDB.obtenerUsuarios());
};


//FUNCION PARA OBTENER USUARIOS POR ID

export const obtenerUsuarioById = async (req, res) => {
  const { id } = req.params;
  const user = await modeloDB.obtenerUsuarioById(id);
  if (!user) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }
  res.json(user);
};


//FUNCION PARA CREAR UN USUARIO

export const crearUsuario = async (req, res) => {
  if (typeof req.body.nombre == undefined) {
    return res.status(422).json({ error: "El nombre es obligatorio" });
  }

  const { nombre, apellido, edad, carrera } = req.body;
  const user = await modeloDB.crearUsuario({ nombre, apellido, edad, carrera });
  res.status(201).json(user);
};


//FUNCION PARA ELIMINAR UN USUARIO

export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  const usuarioBorrado = await modeloDB.eliminarUsuario(id);

  if (!usuarioBorrado) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.json({ message: "Usuario eliminado con exito" });
};


//FUNCION PARA ACTUALIZAR A INFORMACION DE ALGUN USUARIO EXISTENTE

export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, carrera, edad} = req.body;
  const usuarioActualizado = await modeloDB.actualizarUsuario(id, { nombre, apellido, carrera, edad});
  
  if (!usuarioActualizado) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }
  
  res.json(usuarioActualizado);
};