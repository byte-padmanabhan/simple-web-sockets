//all i am doing is creating the handlers and express internally send it to the server 
//but it only creates and server and internally pass the app when i am writng the line app.listen
//app is just a single name that we give for handler we attach every single request to the app
//so the steps are create a app 2.add every request to the app when u write app.listen express automatically creates server and passes the app
const express=require("express")
const http=require("http")
const {Server}=require("socket.io")
const path = require("path");


PORT=8080
const app=express()//this line gives me the request handler 
app.use(express.static(path.join(__dirname, "public")));
const server=http.createServer(app)//this gives the handler to the server 
const io=new Server(server)//It's simply saying hey pass me the server i will add the socket for you


io.on("connection",(socket)=>
{
    console.log('user is connected',socket.id)
})
app.get("/",(req,res)=>//attaching to the app
{
    res.send('hello from server')
})
server.listen(PORT,()=>
{
    console.log("this server is running on port 8080")
})
//for further understanding loook at gemini chat https://gemini.google.com/share/30328df6932c
//socket.emit("event-name", data)
//socket.on("event-name", callback)
//ok so there are some prebuilt events and there are custom events right
