# Travel Guide 🗺️

A responsive travel guide website that allows users to search for countries and view detailed information including population, currencies, languages, flag, timezones, and major cities. The project uses the **RestCountries API** for country data and the **GeoDB Cities API** (via RapidAPI) for major city details.

## Features

- **Country Search:** Find detailed information about any country.
- **Country Details:** Display population, currencies, languages, flag, and timezones.
- **Major Cities:** List top cities based on population.
- **Responsive Design:** The UI is designed to look great on both desktop and mobile devices.

## Technologies Used

- **Node.js & Express:** For server-side programming.
- **Axios:** To make HTTP requests to the public APIs.
- **EJS:** As the templating engine.
- **CSS:** For styling the website.

## Setup Instructions

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/yourusername/travel-guide.git
   cd travel-guide

2. **Install Dependencies:**

    npm install

3. **Configure Environment Variables:**

   Create a .env file in the root directory.
   Add your GeoDB Cities API key:
   GEODB_API_KEY=your_rapidapi_geodb_key_here

4. **Start the Server:**

   npm start

   Alternatively, if you have nodemon installed for development:
    nodemon app.js

5. **View the Website:**

   Open your browser and go to http://localhost:3000.


**Project Structure**

travel-guide/
├── public/
│   ├── css/
│   │   └── styles.css
│   └── images/
│       └── (Your image files)
├── views/
│   ├── index.ejs
│   └── results.ejs
├── .env
├── .gitignore
├── app.js
└── README.md


**Notes**

Ensure that your image paths in the CSS file are correct.
The project uses public APIs that do not require authentication (RestCountries) and an API key from RapidAPI for GeoDB Cities.
License
This project is open source and available under the MIT License.

**Acknowledgements**

RestCountries API
GeoDB Cities API on RapidAPI