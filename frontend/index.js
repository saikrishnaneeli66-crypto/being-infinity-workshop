var users=[
    {
        "name" : "John Doe",
        "gender" : "Male",
        "image":"john.png"
    },
    {
        "name":"jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;
function toggleUser(){
    curId=1-curId;

    var username=document.getElementById("UserName");
    var usergender=document.getElementById("UserGender");
    var userimage=document.getElementById("UserImage");

    username.innerHTML=users[curId].name;

    userimage.src=users[curId].image;
    
    usergender.innerHTML=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var username=document.getElementById("UserName");
        var usergender=document.getElementById("UserGender");
        var userimage=document.getElementById("UserImage");

        username.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;

     userimage.src=data.results[0].picture.large;
    
     usergender.innerHTML=data.results[0].gender;


    })
    .catch(function(err){
        console.log("Error occured"+err);
    })
}