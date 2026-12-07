import { BaseCustomException } from "./base-custome-exception.js";

export class NotFoundException extends BaseCustomException {
    status = 404;
    constructor(message: string) {
        super(message);
    }
}