const menuItems = document.querySelectorAll(".sidebar ul li");
const sections = document.querySelectorAll(".content-section");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(nav =>
            nav.classList.remove("active")
        );

        sections.forEach(sec =>
            sec.classList.remove("active")
        );

        item.classList.add("active");

        const target = item.dataset.target;

        document
        .getElementById(target)
        .classList.add("active");

    });

});

document
.getElementById("logoutBtn")
.addEventListener("click", () => {

    if(confirm("Are you sure you want to logout?")){

        window.location.href = "index.html";

    }

});