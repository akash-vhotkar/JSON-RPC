const express  = require('express');
const bodyParser  = require('body-parser')
const { JSONRPCServer } = require('json-rpc-2.0')
const app  = express()
const server  = new JSONRPCServer();
app.use(bodyParser.json());

server.addMethod("add", ({a, b })=>{
    return a+ b;
})
server.addMethod("echo", ({text})=>{
    console.log("the notification is received on  the server side ", text)
    return text
})

app.post('/json-rpc', (req, res)=>{
    const jsonrequest = req.body;
    server.receive(jsonrequest).then((response)=>{
        return  res.json(response)
        
    })
})

app.listen(3000, ()=>{
    console.log("The server is running on port  3000");
})