const fs = require("fs");

const args = process.argv;

const operation = args[2];

if(operation === "create"){
    const fileName = args[3];
    fs.open(fileName, "w", (err) => {
        if(err) throw err;
        else{
            console.log("file sucessfully Created")
        }
    })
}

else if(operation === "append"){
    const fileName = args[3];
    var str = ""
    for(let i=4; i<args.length; i++){
        str+=args[i]+" ";
    }
    // console.log(str)
    fs.readFileSync(fileName, (err, data) => {
        if(err) throw err;
        else{
            console.log(fs.appendFile(fileName, data+str,"utf-8"))
        }
    
    })
}

console.log(str)