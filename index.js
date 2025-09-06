// const http = require('http')
// const server = http.createServer((req,res)=>{
//     if(req.url === "/"){
//         res.write("Hello THis is the hoem page")
//     }
//     if (req.url === "/about"){
//         res.write("Hello from about page")
//     }
//     res.end("OOPS")
// })

// server.listen(5000)

const _ = require("lodash")
const items = [1,[2,[3,[4]]]]
// console.log(items[1]);
const newItems = _.flattenDeep(items)
console.log(newItems);
