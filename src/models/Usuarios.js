import { collection, getDocs, doc, getDoc, addDoc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase.js";


//REFERENCIA A LA COLECCION USUARIOS (EN LA BASE DE DATOS)
const usuariosCollection = collection(db, "usuarios")


//FUNCION PARA CREAR UN USUARIO

export const obtenerUsuarios = async () => {
  try {
    const snapshot = await getDocs(usuariosCollection);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error(error);
  }
};


//FUNCION PARA CREAR UN USUARIO POR ID

export const obtenerUsuarioById = async (id) => {
    try {
        const usuarioRef = doc(usuariosCollection, id);
        const snapshot = await getDoc(usuarioRef);
        return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
    } catch (error) {
        console.error(error);
    }

}


//FUNCION PARA CREAR UN USUARIO

export const crearUsuario = async (data) => {
  try {
    const docRef = await addDoc(usuariosCollection, data);
    return { id: docRef.id, ...data };
  } catch (error) {
    console.error(error);
  }
};


//FUNCION PARA ELIMINAR UN USUARIO

export const eliminarUsuario = async (id) => {
  try {
    const usuarioReferencia = doc(usuariosCollection, id);
    const snapshot = await getDoc(usuarioReferencia);

    if (!snapshot.exists()) {
      return false;
    }

    await deleteDoc(usuarioReferencia);
    return true;
  } catch (error) {
    console.error(error);
  }
};


//FUNCION PARA ACTUALIZAR A INFORMACION DE ALGUN USUARIO EXISTENTE

export const actualizarUsuario = async (id, infoUsuario) => {
  console.log(id, infoUsuario);
  try {
    const usuarioRef = doc(usuariosCollection, id);
    const snapshot = await getDoc(usuarioRef);

    if (!snapshot.exists()) {
      return false;
    }

    await updateDoc(usuarioRef, infoUsuario);
    return { id, ...infoUsuario };
  } catch (error) {
    console.error(error);
  }
};
