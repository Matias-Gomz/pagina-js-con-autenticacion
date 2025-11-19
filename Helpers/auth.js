import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = "your_jwt_secret_key";

// Encriptar contraseña
export async function hashPass(pass) {
  return await bcrypt.hash(pass, 10);
}

// Comparar contraseña para verificar paso anterior
export async function comparePass(pass, hashedPass) {
    return await bcrypt.compare(pass, hashedPass);
    
}

// Generar token JWT
export function genToken(user){
    return jwt.sign(
        {id: user.id, name: user.name},

         SECRET,
        {expiresIn: '4h'});

}