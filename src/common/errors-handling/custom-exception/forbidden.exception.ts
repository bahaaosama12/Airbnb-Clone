import { BaseCustomException } from "./base-custome-exception.js";

export class ForbiddenException extends BaseCustomException {
    status = 403;
    constructor(message: string) {
        super(message);
    }
}