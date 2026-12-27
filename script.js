/* =========================
   FITCHECK FASHION INSIGHTS
========================= */


/* =========================
   SOFT CHART COLOR EFFECT
========================= */

const softChartEffect = {

    id: "softChartEffect",

    beforeDatasetsDraw(chart) {

        const active = chart.canvas.matches(":hover");

        const datasets = chart.data.datasets;

        datasets.forEach(function(dataset) {

            const originalColors = dataset.originalColors;

            if (!originalColors) return;

            if (chart.config.type === "pie") {

                dataset.backgroundColor = originalColors.map(function(color) {

                    return active ? color : makePale(color);

                });

            } else {

                dataset.backgroundColor = originalColors.map(function(color) {

                    return active ? color : makePale(color);

                });

                if (typeof originalColors === "string") {

                    dataset.backgroundColor = active
                        ? originalColors
                        : makePale(originalColors);

                }

                if (dataset.borderColorOriginal) {

                    dataset.borderColor = active
                        ? dataset.borderColorOriginal
                        : makePale(dataset.borderColorOriginal);

                }

            }

        });

    }

};


/* Membuat warna lebih pucat */

function makePale(color) {

    if (!color || typeof color !== "string") {
        return color;
    }

    if (color.startsWith("rgba")) {
        return color.replace(/[\d.]+\)$/g, "0.25)");
    }

    if (!color.startsWith("#")) {
        return color;
    }

    const hex = color.replace("#", "");

    if (hex.length !== 6) {
        return color;
    }

    const number = parseInt(hex, 16);

    const r = (number >> 16) & 255;
    const g = (number >> 8) & 255;
    const b = number & 255;

    const blend = 0.58;

    const newR = Math.round(r + (255 - r) * blend);
    const newG = Math.round(g + (255 - g) * blend);
    const newB = Math.round(b + (255 - b) * blend);

    return `rgb(${newR}, ${newG}, ${newB})`;

}


/* =========================
   LOAD DATASET
========================= */

