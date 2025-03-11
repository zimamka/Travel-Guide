// app.js
const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;
require('dotenv').config();

app.set('view engine', 'ejs');
app.use(express.static('public'));

// Home page with search form
app.get('/', (req, res) => {
  res.render('index');
});

// Search route to fetch country details and major cities
app.get('/search', async (req, res) => {
  const countryName = req.query.country;
  try {
    // Fetch country details from RestCountries API
    const countryResponse = await axios.get(`https://restcountries.com/v3.1/name/${countryName}`);
    const countryData = countryResponse.data[0];

    // Extract needed details
    const countryDetails = {
      name: countryData.name.common,
      population: countryData.population,
      currencies: countryData.currencies,
      languages: countryData.languages,
      flag: countryData.flags.svg,
      timezones: countryData.timezones,
      cca2: countryData.cca2  // Two-letter country code needed for GeoDB Cities API
    };

    // Fetch major cities from GeoDB Cities API (limit to 10, sorted by descending population)
    const geoDbOptions = {
      method: 'GET',
      url: 'https://wft-geo-db.p.rapidapi.com/v1/geo/cities',
      params: { countryIds: countryDetails.cca2, limit: 10, sort: '-population' },
      headers: {
        'X-RapidAPI-Key': process.env.GEODB_API_KEY,
        'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com'
      }
    };
    

    const citiesResponse = await axios.request(geoDbOptions);
    const cities = citiesResponse.data.data; // Array of city objects

    // Render the results page with country and cities data
    res.render('result', { country: countryDetails, cities: cities });
  } catch (error) {
    console.error('API error:', error.response ? error.response.data : error.message);
    res.render('index', { error: 'Error fetching data. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
