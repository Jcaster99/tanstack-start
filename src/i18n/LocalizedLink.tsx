import { type FileRouteTypes, Link } from "@tanstack/react-router";

type LocalizedFullPaths = Extract<FileRouteTypes["to"], `/{-$locale}${string}`>;

type StripLocalePrefix<T extends string> = T extends "/{-$locale}"
	? "/"
	: T extends `/{-$locale}${infer Rest}`
		? Rest
		: never;

export type LocalizedTo = StripLocalePrefix<LocalizedFullPaths>;

type LocalizedLinkProps<TTo extends LocalizedTo> = React.ComponentProps<
	typeof Link
> & {
	to: TTo;
};

export function LocalizedLink<TTo extends LocalizedTo>({
	to,
	...props
}: LocalizedLinkProps<TTo>) {
	const fullPath = to === "/" ? "/{-$locale}" : `/{-$locale}${to}`;
	return <Link to={fullPath} {...props} />;
}
