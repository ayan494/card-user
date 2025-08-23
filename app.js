    const container = document.getElementById("userContainer");

 
    const apiUrl = "https://jsonplaceholder.typicode.com/users";

    
    const renderData = (apiData) => {
        if (Array.isArray(apiData) && apiData.length > 0) {
            container.innerHTML = apiData.map((item) => {
                return `
                    <div class="card">
                        <h2>${item.name}</h2>
                        <p><strong>Email:</strong> ${item.email}</p>
                        <p><strong>Phone:</strong> ${item.phone}</p>
                        <p><strong>City:</strong> ${item.address.city}</p>
                    </div>
                `;
            }).join("");
        }
    }

    
    const apiCall = () => {
        fetch(apiUrl)
            .then((res) => res.json())
            .then((actualData) => renderData(actualData))
            .catch((err) => {
                console.log("Something went wrong while integrating API: ", err);
            });
    };

    
    apiCall();