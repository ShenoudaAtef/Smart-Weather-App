import { useState } from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useTranslation } from "react-i18next";

function SearchBar({ onSearch }) {
    const [searchInput, setSearchInput] = useState("");
    const { t } = useTranslation();
    const handleSearchClick = () => {
        if (searchInput.trim() !== "") {
            onSearch(searchInput);
            setSearchInput("");
        }
    };

    return (
        <TextField
            placeholder={t("searchplaceholder")}
            className="bg-white/10 rounded-xl w-full max-w-md border"
            onChange={(e) => setSearchInput(e.target.value)}
            value={searchInput}
            onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon
                                className="text-white cursor-pointer"
                                onClick={handleSearchClick}
                            />
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
}

export default SearchBar;
