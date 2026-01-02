const BASE_URL = "https://dummyjson.com";

async function fetchData(endpoint) {
    const res = await fetch(`${BASE_URL}${endpoint}`);
    return res.json();
}
