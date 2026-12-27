<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="description" content="FITCHECK Fashion Insights Dashboard - fashion reviews, ratings, and customer preferences.">

    <title>FITCHECK - Fashion Insights</title>

    <!-- Google Font: TETAP -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">

    <!-- CSS -->
    <link rel="stylesheet" href="style.css">

    <!-- Chart.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

    <!-- Papa Parse -->
    <script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>

</head>

<body>

<div class="container">

    <!-- HEADER -->
    <header id="top">

        <a href="#top" class="logo">✳ FITCHECK</a>

        <div class="header-text">
            FASHION INSIGHTS / 2026
        </div>

    </header>


    <!-- NAVIGATION -->
    <nav class="section-nav">

        <a href="#about">ABOUT</a>
        <a href="#overview">OVERVIEW</a>
        <a href="#visualization">VISUALIZATION</a>
        <a href="#insights">INSIGHTS</a>

    </nav>


    <main>

        <!-- HERO SECTION -->
        <section class="hero">

            <div class="hero-content">

                <p class="subtitle">THE FASHION REPORT</p>

                <h1>
                    Style speaks.<br>
                    <span>Data tells.</span>
                </h1>

                <p class="description">
                    Exploring fashion reviews, customer ratings,
                    and shopping preferences among young consumers.
                </p>

                <div class="hero-info">
                    <span>AGE 18–29</span>
                    <span>•</span>
                    <span>FASHION</span>
                    <span>•</span>
                    <span>SHOPPING</span>
                </div>

                <a href="#visualization" class="explore-button">
                    EXPLORE THE DATA <span>↘</span>
                </a>

            </div>


            <div class="hero-circle">
                <span>YOUR</span>
                <strong>STYLE<br>YOUR<br>VOICE</strong>
            </div>

        </section>


        <!-- ABOUT DASHBOARD -->
        <section class="information reveal" id="about">

            <strong>ABOUT THIS DASHBOARD</strong>

            <p>
                FITCHECK menyajikan analisis ulasan pelanggan
                e-commerce pakaian dengan rentang usia 18–29 tahun.
                Dataset yang digunakan adalah Women's E-Commerce
                Clothing Reviews dari Kaggle.
            </p>

        </section>


        <!-- OVERVIEW -->
        <section class="section-title reveal" id="overview">

            <p class="section-number">01 / OVERVIEW</p>

            <h2>Fashion at a glance.</h2>

            <p class="section-description">
                A quick look at customer reviews and product preferences.
            </p>

        </section>


        <!-- STATISTICS -->
        <section class="stats">

            <div class="stat-card dark reveal">

                <p>TOTAL REVIEWS</p>

                <h3 id="totalReviews">—</h3>

                <span>Jumlah ulasan pelanggan</span>

            </div>


            <div class="stat-card reveal">

                <p>AVERAGE RATING</p>

                <h3 id="averageRating">—</h3>

                <span>Rating dari skala 1–5</span>

            </div>


            <div class="stat-card lime reveal">

                <p>RECOMMENDATION RATE</p>

                <h3 id="recommendRate">—</h3>

                <span>Produk yang direkomendasikan</span>

            </div>


            <div class="stat-card reveal">

                <p>FASHION CATEGORY</p>

                <h3 id="totalCategory">—</h3>

                <span>Jumlah kategori pakaian</span>

            </div>

        </section>


        <!-- VISUALIZATION TITLE -->
        <section class="section-title reveal" id="visualization">

            <p class="section-number">02 / DATA VISUALIZATION</p>

            <h2>Explore the fashion data.</h2>

            <p class="section-description">
                Understanding customer ratings and recommendations
                through interactive visualizations.
            </p>

        </section>


        <!-- CHARTS -->
        <section class="chart-grid">

            <!-- BAR CHART -->
            <div class="chart-card full reveal">

                <div class="chart-label">
                    01 — CATEGORY COMPARISON
                </div>

                <h3>Fashion Rating by Category</h3>

                <p>
                    Perbandingan rata-rata rating berdasarkan
                    kategori departemen pakaian.
                </p>

                <div class="chart-container">
                    <canvas id="barChart"></canvas>
                </div>

            </div>


            <!-- PIE CHART -->
            <div class="chart-card reveal">

                <div class="chart-label">
                    02 — CUSTOMER PREFERENCE
                </div>

                <h3>Product Recommendation</h3>

                <p>
                    Proporsi pelanggan yang merekomendasikan
                    dan tidak merekomendasikan produk.
                </p>

                <div class="chart-container">
                    <canvas id="pieChart"></canvas>
                </div>

            </div>


            <!-- LINE CHART -->
            <div class="chart-card reveal">

                <div class="chart-label">
                    03 — AGE PATTERN
                </div>

                <h3>Fashion Rating by Age</h3>

                <p>
                    Perbandingan rata-rata rating berdasarkan
                    usia pelanggan 18–29 tahun.
                </p>

                <div class="chart-container">
                    <canvas id="lineChart"></canvas>
                </div>

            </div>

        </section>


        <!-- INSIGHTS -->
        <section class="footer-info reveal" id="insights">

            <p class="section-number">03 / DATA INSIGHT</p>

            <h3>Every review tells a story.</h3>

            <p>
                Visualisasi ini membantu memahami pola penilaian
                dan rekomendasi pelanggan terhadap produk fashion.
                Bar Chart memperlihatkan perbedaan rata-rata rating
                antarkategori, Pie Chart menunjukkan proporsi
                rekomendasi, sedangkan Line Chart memperlihatkan
                pola rating berdasarkan usia.
            </p>

            <div class="data-note">

                <strong>NOTE ON DATA</strong>

                <p>
                    Dataset berasal dari ulasan pelanggan e-commerce
                    pakaian wanita dan bukan survei khusus Gen Z Indonesia.
                    Rentang usia 18–29 tahun digunakan sebagai kelompok
                    analisis. Hasilnya tidak mewakili seluruh populasi
                    Gen Z.
                </p>

            </div>

        </section>


        <!-- DATA SOURCE -->
        <section class="source-info reveal">

            <p class="section-number">DATA SOURCE</p>

            <h4>Women's E-Commerce Clothing Reviews</h4>

            <p>
                Dataset Kaggle oleh nicapotato.
            </p>

            <a href="https://www.kaggle.com/datasets/nicapotato/womens-ecommerce-clothing-reviews"
               target="_blank"
               rel="noopener noreferrer">
                VIEW ORIGINAL DATASET ↗
            </a>

        </section>

    </main>


    <!-- FOOTER -->
    <footer>

        <span>✳ FITCHECK — FASHION INSIGHTS</span>

        <span>HTML | CSS | JAVASCRIPT | CHART.JS</span>

    </footer>

</div>


<!-- BACK TO TOP -->
<button id="backToTop" aria-label="Back to top">
    ↑
</button>


<!-- JAVASCRIPT -->
<script src="script.js"></script>

</body>
</html>
