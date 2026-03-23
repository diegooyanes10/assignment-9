console.log("script.js loaded");

// Store DOM elements
const button = document.querySelector("#fetch-gif-btn");
const gifContainer = document.querySelector("#gif-container");
const searchInput = document.querySelector("#search-input");

// Add your Giphy API key here
const apiKey = "G2F29RJGFnnCmdvvHrTVVHdN0wxq8jGp";

// Add click event listener to the button
button.addEventListener("click", async () => {

    // Get the user's search input
    const searchTerm = searchInput.value;

    // Clear previous GIF results
    gifContainer.innerHTML = "";

    try {
        // Build dynamic API endpoint using template literals
        const endpoint = `https://api.giphy.com/v1/gifs/search?q=${searchTerm}&api_key=${apiKey}&limit=12`;

        // Send request to Giphy API
        const response = await fetch(endpoint);

        // Convert response to JSON
        const data = await response.json();

        // Extract original image URLs into an array
        const images = data.data.map(gif => gif.images.original.url);

        // Loop through images and display them on the page
        for (let image of images) {
            gifContainer.innerHTML += `<img src="${image}" class="col-3 mb-3">`;
        }

    } catch (error) {
        // Handle any errors
        console.error("Error fetching GIFs:", error);
    }
});