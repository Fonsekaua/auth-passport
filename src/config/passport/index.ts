import passport from "passport";
import {BasicStrategy} from "passport-http";
import { findUserByUnique } from "../../models/index.js";
import { Strategy as JWT,ExtractJwt } from "passport-jwt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();


const notAuthJson = {status: 401, message: "Não autorizado"};
const secretjwt = process.env.JWT_SECRET
const createToken = (data: object) => jwt.sign(data,secretjwt as string); 

//Exemplo de configuração de uma estratégia local usando email e senha base64
passport.use(new BasicStrategy(async ( email, password, done)=> {
    ;
    if(email && password) {
        //Aqui você pode implementar a lógica para verificar o usuário no banco de dados
        const user = await findUserByUnique({email,password});
        if(user) {
            return done(null, user);
        }
    }
    return done(notAuthJson, false);
}))


const options = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: secretjwt as string
}
//Exemplo de configuração de uma estratégia JWT
passport.use(new JWT(options, async (payload, done) => {
    const user = await findUserByUnique({email: payload.email, password: payload.password});
    if(user) {
        
        return done(null, user);
    }else {
        return done(notAuthJson, false);
    }

}))
export {
    createToken,
    passport
} ;


