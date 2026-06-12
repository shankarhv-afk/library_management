// Library Website JS

frappe.ready(function () {

    console.log("Library Website Loaded");

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute("href"))
                ?.scrollIntoView({
                    behavior: "smooth"
                });
        });
    });

});