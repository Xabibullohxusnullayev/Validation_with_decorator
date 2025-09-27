import { User } from "./user";

try {
    const user1 = new User("AliOy", "password123")
    user1.login()

    // const user2 = new User("Al", "pas")
    // user2.login()
} catch (error) {
    console.error("Xatolik sababi: ",error);
}