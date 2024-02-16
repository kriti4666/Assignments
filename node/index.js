
const fs = require("fs");
var crypto = require("crypto")

const args = process.argv;

console.log(args)

let operation = args[2]
let arr = []

for(let i=3; i<args.length; i++){
    arr.push(args[i])
}

const sum = (arr) => {
    let total = 0;
    for(let i=0; i<arr.length; i++){
        total+=Number(arr[i])
    }
    return total;
}
if(operation == "add"){
    console.log(sum(arr));
}

const sub = (arr) => {
    let total = 0;
    for(let i=0; i<arr.length; i++){
        total+=Number(arr[i])
    }
    return total;
}
if(operation == "sub"){
    console.log(sub(arr));
}


const mul = (arr) => {
    let total = 1;
    for(let i=0; i<arr.length; i++){
        total*=Number(arr[i])
    }
    return total;
}
if(operation=="multiply") console.log(mul(arr))


const div = (arr) => {
    let total = arr[0];
    for(let i=1; i<arr.length; i++){
        total/=Number(arr[i])
    }
    return total;
}
if(operation=="div") console.log(div(arr))

const sin = (n) => {
    return Math.sin(n)
}

if(operation =="sin") console.log(sin(args[3]))

const cos = (n) => {
    return Math.cos(n)
}

if(operation =="sin") console.log(cos(args[3]))

const tan = (n) => {
    return Math.tan(n)
}

if(operation =="tan") console.log(tan(args[3]))

const rand = () => {
    return crypto.randomInt(0, 1000);
}

if(operation == 'random') console.log(rand())