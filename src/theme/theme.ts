import { createTheme, type MantineColorsTuple } from "@mantine/core";

const themeColors: MantineColorsTuple = [
	"#f7f3f2",
	"#e8e6e5",
	"#d2c9c6",
	"#bdaaa4",
	"#ab9087",
	"#a17f74",
	"#9d766a",
	"#896459",
	"#7b594e",
	"#5d4037",
];

export const theme = createTheme({
	primaryColor: "themeColors",
	colors: {
		themeColors,
	},
	fontFamily: "Urbanist Variable, sans-serif",
});
