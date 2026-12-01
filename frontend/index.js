var user = [{
    "name": "John Doe",
    "gender": "Male",
    "image": "john.jpeg"
},
{
    "name": "Jane Doe",
    "gender": "Female",
    "image": "jane.jpeg"
}
]

var curId = 0;

function toggleUser() {
    curId = (curId+1) % user.length;
    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = user[curId].image;
    userName.innerHTML = user[curId].name;
    userGender.innerHTML=user[curId].gender;
}

function randomUser() {
    fetch("https://randomuser.me/api")
    .then(function(res) {
        return res.json();
    })
    .then(function(data){
        var userImage = document.getElementById("user-image");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");

        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first +" " + data.results[0];
        userGender.innerHTML=data.results[0].gender;      
    })
    .catch(function(err) {
        console.log("Error is : " + err);
    })
}