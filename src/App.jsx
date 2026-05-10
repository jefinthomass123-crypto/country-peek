import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useEffect, useState } from "react";
import "./App.css";

import CountryCard from "./components/CountryCard";
import CountryPage from "./pages/CountryPage";

function HomePage() {
  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === "") {
        setCountries([]);
        setError("");
        return;
      }

      setLoading(true);
      setError("");

      fetch(`https://restcountries.com/v3.1/name/${search}`)
        .then((res) => {
          if (!res.ok) {
            throw new Error("No countries found");
          }

          return res.json();
        })
        .then((data) => {
          setCountries(data);
        })
        .catch((err) => {
          setCountries([]);
          setError(err.message);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="container">
      <h1>CountryPeek</h1>

      <input
        type="text"
        placeholder="Search countries..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <div className="country-grid">
        {countries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/country/:code"
          element={<CountryPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
