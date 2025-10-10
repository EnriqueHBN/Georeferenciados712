const express = require("express");
const app = express();
// Habilitar parsing de JSON para poder recibir bodies en POST/PUT
app.use(express.json());
const port = 3000;
const routerApi = require('./routes/rutas');


app.get("/",(req,res)=>{
  res.send("Hola desde mi server en Express");
});

/*app.get("/nuevaruta", (req,res)=>{
  res.send("Hola desde una nueva ruta");
});*/


routerApi(app);

/*app.get("/categories/:categoryId/products/:productId",(req,res)=>{
  const {categoryId,productId} = req.params;
  res.json({
    categoryId,
    productId
  });
});

app.get("/users",(req,res)=>{
  const {username, lastname} = req.query;
  if(username && lastname){
    res.json({
    username,
    lastname
    });
  }else{
    res.send("No hay parametros query");
  }
});*/

app.listen(port,()=>{
  console.log("My server is working on: " + port);
});

/*

  api.example.com/tasks/{id}/
  api.example.com/people/{id}/
  api.example.com/users/{id}/tasks/{id}

*/
