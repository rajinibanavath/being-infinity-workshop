
const users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane",
        gender: "Female",
        image: "jane.png"
    }
];

let curID = 0;

// Display user details
function displayUser() {

    const userImage = document.getElementById("user-image");
    const userName = document.getElementById("user-name");
    const userGender = document.getElementById("user-gender");

    userImage.src = users[curID].image;
    userName.innerText = users[curID].name;
    userGender.innerText = users[curID].gender;
}

// Toggle between users
function toggleUser() {

    curID = (curID + 1) % users.length;

    displayUser();
}

// Fetch random user from API
function randomUser() {

    fetch("https://randomuser.me/api")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {

            const user = data.results[0];

            document.getElementById("user-image").src = user.picture.medium;

            document.getElementById("user-name").innerText =
                user.name.first + " " + user.name.last;

            document.getElementById("user-gender").innerText = user.gender;

        })
        .catch(function(error) {
            console.log("Error fetching user:", error);
        });
}

// Change button color when clicked
const buttons = document.querySelectorAll("#card button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        button.style.backgroundColor = "lightgray";

    });

});
