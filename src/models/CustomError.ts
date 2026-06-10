export class APIError extends Error {
    constructor(message: string){
        super(message);
        this.name = "APIErro";
    }
}

export class LocalBoxError extends Error{
    constructor(message: string){
        super(message);
        this.name = "LocalBoxError";
    }
}