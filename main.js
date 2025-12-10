// const fs=require("fs");
// fs.writeFile("Hello.txt","Hello World","UTF-8",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("created succesfully");
//     }
// });

const fs=require("fs");
// const content="Hii this is Hello world";

// fs.writeFile("Hello.txt",content,"UTF-8",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("Add data successfully");
//     }
// });

// fs.appendFile("Hello.txt","New Text Updated", (err)=>{
//     if(err)
//     {
//         console.log("Erro: ",err);
//         return;
//     }
//     console.log("Data Updated");
// })

fs.rename("Hello.txt","new.txt",(err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("rename is success");
})