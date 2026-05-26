import type { I18n } from "@lingui/core";
import { I18nProvider as LinguiI18nProvider } from "@lingui/react";
import type { PropsWithChildren } from "react";

export const I18nProvider: React.FC<
	PropsWithChildren<{
		i18n: I18n;
	}>
> = ({ children, i18n }) => {
	return <LinguiI18nProvider i18n={i18n}>{children}</LinguiI18nProvider>;
};
