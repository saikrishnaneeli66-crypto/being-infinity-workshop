var express=require("express");
var app=express();
var port = process.env.PORT || 5500;
app.use(express.static("frontend"));
app.listen(port,function(){
    console.log("server is running on port:http://localhost:5500" + port);
});
