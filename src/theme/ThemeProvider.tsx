import { MantineProvider, type MantineProviderProps } from "@mantine/core";

import type React from "react";
import type { PropsWithChildren } from "react";
import { theme } from "./theme";

export const ThemeProvider: React.FC<
	PropsWithChildren<MantineProviderProps>
> = ({ children, ...mantineProps }) => {
	return (
		<MantineProvider
			theme={theme}
			{...mantineProps}
			deduplicateCssVariables={false}
			withGlobalClasses={false}
			withStaticClasses={false}
		>
			{children}
		</MantineProvider>
	);
};
