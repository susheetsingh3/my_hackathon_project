/* =====================================================
   CIVICEYE DASHBOARD JAVASCRIPT
===================================================== */


document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =================================================
           COUNTER ANIMATION
        ================================================= */

        const counters =
            document.querySelectorAll(".counter");


        counters.forEach(
            function (counter) {

                const target =
                    parseInt(
                        counter.dataset.target
                    );

                let current = 0;

                const duration = 1200;

                const increment =
                    target /
                    (duration / 20);


                const updateCounter =
                    setInterval(
                        function () {

                            current += increment;


                            if (current >= target) {

                                current = target;

                                clearInterval(
                                    updateCounter
                                );

                            }


                            counter.textContent =
                                Math.floor(
                                    current
                                ).toLocaleString();

                        },
                        20
                    );

            }
        );



        /* =================================================
           NOTIFICATION
        ================================================= */

        const notificationBtn =
            document.getElementById(
                "notificationBtn"
            );


        notificationBtn.addEventListener(
            "click",
            function () {

                alert(
                    "🔔 You have 3 new CivicEye notifications."
                );

            }
        );



        /* =================================================
           PROFILE
        ================================================= */

        const profileBtn =
            document.getElementById(
                "profileBtn"
            );


        profileBtn.addEventListener(
            "click",
            function () {

                alert(
                    "👤 Profile menu coming soon!"
                );

            }
        );



        /* =================================================
           HERO BUTTON RIPPLE EFFECT
        ================================================= */

        const buttons =
            document.querySelectorAll(
                ".primary-btn, .secondary-btn"
            );


        buttons.forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        button.style.transform =
                            "scale(.97)";


                        setTimeout(
                            function () {

                                button.style.transform =
                                    "";

                            },
                            120
                        );

                    }
                );

            }
        );



        /* =================================================
           QUICK CARD HOVER
        ================================================= */

        const cards =
            document.querySelectorAll(
                ".quick-card"
            );


        cards.forEach(
            function (card) {

                card.addEventListener(
                    "mouseenter",
                    function () {

                        card.style.transition =
                            "all .25s ease";

                    }
                );

            }
        );



        /* =================================================
           PARALLAX HERO VISUAL
        ================================================= */

        const heroVisual =
            document.querySelector(
                ".hero-visual"
            );


        if (heroVisual) {

            document.addEventListener(
                "mousemove",
                function (event) {

                    const x =
                        (window.innerWidth / 2 -
                        event.clientX) / 80;


                    const y =
                        (window.innerHeight / 2 -
                        event.clientY) / 100;


                    heroVisual.style.transform =
                        `translate(${x}px, ${y}px)`;

                }
            );

        }


    }
);