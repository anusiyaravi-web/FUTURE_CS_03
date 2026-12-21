
const testApiBtn = document.getElementById("testApiBtn");
const apiUrl = document.getElementById("apiUrl");
const apiResult = document.getElementById("apiResult");

testApiBtn.addEventListener("click", async function () {

    const url = apiUrl.value.trim();

    if (url === "") {
        apiResult.textContent = "Please enter an API URL.";
        return;
    }

    if (!url.startsWith("https://")) {
        apiResult.textContent = "Please enter a valid HTTPS URL.";
        return;
    }

    testApiBtn.disabled = true;
    apiResult.textContent = "Sending GET request...";

    const startTime = Date.now();

    try {
        const response = await fetch(url, {
            method: "GET"
        });

        const data = await response.json();
        const responseTime = Date.now() - startTime;

        apiResult.innerHTML = "";

        const status = document.createElement("h3");
        status.textContent =
            "HTTP Status: " + response.status + " " + response.statusText;

        const time = document.createElement("p");
        time.textContent = "Response Time: " + responseTime + " ms";

        const heading = document.createElement("h4");
        heading.textContent = "API Response:";

        const output = document.createElement("pre");
        output.textContent = JSON.stringify(data, null, 2);

        apiResult.appendChild(status);
        apiResult.appendChild(time);
        apiResult.appendChild(heading);
        apiResult.appendChild(output);

    } catch (error) {

        apiResult.textContent =
            "Request failed: " + error.message +
            ". Check your internet connection and API endpoint.";

    } finally {
        testApiBtn.disabled = false;
    }

});
