/* =========================================================
   CIVICEYE REUSABLE FOOTER
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const footerContainer =
        document.getElementById("footer-container");


    // Check if footer container exists
    if (!footerContainer) {
        return;
    }


    // Load footer.html
    fetch("footer.html")

        .then(function (response) {

            if (!response.ok) {
                throw new Error(
                    "Unable to load footer.html"
                );
            }

            return response.text();

        })

        .then(function (html) {

            footerContainer.innerHTML = html;

        })

        .catch(function (error) {

            console.error(
                "Footer loading error:",
                error
            );

        });

});