let obj = { x: 1 };

let clonedObj = structuredClone(obj);

clonedObj.x = 2;

console.log(obj.x !== clonedObj.x);