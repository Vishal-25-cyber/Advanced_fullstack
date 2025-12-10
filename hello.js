const express=require('express');
const app=express();

app.use(express.json());

let users = [
    {id:1,name: "Rohan"}
];

app.get("/users",(req,res) =>
{
    res.status(200).json(users);

});
app.post("/users",(req,res)=>
{
    const newUser = req.body;

    const user={
        id: users.length + 1,
        name: newUser.name
    }

    users.push(user);
    res.status(201).json({
            message: "user created succesfully",
            user: user
    });
});
app.put("/users/:id",(req,res)=>
{
   const userId= parseInt(req.params.id);
   const updatedUser= req.body;

   const userIndex=users.findIndex(u => u.id ===userId);

   if(userIndex === -1)
   {
    return res.status(404).json({message: "User not found"});

   }

   users[userIndex].name = updatedUser.name;

   res.json({
    message:`User ${userId} is updated Succesfully`,
    updatedUser: users[userIndex]
   });
});
app.listen(3000,  ()=>{
    console.log("Server created succesfully");
});