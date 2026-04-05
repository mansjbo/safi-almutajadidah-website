import { createTheme } from "@mui/material/styles";

const theme = createTheme({
	palette: {
		primary: {
			main: "#062555",
			secondary: "#1e2d44",
		},
		secondary: {
			main: "#0d6ebd",
			text: "#2c2e72",
		},
		background: {
			default: "#e6e6e6",
		},
	},
	typography: {
		fontFamily: " ElMessiri, decotype, sans-serif",
		h2: {
			fontWeight: 700,
		},
		h4: {
			fontWeight: 600,
		},
	},
});

export default theme;
