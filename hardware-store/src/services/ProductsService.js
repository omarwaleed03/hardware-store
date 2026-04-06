import axios from 'axios';


export async function fetchProducts() {
    const options = {
        method: 'GET',
        url: 'https://real-time-product-search.p.rapidapi.com/search-v2',
        params: {
            q: 'GPU',
            country: 'us',
            language: 'en',
            page: '1',
            limit: '10',
            sort_by: 'BEST_MATCH',
            product_condition: 'ANY',
            return_filters: 'true'
        },
        headers: {
            'x-rapidapi-key': '17c1583d67mshaff336b2a47b933p1d04dajsnb692d5b4ff74',
            'x-rapidapi-host': 'real-time-product-search.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };

    try {
        const response = await axios.request(options);
        return (response.data.data.products);
    } catch (error) {
        console.error(error);
    }
}

export async function searchProducts(query) {
    const options = {
        method: 'GET',
        url: 'https://real-time-product-search.p.rapidapi.com/search-v2',
        params: {
            q: query,
            country: 'us',
            language: 'en',
            page: '1',
            limit: '10',
            sort_by: 'BEST_MATCH',
            product_condition: 'ANY',
            return_filters: 'true'
        },
        headers: {
            'x-rapidapi-key': '17c1583d67mshaff336b2a47b933p1d04dajsnb692d5b4ff74',
            'x-rapidapi-host': 'real-time-product-search.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };

    try {
        const response = await axios.request(options);
        console.log(response.data.data.products);
        return (response.data.data.products);
    } catch (error) {
        console.error(error);
    }
}