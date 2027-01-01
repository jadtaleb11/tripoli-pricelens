// Get the trained model
const model = window.priceModel;

const form = document.getElementById("priceForm");

const neighborhoodSelect =
    document.getElementById("neighborhood");


// Check if model.js exists

if (!model) {

    document.getElementById("emptyResult").textContent =
        "Please add model.js to the project folder.";

    document.getElementById("predictButton").disabled = true;

    throw new Error("model.js is missing");

}


// Load neighborhoods from the trained model

model.features.forEach(function(feature) {

    if (feature.startsWith("neighborhood_")) {

        let name = feature.replace("neighborhood_", "");

        // Skip unknown neighborhoods
        if (name === "Unknown") {
            return;
        }

        let option = document.createElement("option");

        option.value = name;
        option.textContent = name;

        neighborhoodSelect.appendChild(option);

    }

});

// Set input limits according to training data

const inputIds = [
    "area",
    "bedrooms",
    "bathrooms",
    "floor"
];

inputIds.forEach(function(id, index) {

    document.getElementById(id).min = model.min[index];

    document.getElementById(id).max = model.max[index];

});


// Format prices in USD

function formatPrice(price) {

    return "$" + Math.round(price).toLocaleString("en-US");

}


// Random Forest prediction

function predictPrice(apartment) {

    let values = {};

    // Step 1: Feature scaling

    model.numbers.forEach(function(name, i) {

        values[name] = (
            apartment[name] - model.mean[i]
        ) / model.scale[i];

    });


    // Step 2: One-Hot Encoding

    values["neighborhood_" + apartment.neighborhood] = 1;


    // Step 3: Match feature order

    let features = model.features.map(function(name) {

        return Math.fround(values[name] ?? 0);

    });


    // Step 4: Calculate predictions from all trees

    let total = 0;

    for (let tree of model.trees) {

        let node = 0;

        while (tree.left[node] !== -1) {

            let featureIndex = tree.feature[node];

            let threshold = tree.threshold[node];

            if (features[featureIndex] <= threshold) {

                node = tree.left[node];

            } else {

                node = tree.right[node];

            }

        }

        total += tree.value[node];

    }


    // Step 5: Average all tree predictions

    let pricePerSqm = total / model.trees.length;


    // Step 6: Target Transformation

    let finalPrice = pricePerSqm * apartment.area_sqm;

    return {
        price: finalPrice,
        pricePerSqm: pricePerSqm
    };

}


// Evaluate apartment

form.addEventListener("submit", function(event) {

    event.preventDefault();


    // Read user inputs

    let apartment = {

        neighborhood:
            document.getElementById("neighborhood").value,

        area_sqm:
            Number(document.getElementById("area").value),

        bedrooms:
            Number(document.getElementById("bedrooms").value),

        bathrooms:
            Number(document.getElementById("bathrooms").value),

        floor_number:
            Number(document.getElementById("floor").value)

    };


    let askingPrice = Number(
        document.getElementById("askingPrice").value
    );


    // Predict apartment price

    let prediction = predictPrice(apartment);

    let predictedPrice = prediction.price;

    let pricePerSqm = prediction.pricePerSqm;


    // Calculate difference

    let difference = askingPrice - predictedPrice;

    let percentage = (
        difference / predictedPrice
    ) * 100;


    // Calculate estimated price range

    let lowerPrice = Math.max(
        0,
        predictedPrice * (1 + model.low)
    );

    let upperPrice = predictedPrice * (1 + model.high);


    // Display results

    document.getElementById("emptyResult").hidden = true;

    document.getElementById("results").hidden = false;


    document.getElementById("predictedPrice").textContent =
        formatPrice(predictedPrice);


    document.getElementById("sellerPrice").textContent =
        formatPrice(askingPrice);


    document.getElementById("sqmPrice").textContent =
        formatPrice(pricePerSqm);


    document.getElementById("difference").textContent =
        (difference > 0 ? "+" : "") +
        formatPrice(difference);


    document.getElementById("percentage").textContent =
        (percentage > 0 ? "+" : "") +
        percentage.toFixed(2) + "%";


    document.getElementById("priceRange").textContent =
        formatPrice(lowerPrice) +
        " - " +
        formatPrice(upperPrice);


    // Evaluate seller's asking price

    let status = document.getElementById("status");

    let explanation =
        document.getElementById("explanation");


    if (askingPrice > upperPrice) {

        status.textContent = "Potentially Overpriced";

        status.className = "expensive";

        explanation.textContent =
            "The seller's asking price is above the estimated range.";

    }

    else if (askingPrice < lowerPrice) {

        status.textContent = "Below Estimated Range";

        status.className = "cheap";

        explanation.textContent =
            "The asking price is below the estimated range. " +
            "Check the apartment's condition and specifications.";

    }

    else {

        status.textContent = "Reasonable Price Range";

        status.className = "good";

        explanation.textContent =
            "The seller's asking price is within the estimated range.";

    }


    // Show results on mobile

    if (window.innerWidth <= 800) {

        document.getElementById("results").scrollIntoView({
            behavior: "smooth"
        });

    }

});


// Hide old results when inputs change

function clearResults() {

    document.getElementById("results").hidden = true;

    document.getElementById("emptyResult").hidden = false;

}

form.addEventListener("input", clearResults);

form.addEventListener("reset", clearResults);