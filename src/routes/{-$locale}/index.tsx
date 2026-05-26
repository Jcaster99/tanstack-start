import { useLingui } from "@lingui/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { locales } from "#/i18n/config.ts";
import { useLocale } from "#/i18n/hooks.ts";
import { LocalizedLink } from "#/i18n/LocalizedLink.tsx";

export const Route = createFileRoute("/{-$locale}/")({ component: Home });

function Home() {
	const { i18n } = useLingui();
	const { switchLocale } = useLocale();
	return (
		<div className="p-8">
			<h1 className="text-4xl font-bold">
				{i18n._("Welcome to TanStack Start")}
			</h1>
			<p className="mt-4 text-lg">
				Edit <code>src/routes/index.tsx</code> to get started.
			</p>

			<Link to="/{-$locale}/about">Go to About</Link>

			<LocalizedLink to="/about">Go to About (LocalizedLink)</LocalizedLink>

			{locales.map((locale) => (
				<button
					type="button"
					key={locale.code}
					onClick={() => switchLocale(locale.code)}
					title={locale.name}
				>
					{locale.flag}
					<span>{locale.name}</span>
					<span className="hidden sm:inline">{locale.code.toUpperCase()}</span>
				</button>
			))}
		</div>
	);
}