Papa.parse("clothing_reviews.csv", {

    download: true,
    header: true,
    skipEmptyLines: true,

    complete: function(results) {

        const data = results.data;


        // Filter usia 18–29
        const youngCustomers = data.filter(function(item) {

            const age = Number(item.Age);

            return age >= 18 && age <= 29;

        });


        // Total reviews
        const totalReviews = youngCustomers.length;


        // Average rating
        let totalRating = 0;

        youngCustomers.forEach(function(item) {

            totalRating += Number(item.Rating);

        });

        const averageRating = totalReviews > 0
            ? totalRating / totalReviews
            : 0;


        // Recommendation
        let recommended = 0;

        youngCustomers.forEach(function(item) {

            if (Number(item["Recommended IND"]) === 1) {
                recommended++;
            }

        });

        const notRecommended = totalReviews - recommended;

        const recommendRate = totalReviews > 0
            ? recommended / totalReviews * 100
            : 0;


        // Categories
        const categories = {};

        youngCustomers.forEach(function(item) {

            const category = (item["Department Name"] || "").trim();

            if (!category) return;

            categories[category] = (categories[category] || 0) + 1;

        });

        const totalCategory = Object.keys(categories).length;


        /* =========================
           DISPLAY STATISTICS
        ========================= */

        document.getElementById("totalReviews").innerText =
            totalReviews.toLocaleString("id-ID");

        document.getElementById("averageRating").innerText =
            averageRating.toFixed(2) + " / 5";

        document.getElementById("recommendRate").innerText =
            recommendRate.toFixed(1) + "%";

        document.getElementById("totalCategory").innerText =
            totalCategory;


        /* =========================
           BAR CHART
        ========================= */

        const categoryRating = {};
        const categoryCount = {};

        youngCustomers.forEach(function(item) {

            const category = (item["Department Name"] || "").trim();

            if (!category) return;

            const rating = Number(item.Rating);

            if (!Number.isFinite(rating)) return;

            if (!categoryRating[category]) {

                categoryRating[category] = 0;
                categoryCount[category] = 0;

            }

            categoryRating[category] += rating;
            categoryCount[category]++;

        });


        const categoryLabels = Object.keys(categoryRating);

        const averageCategoryRating = categoryLabels.map(function(category) {

            return categoryRating[category] / categoryCount[category];

        });


        const barColors = [
            "#d9ff42",
            "#ff7899",
            "#6c72cb",
            "#54b7a5",
            "#f3b45c",
            "#a9a59b"
        ];


        new Chart(document.getElementById("barChart"), {

            type: "bar",

            plugins: [softChartEffect],

            data: {

                labels: categoryLabels,

                datasets: [{

                    label: "Average Rating",

                    data: averageCategoryRating,

                    backgroundColor: barColors,

                    originalColors: barColors,

                    borderRadius: 9,

                    borderSkipped: false

                }]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                animation: {
                    duration: 900,
                    easing: "easeOutQuart"
                },

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    title: {
                        display: true,
                        text: "Average Product Rating by Department"
                    },

                    legend: {
                        display: false
                    },

                    tooltip: {

                        backgroundColor: "#22221f",
                        padding: 12,

                        callbacks: {

                            label: function(context) {

                                return " Average rating: " +
                                    context.parsed.y.toFixed(2);

                            }

                        }

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,
                        max: 5,

                        title: {
                            display: true,
                            text: "Average Rating (1–5)"
                        }

                    },

                    x: {

                        title: {
                            display: true,
                            text: "Clothing Department"
                        }

                    }

                }

            }

        });



        /* =========================
           PIE CHART
        ========================= */

        const pieColors = [
            "#d9ff42",
            "#ff7899"
        ];


        new Chart(document.getElementById("pieChart"), {

            type: "pie",

            plugins: [softChartEffect],

            data: {

                labels: [
                    "Recommended",
                    "Not Recommended"
                ],

                datasets: [{

                    data: [
                        recommended,
                        notRecommended
                    ],

                    backgroundColor: pieColors,

                    originalColors: pieColors,

                    borderWidth: 3,

                    borderColor: "#fffdf8",

                    hoverOffset: 12

                }]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                animation: {
                    duration: 900,
                    easing: "easeOutQuart"
                },

                plugins: {

                    title: {
                        display: true,
                        text: "Product Recommendation Distribution"
                    },

                    legend: {
                        display: true,
                        position: "bottom"
                    },

                    tooltip: {

                        backgroundColor: "#22221f",
                        padding: 12,

                        callbacks: {

                            label: function(context) {

                                const value = context.raw;

                                const percentage = totalReviews > 0
                                    ? (value / totalReviews * 100).toFixed(1)
                                    : 0;

                                return context.label + ": " +
                                    value.toLocaleString("id-ID") +
                                    " (" + percentage + "%)";

                            }

                        }

                    }

                }

            }

        });



        /* =========================
           LINE CHART
        ========================= */

        const ageRating = {};
        const ageCount = {};

        youngCustomers.forEach(function(item) {

            const age = Number(item.Age);
            const rating = Number(item.Rating);

            if (!Number.isFinite(age) || !Number.isFinite(rating)) {
                return;
            }

            if (!ageRating[age]) {

                ageRating[age] = 0;
                ageCount[age] = 0;

            }

            ageRating[age] += rating;
            ageCount[age]++;

        });


        const ages = Object.keys(ageRating)
            .map(Number)
            .sort(function(a, b) {
                return a - b;
            });


        const averageAgeRating = ages.map(function(age) {

            return ageRating[age] / ageCount[age];

        });


        new Chart(document.getElementById("lineChart"), {

            type: "line",

            plugins: [softChartEffect],

            data: {

                labels: ages,

                datasets: [{

                    label: "Average Rating",

                    data: averageAgeRating,

                    borderColor: "#6c72cb",

                    backgroundColor: "rgba(108, 114, 203, 0.15)",

                    originalColors: ["rgba(108, 114, 203, 0.15)"],

                    fill: true,

                    tension: 0.35,

                    pointRadius: 4,

                    pointHoverRadius: 8,

                    pointBackgroundColor: "#ff7899",

                    pointBorderColor: "#fffdf8",

                    pointBorderWidth: 2

                }]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                animation: {
                    duration: 900,
                    easing: "easeOutQuart"
                },

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    title: {
                        display: true,
                        text: "Average Rating by Customer Age"
                    },

                    tooltip: {

                        backgroundColor: "#22221f",
                        padding: 12,

                        callbacks: {

                            label: function(context) {

                                return " Average rating: " +
                                    context.parsed.y.toFixed(2);

                            }

                        }

                    }

                },

                scales: {

                    y: {

                        min: 1,
                        max: 5,

                        title: {
                            display: true,
                            text: "Average Rating"
                        }

                    },

                    x: {

                        title: {
                            display: true,
                            text: "Customer Age"
                        }

                    }

                }

            }

        });


        console.log("FITCHECK dataset berhasil dimuat.");
        console.log("Total reviews:", totalReviews);
        console.log("Average rating:", averageRating);
        console.log("Recommendation rate:", recommendRate);
        console.log("Valid categories:", totalCategory);

    },

    error: function(error) {

        console.error("Error membaca dataset:", error);

        document.getElementById("totalReviews").innerText = "Error";
        document.getElementById("averageRating").innerText = "Error";
        document.getElementById("recommendRate").innerText = "Error";
        document.getElementById("totalCategory").innerText = "Error";

        alert(
            "Dataset gagal dibaca. Pastikan clothing_reviews.csv berada dalam folder yang sama dengan index.html."
        );

    }

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(function(element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function(element) {

        element.classList.add("show");

    });

}


/* =========================
   SCROLL PROGRESS
========================= */

const progressBar = document.createElement("div");

progressBar.id = "scrollProgress";

document.body.appendChild(progressBar);


function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

}

window.addEventListener("scroll", updateScrollProgress);


/* =========================
   ACTIVE NAVIGATION
========================= */

const navLinks = document.querySelectorAll(".section-nav a");

const sections = document.querySelectorAll(
    "#about, #overview, #visualization, #insights"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    navLinks.forEach(function(link) {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-25% 0px -65% 0px"
        }

    );

    sections.forEach(function(section) {

        sectionObserver.observe(section);

    });

}


/* =========================
   BACK TO TOP
========================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
