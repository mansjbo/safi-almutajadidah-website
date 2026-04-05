import "./assets/fonts/fonts.css";
import {
	Box,
	CssBaseline,
	Fab,
	ThemeProvider,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import themeObject from "./theme/theme";
import "./App.css";
import backgroundImage from "./assets/images/main-bg.jpg";
import Navbar from "./Components/Navbar";
import About from "./Scenes/About";
import Hero from "./Scenes/Hero";
import Products from "./Scenes/Products";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import {
	ArrowBackIosNewRounded,
	ArrowForwardIosRounded,
} from "@mui/icons-material";
import { sections } from "./data/metadata";
import Contact from "./Scenes/Contact";
import Location from "./Scenes/Location";

function App() {
	const { i18n } = useTranslation();
	const [activeIndex, setActiveIndex] = useState(0);
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const totalSections = sections.length;
	return (
		<ThemeProvider theme={themeObject}>
			<CssBaseline />
			<Box dir={i18n.language === "ar" ? "rtl" : "ltr"} className="app-root">
				{/* 🖼️ Image Background */}
				<img className="video-bg" src={backgroundImage} alt="Background" />

				<Navbar onNavigate={setActiveIndex} />

				<div
					className="container"
					style={{
						transform: `translateX(${i18n.language === "ar" ? "" : "-"}${activeIndex * 100}vw)`,
					}}>
					<Hero />
					<About />
					<Products />
					<Location />
					<Contact />
				</div>

				{isMobile && (
					<Fab
						onClick={() => setActiveIndex((prev) => (prev + 1) % totalSections)}
						sx={{
							backgroundColor: "#ffffff4f",
							color: "#fff",
							bottom: "150px",
							right: i18n.language === "ar" ? "calc(100% - 90px)" : "unset",
							left: i18n.language === "en" ? "calc(100% - 90px)" : "unset",
							"&:hover": {
								backgroundColor: "#ffffff2a",
							},
						}}>
						{i18n.language === "ar" ? (
							<ArrowBackIosNewRounded />
						) : (
							<ArrowForwardIosRounded />
						)}
					</Fab>
				)}
			</Box>
		</ThemeProvider>
	);
}

export default App;
