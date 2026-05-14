const modal = document.querySelector(".modal");

const modalBody = document.querySelector(".modal-body");

const closeBtn = document.querySelector(".close-btn");

const updatedTime = document.querySelector(".updated-time");
const matchesContainer = document.querySelector(".matches");

const searchInput = document.getElementById("searchInput");

const loader = document.querySelector(".loader");

const API_KEY = "8d06d63d-6a80-4b4d-8275-3dc4e443ea9b";

async function getLiveMatches() {

    loader.style.display = "block";

    try{

        const response = await fetch(
            `https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}&offset=0`
        );

        const data = await response.json();
        const now = new Date();

        updatedTime.innerHTML = `
        Last Updated: ${now.toLocaleTimeString()}
    `;

        matchesContainer.innerHTML = "";

        if(!data.data){

            matchesContainer.innerHTML = `
                <h1 class="no-match">
                    Failed To Load Matches 😢
                </h1>
            `;

            loader.style.display = "none";

            return;
        }

        const filteredMatches = data.data.filter(match =>

            match.name.toLowerCase().includes(
                searchInput.value.toLowerCase()
            )

        );

        if(filteredMatches.length === 0){

            matchesContainer.innerHTML = `

                <h1 class="no-match">
                    No Matches Found 😢
                </h1>

            `;

            loader.style.display = "none";

            return;
        }

        filteredMatches.forEach(match => {

            const card = document.createElement("div");

            card.classList.add("match-card");

            card.innerHTML = `

                <span class="live">LIVE</span>

                <h2>${match.name}</h2>

                <p>${match.status}</p>

                <p class="status">
                    ${match.venue || "Live Match"}
                </p>

            `;

            card.addEventListener("click", () => {

    modal.style.display = "flex";

    modalBody.innerHTML = `

        <h2>${match.name}</h2>

        <p><strong>Status:</strong> ${match.status}</p>

        <p><strong>Venue:</strong> ${match.venue || "Unknown Venue"}</p>

        <p><strong>Match Type:</strong> ${match.matchType || "Not Available"}</p>

        <p><strong>Date:</strong> ${match.date}</p>

        <p><strong>Teams:</strong> ${match.teams.join(" vs ")}</p>

    `;
});
            matchesContainer.appendChild(card);

        });

    }

    catch(error){

        matchesContainer.innerHTML = `

            <h1 class="no-match">
                Error Loading Matches 😢
            </h1>

        `;

        console.log(error);

    }

    finally{

        loader.style.display = "none";

    }

}

getLiveMatches();

setInterval(() => {

    getLiveMatches();

}, 30000);

searchInput.addEventListener("input", () => {

    getLiveMatches();

});

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

});
