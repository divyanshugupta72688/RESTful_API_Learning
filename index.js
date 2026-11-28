const express = require("express")
const app = express();
const path = require("path");
const port = 5454;
app.set("view engine","ejs")
app.set("views",path.join(__dirname,"/views"))
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
const { v4: uuidv4 } = require("uuid");
uuidv4();
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
let posts = [
    {
        id :uuidv4(),
        username: "apnacollege",
        content: "I love coding!"
    },
    {
        id :uuidv4(),
        username: "shradha",
        content: "Hard work is important to achieve success"
    },
    {
        id :uuidv4(),
        username: "rahulkumar",
        content: "I got selected!"
    }
];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts})
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})
app.post("/posts",(req,res)=>{
    let{username,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
});

app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id===p.id)
    res.render("show.ejs",{post})
})

app.put("/posts/:id",(req,res)=>{
    let newcontent = req.body.content;
      let {id} = req.params;
    let post = posts.find((p)=>id===p.id)
    post.content = newcontent;
    res.redirect("/posts")
})
app.get("/posts/:id/edit",(req,res)=>{
     let {id} = req.params;
    let post = posts.find((p)=>id===p.id)
    res.render("edit.ejs",{post})
})
app.delete("/posts/:id",(req,res)=>{
    let{id} = req.params;
     posts = posts.filter((p)=>id !==p.id)
    res.redirect("/posts")
})
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
    
})