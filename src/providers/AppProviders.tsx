import { ThemeProvider } from "@mui/material/styles";
import { CacheProvider } from "@emotion/react";
import { useTranslation } from "react-i18next";
import { rtlCache } from "../theme/rtlCache";
import { ltrCache } from "../theme/ltrCache";
import { getTheme } from "../theme/theme";

interface Props {
  children: React.ReactNode;
}

export default function AppProviders({ children }: Props) {
  // const { i18n } = useTranslation();
  // const isRTL = i18n.language?.startsWith("fa");

  const theme = getTheme("fa");

  return (
    <CacheProvider value={rtlCache }>
      <ThemeProvider theme={theme}>
        <div dir={"rtl"}>
          {children}
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}