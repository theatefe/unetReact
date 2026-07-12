import { useTranslation } from "react-i18next";

export default function DirectionProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { i18n } = useTranslation();

    const isRTL = i18n.language === "fa";

    return (
        <div className="mt-0 pt-0" dir={isRTL ? "rtl" : "ltr"} style={{ direction: isRTL ? "rtl" : "ltr", }}>
            {children}
        </div>
    );
}