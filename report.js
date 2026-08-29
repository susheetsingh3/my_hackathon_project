/* =================================
   CIVICEYE REPORT SYSTEM
================================= */

let currentStep = 1;

let reportData = {
    issueType: "",
    photo: "",
    location: "",
    description: "",
    severity: ""
};


/* =================================
   STEP CONTROL
================================= */

function showStep(step) {

    currentStep = step;

    document.querySelectorAll(".form-step").forEach(section => {
        section.classList.remove("active");
    });

    document
        .getElementById("step" + step)
        .classList.add("active");


    /* Update stepper */

    document.querySelectorAll(".step").forEach(item => {

        const number = Number(item.dataset.step);

        item.classList.remove("active");
        item.classList.remove("completed");

        if (number === step) {
            item.classList.add("active");
        }

        if (number < step) {
            item.classList.add("completed");
        }

    });


    /* Update lines */

    document.querySelectorAll(".step-line").forEach((line, index) => {

        if (index < step - 1) {
            line.classList.add("completed");
        } else {
            line.classList.remove("completed");
        }

    });

}


/* =================================
   STEP 1 — ISSUE TYPE
================================= */

const issueOptions =
    document.querySelectorAll(".issue-option");

const step1Next =
    document.getElementById("step1Next");

const selectionMessage =
    document.getElementById("selectionMessage");


issueOptions.forEach(option => {

    option.addEventListener("click", () => {

        issueOptions.forEach(item => {
            item.classList.remove("selected");
        });

        option.classList.add("selected");

        reportData.issueType =
            option.dataset.type;

        step1Next.disabled = false;

        selectionMessage.textContent =
            reportData.issueType + " selected ✓";

    });

});


step1Next.addEventListener("click", () => {
    showStep(2);
});


/* =================================
   STEP 2 — PHOTO
================================= */

const photoInput =
    document.getElementById("photoInput");

const photoPreview =
    document.getElementById("photoPreview");

const previewContainer =
    document.getElementById("previewContainer");

const uploadArea =
    document.getElementById("uploadArea");

const removePhoto =
    document.getElementById("removePhoto");


photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {

        photoPreview.src =
            event.target.result;

        reportData.photo =
            event.target.result;

        previewContainer.classList.add("show");

        uploadArea.style.display = "none";

    };

    reader.readAsDataURL(file);

});


removePhoto.addEventListener("click", () => {

    photoInput.value = "";

    photoPreview.src = "";

    reportData.photo = "";

    previewContainer.classList.remove("show");

    uploadArea.style.display = "block";

});


document
    .getElementById("step2Next")
    .addEventListener("click", () => {

        showStep(3);

    });


document
    .getElementById("back2")
    .addEventListener("click", () => {

        showStep(1);

    });


/* =================================
   STEP 3 — LOCATION
================================= */

const step3Next =
    document.getElementById("step3Next");

const mapPin =
    document.getElementById("mapPin");

const mapMessage =
    document.getElementById("mapMessage");


function setLocation(locationText) {

    reportData.location =
        locationText;

    step3Next.disabled = false;

    mapPin.style.display = "block";

    mapPin.style.left =
        (35 + Math.random() * 30) + "%";

    mapPin.style.top =
        (35 + Math.random() * 30) + "%";

    mapMessage.innerHTML =
        "Location selected ✓" +
        "<small>" +
        locationText +
        "</small>";

}


/* Current location */

document
    .getElementById("currentLocation")
    .addEventListener("click", () => {

        setLocation("Current location");

    });


/* Select on map */

document
    .getElementById("selectLocation")
    .addEventListener("click", () => {

        setLocation("Selected on map");

    });


/* Click map */

document
    .querySelector(".fake-map")
    .addEventListener("click", function(event) {

        if (event.target.classList.contains("map-grid")) {

            const rect =
                this.getBoundingClientRect();

            const x =
                ((event.clientX - rect.left) /
                    rect.width) * 100;

            const y =
                ((event.clientY - rect.top) /
                    rect.height) * 100;

            mapPin.style.left = x + "%";
            mapPin.style.top = y + "%";

            mapPin.style.display = "block";

            reportData.location =
                "Selected location on map";

            step3Next.disabled = false;

            mapMessage.innerHTML =
                "Location selected ✓" +
                "<small>Pin placed on map</small>";

        }

    });


step3Next.addEventListener("click", () => {

    showStep(4);

});


document
    .getElementById("back3")
    .addEventListener("click", () => {

        showStep(2);

    });


/* =================================
   STEP 4 — DESCRIPTION
================================= */

const description =
    document.getElementById("description");

const charCount =
    document.getElementById("charCount");

const step4Next =
    document.getElementById("step4Next");


description.addEventListener("input", () => {

    reportData.description =
        description.value.trim();

    charCount.textContent =
        description.value.length;

    checkStep4();

});


/* =================================
   SEVERITY
================================= */

const severityButtons =
    document.querySelectorAll(".severity");


severityButtons.forEach(button => {

    button.addEventListener("click", () => {

        severityButtons.forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        reportData.severity =
            button.dataset.severity;

        checkStep4();

    });

});


function checkStep4() {

    if (
        reportData.description.length > 5 &&
        reportData.severity
    ) {

        step4Next.disabled = false;

    } else {

        step4Next.disabled = true;

    }

}


/* =================================
   REVIEW
================================= */

step4Next.addEventListener("click", () => {

    document.getElementById("reviewType").textContent =
        reportData.issueType;

    document.getElementById("reviewSeverity").textContent =
        reportData.severity;

    document.getElementById("reviewLocation").textContent =
        reportData.location;

    document.getElementById("reviewDescription").textContent =
        reportData.description;


    const reviewPhoto =
        document.getElementById("reviewPhoto");


    if (reportData.photo) {

        reviewPhoto.src =
            reportData.photo;

        reviewPhoto.style.display =
            "block";

    } else {

        reviewPhoto.style.display =
            "none";

    }


    showStep(5);

});


document
    .getElementById("back4")
    .addEventListener("click", () => {

        showStep(3);

    });


document
    .getElementById("back5")
    .addEventListener("click", () => {

        showStep(4);

    });


/* =================================
   SUBMIT REPORT
================================= */

document
    .getElementById("submitReport")
    .addEventListener("click", () => {

        const randomNumber =
            Math.floor(100000 + Math.random() * 900000);

        const reportId =
            "CE-" + randomNumber;


        document.getElementById("reportId")
            .textContent = reportId;


        document.querySelector(".report-card")
            .querySelectorAll(".form-step")
            .forEach(step => {
                step.style.display = "none";
            });


        document.querySelector(".stepper")
            .style.display = "none";


        document.querySelector(".report-heading")
            .style.display = "none";


        document
            .getElementById("successScreen")
            .classList.add("show");

    });


/* =================================
   INITIAL STATE
================================= */

showStep(1);