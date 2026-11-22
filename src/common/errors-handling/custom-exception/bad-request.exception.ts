 import { BaseCustomException } from "./base-custome-exception.js";
 
 export class BadRequestException extends BaseCustomException {
     status = 400;
     constructor(message: string) {
         super(message);
     }
 }