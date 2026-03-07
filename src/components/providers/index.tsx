import { PropsWithChildren } from "react";
import { NextIntlClientProvider } from "next-intl";
import ThemeProvider from "./theme-provider";
import SiteLayout from "../common/website-layout";
import { Toaster } from "../ui/toast";

export default async function AppProvider({ children }: PropsWithChildren) {
  return (
    <NextIntlClientProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <SiteLayout>
          <Toaster />
          {children}
        </SiteLayout>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
