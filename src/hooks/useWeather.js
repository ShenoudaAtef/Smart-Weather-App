import { useState } from "react"
import axios from "axios";
import { useTranslation } from "react-i18next";

const useWeather = () => {
    const [weather, setWeather] = useState(null);
    const [isloading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const { t } = useTranslation();

    const fetchWeather = async (params, lang) => {
        setIsLoading(true);
        setError(null);

        let lat = params.lat || 0;
        let lon = params.lon || 0;
        const apikey = import.meta.env.VITE_WEATHER_API_KEY;

        try {
            if (params.city) {
                const georesponse = await axios.get(`https://api.openweathermap.org/geo/1.0/direct?q=${params.city}&limit=1&appid=${apikey}&lang=${lang}`);
                if (georesponse.data.length === 0) {
                    throw new Error(t("locationNotFound"));
                }
                localStorage.setItem('city', params.city);
                lat = georesponse.data[0].lat;
                lon = georesponse.data[0].lon;
            }
            const weatherresponse = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric&lang=${lang}`);
            setWeather(weatherresponse.data);
        }
        catch (error) {
            // console.log(error);
            setError(t("failedToFetchData"));
        }
        finally {
            setIsLoading(false);
        }
    }
    return { weather, isloading, error, fetchWeather };
}

export default useWeather;