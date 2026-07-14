import { useState } from "react";
import { Box, Typography, Divider, CircularProgress } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import dayjs from "dayjs";
import "dayjs/locale/ar";
import "dayjs/locale/en";
import { useTranslation } from "react-i18next";

function WeatherCard({ weather, isloading, error }) {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language.substring(0, 2);
    const [imgError, setImgError] = useState(false);

    if (isloading) {
        return (
            <Box className="w-full max-w-md bg-[#0A3F9D] border border-[#0A3F9D] rounded-[20px] p-5 flex justify-center items-center min-h-62.5">
                <CircularProgress color="inherit" size={60} />
            </Box>
        );
    }

    if (error) {
        return (
            <Box className="w-full max-w-md bg-[#0A3F9D] border border-[#0A3F9D] rounded-[20px] p-5 flex justify-center items-center min-h-62.5">
                <Typography variant="h6" className="text-red-500 text-center">
                    {error}
                </Typography>
            </Box>
        );
    }

    if (!weather) {
        return (
            <Box className="w-full max-w-md bg-[#0A3F9D] border border-[#0A3F9D] rounded-[20px] p-5 flex justify-center items-center min-h-62.5">
                <Typography className="text-center">
                    {t("allowlocation")}
                </Typography>
            </Box>
        );
    }

    const {
        name,
        main: { temp, temp_min, temp_max },
        weather: details,
    } = weather;
    const { description, icon } = details[0];

    return (
        <Box className="w-full max-w-md bg-[#0A3F9D] border border-[#0A3F9D] rounded-[20px] p-5 flex flex-col gap-4 min-h-62.5">
            <Box className="flex items-center justify-between">
                <Typography variant="h4" fontWeight="700">
                    {name}
                </Typography>
                <Typography className="opacity-90">
                    {dayjs().locale(currentLang).format("dddd D MMMM YYYY")}
                </Typography>
            </Box>

            <Divider className="border-white/30 w-full" />

            <Box className="flex justify-between items-center px-2">
                <Box className="flex flex-col gap-2">
                    <Typography variant="h1" component="p" fontWeight="bold">
                        {Math.round(temp)}°
                    </Typography>
                    <Typography variant="h6" className="capitalize">
                        {description}
                    </Typography>
                    <Typography variant="body2" className="opacity-80 mt-1">
                        {t("min")}: {Math.round(temp_min)} | {t("max")}:{" "}
                        {Math.round(temp_max)}
                    </Typography>
                </Box>

                <Box className="relative w-37.5 h-37.5 flex justify-center items-center">
                    {imgError && (
                        <CloudIcon
                            style={{ fontSize: "150px" }}
                            className="absolute text-white/50"
                        />
                    )}
                    <img
                        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
                        alt="weather icon"
                        className="absolute w-full h-full z-10"
                        onError={(e) => {
                            e.target.style.display = "none";
                            setImgError(true);
                        }}
                    />
                </Box>
            </Box>
        </Box>
    );
}

export default WeatherCard;
