const http = require("node:http");
const fs = require("node:fs");
const { json } = require("node:stream/consumers");

let port = 3000;
function listen(port) {
    httpServer.listen(port, "127.0.0.1", 511, () => {
        console.log(`Server is running on port ${port}....`);

    })
}

const httpServer = http.createServer((req, res) => {
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
    const { url, method } = req;




    // API used to add user
    if (url === "/Adduser" && method === "POST") {

        const newUser = {
            name: "amr",
            email: "amr@gmail.com"
        }
        const oldUser = users.find((user) => user.email === newUser.email)
        if (oldUser) {
            res.writeHead(409, { "ContentType": "application/json" });
            res.end(JSON.stringify({ message: "User already exists" }));
        }
        else {
            users.push(newUser);

            fs.writeFileSync("users.json", JSON.stringify(users));
            res.writeHead(201, { "ContentType": "application/json" });
            res.write(JSON.stringify({ message: "User added successfully" }));
            
            res.end();
        }
    }

    // API used to update a user
    else if (url === "/updateuser/1" && method === "PATCH") {

        const existingUser = users.find((user) => user.id === 1)
        if (existingUser) {
            existingUser.name = "John";
            fs.writeFileSync("users.json", JSON.stringify(users));
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User updated successfully" }))


        }
        else {



            res.writeHead(404, { "ContentType": "application/json" });
            res.write(JSON.stringify({ message: "User not found" }));

            res.end();
        }
    }



    // delete user
    else if (url === "/deleteUser/1" && method === "DELETE") {


        const existingUser = users.find((user) => user.id === 1)
        if (existingUser) {
            const updatedUsers = users.filter(user => user.id !== 1);
            fs.writeFileSync("users.json", JSON.stringify(updatedUsers));
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User Deleted Successfully" }))


        }
        else {



            res.writeHead(404, { "Content-Type": "application/json" });


            res.end(JSON.stringify({ message: "User Id not found" }));
        }
    }

    // Get All users
    else if (url === "/users" && method === "GET") {

        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(JSON.stringify(users))
    }

    // Get user by id
    else if (url === "/user/2" && method === "GET") {


        const existingUser = users.find((user) => user.id === 2)
        if (existingUser) {
            res.end(JSON.stringify(existingUser))

        }
        else {
            res.writeHead(404, { "Content-type": "application/json" });

            res.end(JSON.stringify({ message: "User not found" }));
        }



    }

})

listen(port);