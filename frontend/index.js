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