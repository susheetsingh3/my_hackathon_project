/* =========================================================
   CIVICEYE - LIVE SATELLITE MAP
========================================================= */


/* =========================================================
   CREATE MAP
========================================================= */

/*
   Demo center:
   New Delhi

   You can change these two numbers later
   to your required city.
*/

const map = L.map("cityMap", {
    zoomControl: false,
    attributionControl: true
}).setView([28.6139, 77.2090], 13);


/* =========================================================
   SATELLITE BASEMAP
========================================================= */

const satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
        maxZoom: 19,

        attribution:
            '&copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community'
    }
);


satelliteLayer.addTo(map);


/* =========================================================
   CIVIC ISSUE DATA
========================================================= */

const issues = [

    {
        title: "Pothole on Main Street",
        status: "Critical",
        type: "critical",
        time: "Reported 12 min ago",
        lat: 28.6202,
        lng: 77.2098,
        icon: "⚠"
    },

    {
        title: "Streetlight Failure",
        status: "In Progress",
        type: "progress",
        time: "Updated 25 min ago",
        lat: 28.6148,
        lng: 77.2185,
        icon: "💡"
    },

    {
        title: "Water Leakage",
        status: "Reported",
        type: "reported",
        time: "Reported 42 min ago",
        lat: 28.6078,
        lng: 77.2035,
        icon: "💧"
    },

    {
        title: "Garbage Overflow",
        status: "Resolved",
        type: "resolved",
        time: "Resolved 1 hour ago",
        lat: 28.6025,
        lng: 77.2240,
        icon: "✓"
    },

    {
        title: "Broken Traffic Signal",
        status: "In Progress",
        type: "progress",
        time: "Updated 18 min ago",
        lat: 28.6285,
        lng: 77.2245,
        icon: "🚦"
    },

    {
        title: "Open Manhole",
        status: "Critical",
        type: "critical",
        time: "Reported 8 min ago",
        lat: 28.6105,
        lng: 77.2320,
        icon: "⚠"
    }

];


/* =========================================================
   STORE MARKERS
========================================================= */

const markerObjects = [];


/* =========================================================
   CREATE CUSTOM MARKER
========================================================= */

function createMarker(issue) {

    const icon = L.divIcon({

        className: "",

        html: `
            <div
                class="civic-marker marker-${issue.type}"
                title="${issue.title}">
                ${issue.icon}
            </div>
        `,

        iconSize: [42, 42],

        iconAnchor: [21, 21],

        popupAnchor: [0, -22]

    });


    const marker = L.marker(
        [issue.lat, issue.lng],
        {
            icon: icon
        }
    );


    marker.issueType = issue.type;

    marker.issueData = issue;


    marker.on("click", function () {

        showIssue(
            issue.title,
            issue.status,
            issue.time,
            issue.icon
        );

    });


    marker.addTo(map);


    markerObjects.push(marker);

}


/* =========================================================
   LOAD ALL MARKERS
========================================================= */

issues.forEach(function (issue) {

    createMarker(issue);

});


/* =========================================================
   SHOW ISSUE POPUP
========================================================= */

function showIssue(
    title,
    status,
    time,
    icon = "⚠"
) {

    const popup = document.getElementById("issuePopup");

    const popupTitle =
        document.getElementById("popupTitle");

    const popupStatus =
        document.getElementById("popupStatus");

    const popupTime =
        document.getElementById("popupTime");

    const popupIcon =
        document.getElementById("popupIcon");


    popupTitle.textContent = title;

    popupStatus.textContent = status;

    popupTime.textContent = time;

    popupIcon.textContent = icon;


    popup.classList.add("show");

}


/* =========================================================
   CLOSE ISSUE POPUP
========================================================= */

function closeIssue() {

    const popup =
        document.getElementById("issuePopup");

    popup.classList.remove("show");

}


/* =========================================================
   FILTER ISSUES
========================================================= */

function filterIssues(type, button) {


    /* Remove active class */

    document
        .querySelectorAll(".filter")
        .forEach(function (filterButton) {

            filterButton.classList.remove("active");

        });


    /* Activate selected button */

    if (button) {

        button.classList.add("active");

    }


    /* Show / hide markers */

    markerObjects.forEach(function (marker) {

        if (type === "all") {

            if (!map.hasLayer(marker)) {

                marker.addTo(map);

            }

            return;

        }


        if (marker.issueType === type) {

            if (!map.hasLayer(marker)) {

                marker.addTo(map);

            }

        } else {

            if (map.hasLayer(marker)) {

                map.removeLayer(marker);

            }

        }

    });

}


/* =========================================================
   ZOOM
========================================================= */

function zoomMap(direction) {

    if (direction === "+") {

        map.zoomIn();

    }

    if (direction === "-") {

        map.zoomOut();

    }

}


/* =========================================================
   FIND MY LOCATION
========================================================= */

function findLocation() {


    if (!navigator.geolocation) {

        alert(
            "Your browser does not support location services."
        );

        return;

    }


    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;


            map.setView(
                [latitude, longitude],
                16
            );


            /* Current location circle */

            L.circleMarker(
                [latitude, longitude],
                {
                    radius: 9,

                    color: "#ffffff",

                    weight: 4,

                    fillColor: "#2878ff",

                    fillOpacity: 1
                }
            )
            .addTo(map)
            .bindPopup("You are here")
            .openPopup();

        },


        function () {

            alert(
                "Location permission was denied or unavailable."
            );

        },

        {
            enableHighAccuracy: true,

            timeout: 10000,

            maximumAge: 0

        }

    );

}


/* =========================================================
   SEARCH MAP
========================================================= */

const searchInput =
    document.getElementById("mapSearch");


searchInput.addEventListener(
    "input",
    function () {

        const searchValue =
            this.value
                .trim()
                .toLowerCase();


        if (searchValue === "") {

            markerObjects.forEach(function (marker) {

                if (!map.hasLayer(marker)) {

                    marker.addTo(map);

                }

            });

            return;

        }


        markerObjects.forEach(function (marker) {

            const issue =
                marker.issueData;


            const searchableText =
                (
                    issue.title +
                    " " +
                    issue.status +
                    " " +
                    issue.type
                )
                .toLowerCase();


            if (
                searchableText.includes(searchValue)
            ) {

                if (!map.hasLayer(marker)) {

                    marker.addTo(map);

                }

            } else {

                if (map.hasLayer(marker)) {

                    map.removeLayer(marker);

                }

            }

        });

    }
);


/* =========================================================
   CLOSE POPUP WHEN CLICKING MAP
========================================================= */

map.on(
    "click",
    function () {

        closeIssue();

    }
);


/* =========================================================
   FIX MAP SIZE AFTER PAGE LOAD
========================================================= */

setTimeout(function () {

    map.invalidateSize();

}, 300);


/* =========================================================
   FIX MAP SIZE ON WINDOW RESIZE
========================================================= */

window.addEventListener(
    "resize",
    function () {

        map.invalidateSize();

    }
);