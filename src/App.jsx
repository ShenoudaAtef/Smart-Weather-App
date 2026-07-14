import { useEffect } from "react";
import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import useWeather from "./hooks/useWeather";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import LanguageToggle from "./components/LanguageToggle";
import "./App.css";

function App() {
    const { i18n } = useTranslation();
    const { weather, isloading, error, fetchWeather } = useWeather();
    const currentLang = i18n.language;

    useEffect(() => {
        const storedCity = localStorage.getItem("city");
        if (storedCity) {
            fetchWeather({ city: storedCity }, currentLang);
        } else {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    fetchWeather(
                        { lat: latitude, lon: longitude },
                        currentLang,
                    );
                },
                () => {},
            );
        }
    }, []);

    const handleSearch = (cityToSearch) => {
        fetchWeather({ city: cityToSearch }, currentLang);
    };

    const handleLanguageToggle = (newLang) => {
        if (weather) {
            fetchWeather(
                { lat: weather.coord.lat, lon: weather.coord.lon },
                newLang,
            );
        }
    };

    return (
        <Container
            dir={currentLang === "ar" ? "rtl" : "ltr"}
            maxWidth="sm"
            className="h-screen items-center flex flex-col justify-center text-white gap-3"
        >
            <SearchBar onSearch={handleSearch} />

            <WeatherCard
                weather={weather}
                isloading={isloading}
                error={error}
            />

            <LanguageToggle onToggle={handleLanguageToggle} />
        </Container>
    );
}

export default App;
