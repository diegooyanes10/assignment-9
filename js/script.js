console.log("script.js loaded");

const button = document.querySelector("#fetch-gif-btn");
const gifContainer = document.querySelector("#gif-container");
const searchInput = document.querySelector("#search-input");

const apiKey = "G2F29RJGFnnCmdvvHrTVVHdN0wxq8jGp";


button.addEventListener("click", async () => {
    
    const searchTerm = searchInput.value;

    gifContainer.innerHTML = "";

    try {
        
        const endpoint = `https://api.giphy.com/v1/gifs/search?q=${searchTerm}&api_key=${apiKey}&limit=12`;

        const response = await fetch(endpoint);

        const data = await response.json();

        const images = data.data.map(gif => gif.images.original.url);

        for (let image of images) {
            gifContainer.innerHTML += `
                <img src="${image}" class="col-3 mb-3">
            `;
        }

    } catch (error) {
        console.error("Error fetching GIFs:", error);
    }
});