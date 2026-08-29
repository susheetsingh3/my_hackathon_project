/* =========================================================
   CIVICEYE ANALYTICS JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       NOTIFICATION BUTTON
    ====================================================== */

    const notificationBtn =
        document.getElementById("notificationBtn");

    if (notificationBtn) {

        notificationBtn.addEventListener("click", function () {

            alert(
                "You have 3 new civic updates."
            );

        });

    }


    /* =====================================================
       PROFILE BUTTON
    ====================================================== */

    const profileBtn =
        document.getElementById("profileBtn");

    if (profileBtn) {

        profileBtn.addEventListener("click", function () {

            alert(
                "Profile: Sarika\nRole: Citizen"
            );

        });

    }


    /* =====================================================
       TIME RANGE
    ====================================================== */

    const timeRange =
        document.getElementById("timeRange");

    const totalIssues =
        document.getElementById("totalIssues");


    if (timeRange && totalIssues) {

        timeRange.addEventListener("change", function () {

            const value = this.value;


            if (value === "7") {

                totalIssues.textContent = "286";

            }

            else if (value === "30") {

                totalIssues.textContent = "1,248";

            }

            else if (value === "90") {

                totalIssues.textContent = "3,742";

            }

        });

    }


    /* =====================================================
       ANIMATE STATUS BARS
    ====================================================== */

    const bars =
        document.querySelectorAll(".bar span");


    bars.forEach(function (bar) {

        const finalWidth =
            bar.style.width;

        bar.style.width = "0";


        setTimeout(function () {

            bar.style.width =
                finalWidth;

        }, 300);

    });


    /* =====================================================
       KPI CARD ANIMATION
    ====================================================== */

    const kpiCards =
        document.querySelectorAll(".kpi-card");


    kpiCards.forEach(function (card, index) {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(15px)";


        setTimeout(function () {

            card.style.transition =
                "all 0.5s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, 100 + (index * 100));

    });


    /* =====================================================
       HOTSPOT CLICK
    ====================================================== */

    const hotspotCards =
        document.querySelectorAll(".hotspot");


    hotspotCards.forEach(function (hotspot) {

        hotspot.style.cursor = "pointer";


        hotspot.addEventListener("click", function () {

            const location =
                this.querySelector(
                    ".hotspot-info strong"
                );

            if (location) {

                window.location.href =
                    "map.html";

            }

        });

    });

});