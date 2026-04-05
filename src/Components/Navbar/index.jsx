import {
	AppBar,
	Box,
	Button,
	Toolbar,
	Stack,
	IconButton,
	Drawer,
	List,
	ListItem,
	ListItemButton,
	ListItemText,
	useMediaQuery,
	Menu,
	MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import logo from "../../assets/images/logo.png";
import { useTranslation } from "react-i18next";
import { LanguageRounded } from "@mui/icons-material";
import { sections } from "../../data/metadata";

export default function Navbar({ onNavigate }) {
	// const [offsetY, setOffsetY] = useState(25);
	const [open, setOpen] = useState(false);
	const { t, i18n } = useTranslation();

	const [anchorEl, setAnchorEl] = useState(null);
	const openLanguageMenu = Boolean(anchorEl);

	const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
	const handleMenuClose = () => setAnchorEl(null);

	const switchLanguage = (lng) => {
		i18n.changeLanguage(lng);
		handleMenuClose();
	};

	// Current language info
	const currentLang = i18n.language === "ar" ? "ar" : "en";
	const langMap = {
		en: { flag: "EN", label: "English" },
		ar: { flag: "ع", label: "العربية" },
	};

	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const navigateTo = (index) => {
		onNavigate(index);
		setOpen(false);
	};

	return (
		<>
			<AppBar
				elevation={0}
				sx={{
					position: "fixed",
					top: "20px",
					left: "50%",
					transform: "translateX(-50%)",
					width: "75%",
					//   maxWidth: "1200px",
					borderRadius: 2,
					transition: "top 0.3s ease, width 0.9s ease",
					bgcolor: "rgba(255, 255, 255, 0.06)",
					backdropFilter: "blur(10px)",
				}}>
				<Toolbar sx={{ justifyContent: "space-between" }}>
					{/* LOGO */}
					<Box>
						<Button
							// onClick={() => scrollToSection("hero")}
							sx={{ fontWeight: 700 }}>
							<img src={logo} alt="Logo" height="60" />
						</Button>
					</Box>

					{/* DESKTOP NAV */}
					{!isMobile && (
						<>
							<Stack direction="row" spacing={1} flexGrow={1}>
								{sections.map((s) => (
									<Button
										key={s.index}
										onClick={() => navigateTo(s.index)}
										sx={{ color: "secondary.main", fontSize: "1.3rem" }}>
										{t(`navbar.${s.label.toLowerCase()}`)}
									</Button>
								))}
							</Stack>

							<Box display="flex" alignItems="center" gap={1}>
								{/* 🌐 Language Toggler */}
								<IconButton
									onClick={handleMenuOpen}
									sx={{
										color: "#fff", // icon color
									}}>
									{/* Show current flag or fallback icon */}
									<span
										style={{
											fontSize: "1.4rem",
											margin: "0 5px",
											// color: "#fff",
										}}>
										{langMap[currentLang]?.flag}
									</span>
									<LanguageRounded />
								</IconButton>
								<Menu
									anchorEl={anchorEl}
									open={openLanguageMenu}
									onClose={handleMenuClose}
									PaperProps={{
										sx: {
											borderRadius: 2,
											minWidth: 150,
											mt: 1,
											overflow: "hidden",
											color: "white",
											backgroundColor: "#ffffff6e",
										},
									}}>
									{Object.entries(langMap).map(([lng, { flag, label }]) => (
										<MenuItem
											key={lng}
											onClick={() => switchLanguage(lng)}
											selected={i18n.language === lng}
											sx={{
												fontWeight: i18n.language === lng ? "bold" : "normal",
											}}>
											<span style={{ marginRight: 8 }}>{flag}</span>
											{label}
										</MenuItem>
									))}
								</Menu>
							</Box>
						</>
					)}

					{/* MOBILE MENU BUTTON */}
					{isMobile && (
						<IconButton onClick={() => setOpen(true)} sx={{ color: "white" }}>
							<MenuIcon />
						</IconButton>
					)}
				</Toolbar>
			</AppBar>

			{/* MOBILE DRAWER */}
			<Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
				<Box sx={{ width: 260, paddingTop: 4 }} role="presentation">
					<Box sx={{ display: "flex", justifyContent: "center" }}>
						<img src={logo} alt="Logo" height="70" margin="0 auto" />
					</Box>

					<List>
						{sections.map((s) => (
							<ListItem key={s.id} disablePadding>
								<ListItemButton onClick={() => navigateTo(s.index)}>
									<ListItemText
										sx={{ textAlign: "center" }}
										primary={t(
											`navbar.${s.label.toLowerCase().replace(" ", "")}`,
										)}
									/>
								</ListItemButton>
							</ListItem>
						))}
					</List>

					<Box
						display="flex"
						alignItems="center"
						justifyContent="center"
						gap={1}>
						{/* 🌐 Language Toggler */}
						<IconButton onClick={handleMenuOpen}>
							{/* Show current flag or fallback icon */}
							<span style={{ fontSize: "1.4rem", margin: "0 5px" }}>
								{langMap[currentLang]?.flag}
							</span>
							<LanguageRounded />
						</IconButton>
						<Menu
							anchorEl={anchorEl}
							open={openLanguageMenu}
							onClose={handleMenuClose}
							PaperProps={{
								sx: {
									borderRadius: 2,
									minWidth: 150,
									mt: 1,
									overflow: "hidden",
								},
							}}>
							{Object.entries(langMap).map(([lng, { flag, label }]) => (
								<MenuItem
									key={lng}
									onClick={() => switchLanguage(lng)}
									selected={i18n.language === lng}
									sx={{
										fontWeight: i18n.language === lng ? "bold" : "normal",
									}}>
									<span style={{ marginRight: 8 }}>{flag}</span>
									{label}
								</MenuItem>
							))}
						</Menu>
					</Box>
				</Box>
			</Drawer>
		</>
	);
}
