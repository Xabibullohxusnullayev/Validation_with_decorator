"use strict";
// --- Property decorator: string uzunligini tekshiradi ---
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinLength = MinLength;
exports.Log = Log;
// paramterlarnini oladi va propertyga qo'yiladi
function MinLength(length) {
    return function (target, propertyKey) {
        let value = '';
        const getter = () => value;
        const setter = (newVal) => {
            if (newVal.length < length) {
                throw new Error(`${propertyKey} uzunligi ${length} dan kam bo'lmasligi kerak`);
            }
            value = newVal;
        };
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true, // bu - bizada propertylarni ko'rish kuzatish uchun
            configurable: true // bu - propertyni o'chirish yoki qayta aniqlash uchun
        });
    };
}
// method decorator: methodni chaqirilganda log chiqaradi
function Log(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`Method ${propertyKey} chaqirildi. Argumentlar: ${JSON.stringify(args)}`);
        return originalMethod.apply(this, args);
    };
    return descriptor;
}
