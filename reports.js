/* =========================================================
   CIVICEYE - MY REPORTS JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const reportCards = document.querySelectorAll(".report-card");
    const noResults = document.getElementById("noResults");

    const notificationBtn =
        document.getElementById("notificationBtn");

    const profileBtn =
        document.getElementById("profileBtn");


    /* =====================================================
       REPORT FILTER
    ===================================================== */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter =
                button.getAttribute("data-filter");


            /* Remove active from all buttons */

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });


            /* Add active to clicked button */

            button.classList.add("active");


            let visibleReports = 0;


            /* Check every report */

            reportCards.forEach(function (card) {

                const status =
                    card.getAttribute("data-status");


                if (
                    selectedFilter === "all" ||
                    status === selectedFilter
                ) {

                    card.classList.remove("hidden");

                    visibleReports++;

                } else {

                    card.classList.add("hidden");

                }

            });


            /* Show / hide no-results message */

            if (visibleReports === 0) {

                noResults.classList.add("show");

            } else {

                noResults.classList.remove("show");

            }

        });

    });


    /* =====================================================
       REPORT CARD CLICK
    ===================================================== */

    reportCards.forEach(function (card) {

        card.addEventListener("click", function () {

            card.classList.add("clicked");


            setTimeout(function () {

                card.classList.remove("clicked");

            }, 350);

        });

    });


    /* =====================================================
       NOTIFICATION BUTTON
    ===================================================== */

    if (notificationBtn) {

        notificationBtn.addEventListener("click", function () {

            const dot =
                notificationBtn.querySelector(
                    ".notification-dot"
                );


            if (dot) {

                dot.style.display = "none";

            }

            alert(
                "You have 3 new CivicEye notifications."
            );

        });

    }


    /* =====================================================
       PROFILE BUTTON
    ===================================================== */

    if (profileBtn) {

        profileBtn.addEventListener("click", function () {

            alert(
                "Profile: Sarika\nRole: Citizen"
            );

        });

    }


    /* =====================================================
       NEW REPORT BUTTON
    ===================================================== */

    const newReportBtn =
        document.querySelector(".new-report-btn");

    if (newReportBtn) {

        newReportBtn.addEventListener("click", function () {

            /* Normal navigation is handled by href */

        });

    }


    /* =====================================================
       INITIAL STATE
    ===================================================== */

    if (noResults) {

        noResults.classList.remove("show");

    }

});