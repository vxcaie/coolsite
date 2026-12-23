

const choicer = document.getElementById("choicer");
choicer.addEventListener("change", (event) => {
    const val = event.target.value;

    if (val === "SoC") {
        alert("Ahoj!");
    }
});
