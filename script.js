const doodleFiles = [
    "April 2, 2021.jpg",
    "August 24, 2017.jpg",
    "December 25, 2021.jpg",
    "February 1, 2019.jpg",
    "February 12, 2025.jpg",
    "February 21, 2023.jpg",
    "January 10, 2022.jpg",
    "January 10, 2025.jpg",
    "January 9, 2026.jpg",
    "July 10, 2018.jpg",
    "July 12, 2025.jpg",
    "July 31, 2025.jpg",
    "June 15, 2025.jpg",
    "March 8, 2017.jpg",
    "May 18, 2025.jpg",
    "November 17, 2025.jpg",
    "October 9, 2026.jpg",
    "September 8, 2025.jpg",
];

const gallery = document.getElementById("gallery");
const sortSelect = document.getElementById("sort");

function buildModel(files) {
    return files.map(filename => {
        const dateString = filename.replace(".jpg", "");
        return {
        filename,
        date: new Date(dateString)
        };
    });
}

let doodles = buildModel(doodleFiles);

function render(doodles) {
    gallery.innerHTML = "";

    doodles.forEach(doodle => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = `doodles/${doodle.filename}`;
        img.alt = doodle.filename;

        const dateLabel = document.createElement("div");
        dateLabel.className = "date";
        dateLabel.textContent = doodle.date.toDateString();

        card.appendChild(img);
        card.appendChild(dateLabel);
        gallery.appendChild(card);
    });
}

function sortDoodles(order) {
    const sorted = [...doodles].sort((a, b) => {
        return order === "newest"
        ? b.date - a.date
        : a.date - b.date;
    });
    render(sorted);
}

sortSelect.addEventListener("change", e => {
    sortDoodles(e.target.value);
});

sortDoodles(sortSelect.value);
