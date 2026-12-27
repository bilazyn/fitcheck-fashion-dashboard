// Membaca dataset dari file CSV

Papa.parse("clothing_reviews.csv", {

    download: true,

    header: true,

    skipEmptyLines: true,

    complete: function(results) {

        const data = results.data;


        // Mengambil data pelanggan usia 18-29 tahun

        const youngCustomers = data.filter(function(item) {

            const age = Number(item.Age);

            return age >= 18 && age <= 29;

        });


        // Menghitung jumlah ulasan

        const totalReviews = youngCustomers.length;


        // Menghitung rata-rata rating

        let totalRating = 0;

        youngCustomers.forEach(function(item) {

            totalRating += Number(item.Rating);

        });

        const averageRating = totalRating / totalReviews;


        // Menghitung rekomendasi produk

        let recommended = 0;

        youngCustomers.forEach(function(item) {

            if (Number(item["Recommended IND"]) === 1) {

                recommended++;

            }

        });

        const recommendRate = (recommended / totalReviews) * 100;


        // Menghitung jumlah kategori pakaian

        const categories = {};

        youngCustomers.forEach(function(item) {

            let category = item["Department Name"];

            if (!category || category.trim() === "") {

                category = "Unknown";

            }

            categories[category] = (categories[category] || 0) + 1;

        });


        const totalCategory = Object.keys(categories).length;


        // Menampilkan hasil pada dashboard

        document.getElementById("totalReviews").innerText =
            totalReviews.toLocaleString("id-ID");

        document.getElementById("averageRating").innerText =
            averageRating.toFixed(2) + " / 5";

        document.getElementById("recommendRate").innerText =
            recommendRate.toFixed(1) + "%";

        document.getElementById("totalCategory").innerText =
            totalCategory;


        // BAR CHART
        // Rata-rata rating berdasarkan kategori pakaian

        const categoryRating = {};

        const categoryCount = {};


        youngCustomers.forEach(function(item) {

            let category = item["Department Name"];

            if (!category || category.trim() === "") {

                category = "Unknown";

            }

            const rating = Number(item.Rating);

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


        new Chart(document.getElementById("barChart"), {

            type: "bar",

            data: {

                labels: categoryLabels,

                datasets: [{

                    label: "Average Rating",

                    data: averageCategoryRating,

                    backgroundColor: [

                        "#d9ff42",
                        "#ff7899",
                        "#6c72cb",
                        "#54b7a5",
                        "#f3b45c",
                        "#a9a59b"

                    ],

                    borderRadius: 7

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    title: {

                        display: true,

                        text: "Average Product Rating by Department"

                    },

                    legend: {

                        display: false

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        max: 5,

                        title: {

                            display: true,

                            text: "Average Rating (1-5)"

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



        // PIE CHART
        // Perbandingan rekomendasi produk

        const notRecommended = totalReviews - recommended;


        new Chart(document.getElementById("pieChart"), {

            type: "pie",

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

                    backgroundColor: [

                        "#d9ff42",

                        "#ff7899"

                    ],

                    borderWidth: 2,

                    borderColor: "#fffdf8"

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    title: {

                        display: true,

                        text: "Product Recommendation Distribution"

                    },

                    legend: {

                        display: true,

                        position: "bottom"

                    }

                }

            }

        });



        // LINE CHART
        // Rata-rata rating berdasarkan usia

        const ageRating = {};

        const ageCount = {};


        youngCustomers.forEach(function(item) {

            const age = Number(item.Age);

            const rating = Number(item.Rating);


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

            data: {

                labels: ages,

                datasets: [{

                    label: "Average Rating",

                    data: averageAgeRating,

                    borderColor: "#6c72cb",

                    backgroundColor: "rgba(108, 114, 203, 0.15)",

                    fill: true,

                    tension: 0.3,

                    pointRadius: 4,

                    pointBackgroundColor: "#ff7899"

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    title: {

                        display: true,

                        text: "Average Rating by Customer Age"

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


    },

    error: function(error) {

        console.log("Error membaca dataset:", error);

        alert("Dataset gagal dibaca. Periksa nama file CSV.");

    }

});