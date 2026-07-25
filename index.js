const path=require("node:path");
const fs = require("node:fs");
const EventEmitter=require("node:events");
const os=require("node:os");
const zlib = require("zlib");
const { pipeline } = require("stream");
// 1-Write a function that logs the current file path and directory
console.log({
    File: __filename
});
console.log({
    Directory: __dirname});

// 2-a function that takes a file path and returns its file name
console.log(path.basename("JAVASCRIPT/index.js"));

// 3. Write a function that لاuilds a path from an object 
console.log(path.format({dir:"JAVASCRIPT", name:"index", ext:".js"}));

// 4-function that returns the file extension from a given file path
console.log(path.extname("index.js"));

// 5. Write a function that parses a given path and returns its name and ext.
console.log(path.parse("index.js"));

// 6-function that checks whether a given path is absolute
console.log(path.isAbsolute("index.js")); 

// 7. Write a function that joins multiple segments
console.log(path.join("JAVASCRIPT", "index.js"));

// 8. Write a function that resolves a relative path to an absolute one
console.log(path.resolve("index.js"));

// 9. Write a function that joins two paths
console.log(path.join("index.js","main.js"));


// 10. Write a function that deletes a file asynchronously

fs.unlink("data.txt", (err) => {
    if (err) {
        console.error("Error deleting file:", err);
    } else {
        console.log("File deleted successfully");
    }
});

// 11. Write a function that creates a folder synchronously
fs.mkdir("Folder2",(err)=>{
    if(err){
        console.error("Error creating folder:", err);
    }else{
        console.log(" Success");
    }
})

//12-Create an event emitter that listens for a "start" event and logs a welcome message
const Emitter=new EventEmitter();
Emitter.on("start",()=>{
    console.log(" Welcome event triggered!");
})

Emitter.emit("start");

// 13. Emit a custom "login" event with a username parameter
Emitter.on("login",(username)=>{
    console.log(`User logged in: ${username}`);
});
Emitter.emit("login", "Mariam");



//14- Read a file synchronously and log its contents
console.log(fs.readFileSync("data.txt","utf-8"));


//15-Write asynchronously to a file
fs.writeFile("data.txt","Async Save",(err)=>{
    if(err){
        console.log(err);

    }
    else{
        console.log("File saved successfully");

    }
});


// 16. Check if a directory exists.
console.log(fs.existsSync("Folder"));

//17. Write a function that returns the OS platform and CPU architecture.
const operatingSystem = os.platform("./data.txt") // returns the operating system platform
const Arc=os.arch("./data.txt") // returns the operating system architecture
console.log(`Platform :${operatingSystem},Arch:${Arc}`);

//18- Use a readable stream to read a file in chunks and log each chunk.
const readStream=fs.createReadStream("./big.txt",{encoding:"utf8"});
readStream.on("data",(chunk)=>{
    console.log(chunk);

});

readStream.on("end", () => {
    console.log("Finished reading file");
});


// 19. Use readable and writable streams to copy content from one file to another. 

const readStream = fs.createReadStream("./big.txt");
const writeStream = fs.createWriteStream("./data.txt");

readStream.pipe(writeStream);

readStream.on("end", () => {
    console.log("File copied using streams");
});



// 20-Create a pipeline that reads a file, compresses it, and writes it to another file.



fs.createReadStream("./data.txt")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("./data.txt.gz"));