document.getElementById("app").innerHTML = `

<header>

    <div class="logo">
        Tripoli <span>PriceLens</span>
    </div>

    <div class="location">
        Tripoli, Lebanon
    </div>

</header>


<section class="hero">

    <p class="subtitle">
        REAL ESTATE PRICE PREDICTION
    </p>

    <h1>Is the asking price fair?</h1>

    <p>
        Discover the estimated price of an apartment
        in Tripoli using Machine Learning.
    </p>

</section>


<main class="container">

    <section class="card">

        <h2>Apartment Details</h2>

        <form id="priceForm">

            <div class="input-group">

                <label for="neighborhood">
                    Neighborhood
                </label>

                <select id="neighborhood" required>

                    <option value="">
                        Select neighborhood
                    </option>

                </select>

            </div>


            <div class="row">

                <div class="input-group">

                    <label for="area">
                        Area (m²)
                    </label>

                    <input
                        type="number"
                        id="area"
                        placeholder="160"
                        step="any"
                        required>

                </div>


                <div class="input-group">

                    <label for="floor">
                        Floor
                    </label>

                    <input
                        type="number"
                        id="floor"
                        placeholder="4"
                        step="1"
                        required>

                </div>

            </div>


            <div class="row">

                <div class="input-group">

                    <label for="bedrooms">
                        Bedrooms
                    </label>

                    <input
                        type="number"
                        id="bedrooms"
                        placeholder="3"
                        step="1"
                        required>

                </div>


                <div class="input-group">

                    <label for="bathrooms">
                        Bathrooms
                    </label>

                    <input
                        type="number"
                        id="bathrooms"
                        placeholder="2"
                        step="1"
                        required>

                </div>

            </div>


            <div class="input-group">

                <label for="askingPrice">
                    Seller's Asking Price ($)
                </label>

                <input
                    type="number"
                    id="askingPrice"
                    placeholder="200000"
                    min="1"
                    step="any"
                    required>

            </div>


            <button type="submit" id="predictButton">
                Evaluate Apartment
            </button>

            <button type="reset" class="reset">
                Reset
            </button>

        </form>

    </section>


    <section class="card result-card">

        <h2>Price Evaluation</h2>

        <div id="emptyResult">

            <div class="house">⌂</div>

            <h3>Ready to evaluate?</h3>

            <p>
                Enter the apartment details
                to discover its estimated price.
            </p>

        </div>


        <div id="results" hidden aria-live="polite">

            <p class="result-label">
                Estimated Apartment Price
            </p>

            <h1 id="predictedPrice"></h1>

            <div id="status"></div>


            <div class="result-row">

                <span>Asking Price</span>

                <strong id="sellerPrice"></strong>

            </div>


            <div class="result-row">

                <span>Price per m²</span>

                <strong id="sqmPrice"></strong>

            </div>


            <div class="result-row">

                <span>Price Difference</span>

                <strong id="difference"></strong>

            </div>


            <div class="result-row">

                <span>Percentage Difference</span>

                <strong id="percentage"></strong>

            </div>


            <div class="range-box">

                <p>Estimated Price Range</p>

                <h3 id="priceRange"></h3>

            </div>

            <p id="explanation"></p>

        </div>

    </section>

</main>


<footer>

    <p>Tripoli PriceLens | Machine Learning Project</p>

    <p>
        Estimates are based on advertised apartment prices.
        Actual sale prices may differ.
    </p>

</footer>

`;