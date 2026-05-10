import { useNavigate, useParams } from "react-router-dom";
import useCountry from "../hooks/useCountry";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { country, loading, error } = useCountry(code);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!country) {
    return null;
  }

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <img
        src={country.flags?.png}
        alt={country.name?.common}
        width="300"
      />

      <h1>{country.name?.common}</h1>

      <h2>{country.name?.official}</h2>

      <p>
        <strong>Population:</strong>{" "}
        {country.population?.toLocaleString()}
      </p>

      <p>
        <strong>Region:</strong> {country.region}
      </p>

      <p>
        <strong>Subregion:</strong>{" "}
        {country.subregion ?? "N/A"}
      </p>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0] ?? "N/A"}
      </p>

      <p>
        <strong>Languages:</strong>{" "}
        {country.languages
          ? Object.values(country.languages).join(", ")
          : "N/A"}
      </p>

      <p>
        <strong>Currencies:</strong>{" "}
        {country.currencies
          ? Object.values(country.currencies)
              .map((currency) => currency.name)
              .join(", ")
          : "N/A"}
      </p>

      <p>
        <strong>Borders:</strong>{" "}
        {country.borders?.join(", ") ?? "None"}
      </p>
    </div>
  );
}

export default CountryPage;