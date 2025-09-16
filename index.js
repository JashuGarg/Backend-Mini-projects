const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");
const { stringify } = require("querystring");
const { json } = require("stream/consumers");

const app = express();
const port = 8000;
app.use(express.urlencoded({extended:false}));

// routes
app.route("/")
    .get((req, res) => {
        res.end("This is Our Simple Homepage!!!");
    });

app.route("/api/users")
    .get((req, res) => {
        res.json(users);
    })
    .post((req,res)=>{
        const body = req.body;

        console.log(body);
        return res.json("pending");
        
    })

// :id is a route parameter
app.route("/api/users/:id")
    .get((req, res) => {
        const id = Number(req.params.id); // convert string to number
        const user = users.find((user) => user.id === id); // ✅ fixed here
        res.json(user.first_name);
    })
    .post((req,res)=>{
        const body = req.body;
        users.push({id : users.lenght()+1,...body})
        fs.writeFile("./MOCK_DATA.json",JSON,()=>{
            console.log("File log updated");
            
        })
        console.log(body);
        
    })

app.listen(port, () => console.log("Server IS Now Live!!"));
