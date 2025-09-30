let obj = { x: 1 };

let clonedObj = structuredClone(obj);

let clonedObj2 = [obj].map(x => x)[0];

clonedObj.x = 2;

clonedObj2.x = 2;

console.log(obj.x, clonedObj.x, clonedObj2.x);