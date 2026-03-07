import { useCallback } from "react";
import { useFormatter } from "next-intl";
import { SupportedCurrency } from "@/@types";

interface useCurrencyFormatterProps {
  currency?: SupportedCurrency;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  useGrouping?: boolean;
}

interface FormatCurrencyOptions extends Intl.NumberFormatOptions {
  currency?: SupportedCurrency;
}

export function useCurrencyFormatter(config: useCurrencyFormatterProps) {
  const formatter = useFormatter();

  const {
    currency: defaultCurrency = "USD",
    minimumFractionDigits,
    maximumFractionDigits,
    useGrouping = true,
  } = config || {};

  const formatCurrency = useCallback(
    (value: number | bigint, options?: FormatCurrencyOptions) => {
      const currency = options?.currency ?? defaultCurrency;

      try {
        return formatter.number(value, {
          style: "currency",
          currency,
          useGrouping,
          minimumFractionDigits,
          maximumFractionDigits,
        });
      } catch (error) {
        if (process.env.NODE_ENV !== "production") {
          console.error("Currency formatting failed", {
            value,
            currency,
            options,
            error,
          });
        }

        return `${currency} ${value}`;
      }
    },
    [formatter, defaultCurrency, minimumFractionDigits, maximumFractionDigits, useGrouping],
  );

  const formatCompactCurrency = useCallback(
    (value: number | bigint, currency?: SupportedCurrency) => {
      try {
        return formatter.number(value, {
          style: "currency",
          currency: currency ?? defaultCurrency,
          notation: "compact",
        });
      } catch {
        return `${currency ?? defaultCurrency} ${value}`;
      }
    },
    [formatter, defaultCurrency],
  );

  const formatAccounting = useCallback(
    (value: number | bigint, currency?: SupportedCurrency) => {
      try {
        return formatter.number(value, {
          style: "currency",
          currency: currency ?? defaultCurrency,
          currencySign: "accounting",
        });
      } catch {
        return `${currency ?? defaultCurrency} ${value}`;
      }
    },
    [formatter, defaultCurrency],
  );

  return {
    formatCurrency,
    formatCompactCurrency,
    formatAccounting,
  };
}
