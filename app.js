let obj = { x: 1 };

function isObject(value) {
    return value !== null && typeof value == 'object' && value instanceof Object && typeof value !== 'function';
}

function clone(object) {
    if(isObject(object)) {
        if(structuredClone !== null) {
            return structuredClone(object);
        } 
        return object;
    }
    console.error('the value you are trying to clone is not an object');
}

let clonedObject = clone(obj);

clonedObject.x = 2

console.log(clonedObject.x !== obj.x);

clone(new Set());