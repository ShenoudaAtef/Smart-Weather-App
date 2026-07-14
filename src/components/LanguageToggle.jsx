import { Box, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

function LanguageToggle({ onToggle }) {
    const { t, i18n } = useTranslation();

    const changeLang = () => {
        // لو اللغة الحالية عربي، خليها إنجليزي، والعكس
        const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
        i18n.changeLanguage(nextLang);
        onToggle(nextLang); // بنبعتها للأب عشان يحدث API الطقس
    };
    return (
        <Box className="flex justify-end w-full max-w-md">
            <Button color="inherit" onClick={changeLang}>
                {t("langButton")}
            </Button>
        </Box>
    );
}

export default LanguageToggle;