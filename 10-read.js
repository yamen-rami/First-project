const { readFile, writeFile } = require("fs")
readFile("./fist.txt", "utf-8", (err, res) => {
    if (err) {
        console.log(err);
        return
    }
    // console.log(res);
    const first = res
    readFile("./second.txt", "utf-8", (err, res) => {
        if (err) {
            console.log(err);
        }
        const second = res
        writeFile("wroteFile.txt", `This is the sum of two file the first :  ${first} , the seconde ${second}`, (err, res) => {
            if (err) {
                console.log(error);
            }
            console.log(res);
            
        })
    })
})