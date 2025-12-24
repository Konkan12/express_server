// higher order function  rturn korba function ka
import jwt from "jsonwebtoken"
import { NextFunction, Request ,Response} from "express";
import config from "../config";


const auth = () =>{
    return async ( req : Request, res : Response ,next : NextFunction) => {
         try{

            const decoded = jwt.verify(req.headers.authorization as string, config.jwt_Secret as string) as jwt.JwtPayload;
         }catch(err:any){
            res.status(500).json({
                success :false,
                message : err.message,

            })
         }
    }
}


export default auth