import { PropsWithChildren } from "react";
import { NextIntlClientProvider } from "next-intl";

export default async function AppProvider({ children }: PropsWithChildren) {
  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
}
