window.onload = function () {
    // Grab elements
    const lookupBtn = document.getElementById("lookup");
    const lookupCitiesBtn = document.getElementById("lookup-cities");
    const countryInput = document.getElementById("country");
    const resultDiv = document.getElementById("result");

    // Function to make AJAX request
    function makeRequest(lookupType) {
        const country = countryInput.value.trim();

        // Open an Ajax (XMLHttpRequest) connection to world.php
        const xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    // Print the data into the div with id="result"
                    resultDiv.innerHTML = xhr.responseText;
                } else {
                    resultDiv.innerHTML = "<p>There was an error with the request.</p>";
                }
            }
        };

        // Build URL with GET parameters
        let url = "world.php?country=" + encodeURIComponent(country);
        if (lookupType === 'cities') {
            url += "&lookup=cities";
        }
        xhr.open("GET", url, true);
        xhr.send();
    }

    // i) Listen for clicks on the button with id="lookup"
    lookupBtn.addEventListener("click", function () {
        makeRequest('country');
    });

    // Listen for clicks on the button with id="lookup-cities"
    lookupCitiesBtn.addEventListener("click", function () {
        makeRequest('cities');
    });
};
