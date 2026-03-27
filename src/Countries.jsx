import React, { useEffect, useState } from "react";
import "./CountryStyle.css";

const Countries = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then((response) => response.json())
      .then((data) => setCountries(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="countryContainer">
      <h1>COUNTRIES</h1>
      <div className="countryGrid">
        {countries.map((country) => (
          <div key={country.abbr} className="countryCard">
            <img
              src={country.flag}
              alt={`Flag of ${country.name}`}
              className="countryFlag"
            />
            <h2>{country.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Countries;
