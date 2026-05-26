import type { I18n } from "@lingui/core";
import type { AnyRouter } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";
import { I18nProvider } from "./I18nProvider";

type AdditionalOptions = {
	WrapProvider?: ({
		children,
	}: {
		children: React.ReactNode;
	}) => React.JSX.Element;
};

export type ValidateRouter<TRouter extends AnyRouter> =
	NonNullable<TRouter["options"]["context"]> extends {
		i18n: I18n;
	}
		? TRouter
		: never;

export function routerWithI18n<TRouter extends AnyRouter>(
	router: ValidateRouter<TRouter>,
	i18n: I18n,
	additionalOpts?: AdditionalOptions,
): TRouter {
	const options = router.options;

	router.options = {
		...router.options,
		context: {
			...options.context,
			i18n,
		},

		Wrap: ({ children }: PropsWithChildren) => {
			const OuterWrapper = additionalOpts?.WrapProvider;
			const OriginalWrap = options.Wrap;

			const inner = (
				<I18nProvider i18n={i18n}>
					{OriginalWrap ? <OriginalWrap>{children}</OriginalWrap> : children}
				</I18nProvider>
			);

			return OuterWrapper ? <OuterWrapper>{inner}</OuterWrapper> : inner;
		},
	};

	if (router.isServer) {
		router.options.dehydrate = async () => {
			const dehydrated = await options.dehydrate?.();

			return {
				...dehydrated,
				dehydratedI18n: {
					locale: i18n.locale,
					messages: i18n.messages,
				},
			};
		};
	} else {
		router.options.hydrate = async (dehydrated) => {
			options.hydrate?.(dehydrated);

			i18n.loadAndActivate({
				locale: dehydrated.dehydratedI18n.locale,
				messages: dehydrated.dehydratedI18n.messages,
			});
		};
	}

	return router;
}
