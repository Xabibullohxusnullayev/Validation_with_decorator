// --- Property decorator: string uzunligini tekshiradi ---

// paramterlarnini oladi va propertyga qo'yiladi
export function MinLength(length: number){
    return function(target: any, propertyKey: string){
        let value: string = '';

        const getter = () => value;
        const setter = (newVal: string)=>{
            if(newVal.length < length){
                throw new Error(`${propertyKey} uzunligi ${length} dan kam bo'lmasligi kerak`);
            }
            value = newVal
        }
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true, // bu - bizada propertylarni ko'rish kuzatish uchun
            configurable: true // bu - propertyni o'chirish yoki qayta aniqlash uchun
        })
    }
}

// method decorator: methodni chaqirilganda log chiqaradi
export function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor){
    const originalMethod = descriptor.value;

    descriptor.value = function(...args: any[]){
        console.log(`Method ${propertyKey} chaqirildi. Argumentlar: ${JSON.stringify(args)}`);
        return originalMethod.apply(this, args);
    }

    return descriptor;
}
