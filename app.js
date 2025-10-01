function isObject(value) {
    return value !== null && typeof value == 'object' && value instanceof Object && typeof value !== 'function';
}

function isPlainObject(object) {
    return Object.prototype.toString.call(object) == '[object Object]' && Object.getPrototypeOf(object) == Object.prototype;
}

function isNativeConstructor(object) {
    const ctor = object?.constructor;
    return typeof ctor == 'function' && /\[native code\]/.test(ctor.toString());
}

function isWeakMap(object) {
    return Object.prototype.toString.call(object) === '[object WeakMap]' || object instanceof WeakMap;
}

function clone(object) {
    if(isObject(object)) {
        if(isWeakMap(object)) {
            return object
        }
        if(!isNativeConstructor(object)) {
            return Object.assign(new object.constructor(), object.prototype);
        }
        if(structuredClone !== null) {
            let cloned;
            try {
                cloned = structuredClone(object);
            } catch {
                if(isPlainObject(object)) {
                    cloned = {};
                    Object.keys(object).forEach(key => {
                        cloned[key] = clone(object[key])
                    })
                } else {
                    cloned = new object.constructor();
                    Object.assign(cloned, object.prototype);
                }
            }
            return cloned;
        } 
        return object;
    }
    return object;
}

class User {
    constructor() {
        this.name = 'amine';
    }

    hello() {
        return 'hello'
    }
}

let obj = { user: new User() };

let clonedObject = clone(obj);

clonedObject.user.name = 'John';

console.log(clonedObject.user.name !== obj.user.name);

let set = new Set();

set.add(1);

let clonedSet = clone(set);

clonedSet.add(2);

console.log(clonedSet, set);

let weakMap = new WeakMap();

weakMap.set({ x: 1 }, "x");

let clonedWeakMap = clone(weakMap);

clonedWeakMap.set({ x: 2 }, "y");

console.log(clonedWeakMap, weakMap);

console.log(isObject(new WeakMap()))

let symbol = Symbol('x');

let objectWithSymbol = {
    [symbol]: 123
}

let clonedObjectWithSymbol = clone(objectWithSymbol);

console.log(clonedObjectWithSymbol, objectWithSymbol);