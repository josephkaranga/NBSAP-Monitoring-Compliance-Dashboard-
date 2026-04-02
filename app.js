// app.js

// Function to make API calls
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// Function to manage data
function manageData(data) {
    // Example: Store data in local storage or process it
    localStorage.setItem('nbsapData', JSON.stringify(data));
}

// Function to switch tabs
function switchTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });
    document.getElementById(tabId).style.display = 'block';
}

// Function for real-time updates
function realTimeUpdates(endpoint) {
    const eventSource = new EventSource(endpoint);
    eventSource.onmessage = function(event) {
        const data = JSON.parse(event.data);
        manageData(data);
        // Update the UI accordingly
    };
}

// Example usage of the functions
(async function init() {
    const data = await fetchData('https://api.example.com/data');
    manageData(data);
    switchTab('overviewTab');
    realTimeUpdates('https://api.example.com/updates');
})();
