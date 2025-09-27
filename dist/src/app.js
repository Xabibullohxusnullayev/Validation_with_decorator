"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("./user");
try {
    const user1 = new user_1.User("AliOy", "password123");
    user1.login();
    const user2 = new user_1.User("Al", "pas");
    user2.login();
}
catch (error) {
    console.error("Xatolik sababi: ", error);
}
