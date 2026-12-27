let phones = [];

const choicer = document.getElementById("choicer");

const battery = document.getElementById("battery");
const camera = document.getElementById("camera");
const chipset = document.getElementById("chipset");
const storage = document.getElementById("storage");
const price = document.getElementById("price");
const display = document.getElementById("display");
const ram = document.getElementById("ram");

// Load JSON
async function loadPhones() {
    try {
        const response = await fetch("/data/oneplus.json");

        if (!response.ok) {
            throw new Error("Could not load oneplus.json");
        }

        phones = await response.json();

    } catch (error) {
        console.error(error);
    }
}

loadPhones();

// Search phone
choicer.addEventListener("input", () => {

    const name = choicer.value.trim().toLowerCase();

    const phone = phones.find(p =>
        p.name.toLowerCase() === name
    );

    if (phone) {

        battery.textContent = phone.capacity;
        camera.textContent = phone.rear_camera_mp;
        chipset.textContent = phone.chipset;
        storage.textContent = phone.storage_options.join(" / ");
        price.textContent = phone.price;
        display.textContent = phone.screen_panel;
        ram.textContent = phone.memory;

    } else {

        battery.textContent = "N/A";
        camera.textContent = "N/A";
        chipset.textContent = "N/A";
        storage.textContent = "N/A";
        price.textContent = "N/A";
        display.textContent = "N/A";
        ram.textContent = "N/A";

    }

});