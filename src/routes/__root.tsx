import type { I18n } from "@lingui/core";
import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { ThemeProvider } from "#/theme/ThemeProvider.tsx";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import appCss from "../theme/styles.css?url";

interface MyRouterContext {
	queryClient: QueryClient;
	i18n: I18n;
	defaultColorScheme: "light" | "dark";
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	loader: async ({ context }) => {
		const { i18n } = context;
		return {
			title: i18n._("Welcome to TanStack Start"),
			description: i18n._(
				"Dex is your personal AI assistant for everyday tasks and questions.",
			),
		};
	},
	head: ({ loaderData }) => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: loaderData?.title,
			},
			{
				name: "description",
				content: loaderData?.description,
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: () => <p>Not Found</p>,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	const { i18n, defaultColorScheme } = Route.useRouteContext();
	return (
		<html lang={i18n.locale} {...mantineHtmlProps}>
			<head>
				<HeadContent />
				<ColorSchemeScript defaultColorScheme={defaultColorScheme} />
			</head>
			<body>
				<ThemeProvider defaultColorScheme={defaultColorScheme}>
					{children}
				</ThemeProvider>

				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						TanStackQueryDevtools,
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
