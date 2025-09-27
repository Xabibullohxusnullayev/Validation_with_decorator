import { MinLength, Log } from "./decorators";
// Foydalanuvchi klassi
export class User{
    @MinLength(3) // Ism uchun minimal uzunlik dekoratori
    username: string
    @MinLength(6) // Parol uchun minimal uzunlik dekoratori
    password: string

    constructor(username: string, password: string){
        this.username = username
        this.password = password
    }

    @Log // Kirish metodini loglash dekoratori
    login(){
        console.log(`${this.username} foydalanuvchisi tizimga kirdi.`);
    }
}