import React, { useEffect, useState } from "react";
import Wrapper from "../../Components/Wrapper";
import {
	Box,
	Typography,
	Button,
	Grid,
	Card,
	CardContent,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
	LocationOn,
	Public,
	Schedule,
	ArrowForward,
} from "@mui/icons-material";

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl:
		"https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
	iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
	shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const Location = () => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const { t } = useTranslation();
	const [mapReady, setMapReady] = useState(false);

	// 🔹 Specific location coordinates from Google Maps
	const specificLocation = {
		lat: 32.40373, // latitude
		lng: 14.581843, // longitude
		label: "Safi Almutajadidah - مستلزمات الأم والطفل", // popup text in both languages
	};

	console.log(
		"Location component rendering with coordinates:",
		specificLocation,
	);

	useEffect(() => {
		console.log("Location component mounted");
		// Delay map rendering to ensure DOM is ready
		const timer = setTimeout(() => {
			setMapReady(true);
		}, 100);
		return () => {
			console.log("Location component unmounted");
			clearTimeout(timer);
		};
	}, []);

	return (
		<Wrapper sx={{ padding: "10px", paddingTop: "9.5rem" }} className={"slide"}>
			<Box
				sx={{
					backgroundColor: "#79797960",
					height: "100%",
					borderRadius: "20px",
					padding: isMobile ? "20px" : "40px",
					overflowY: "auto",
					position: "relative",
				}}>
				<Box textAlign="center" mb={6}>
					<motion.div
						initial={{ opacity: 0, y: -30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}>
						<Typography
							variant={isMobile ? "h3" : "h2"}
							fontFamily={"decotype"}
							color="primary.main"
							sx={{ textShadow: "0 0 20px #3c5686", mb: 2 }}>
							{t("location.title")}
						</Typography>
						<Typography
							variant="h5"
							color="#3c5686"
							sx={{ mb: 1, fontWeight: 600 }}>
							{t("location.subtitle")}
						</Typography>
						<Typography
							variant="body1"
							color="text.secondary"
							sx={{ maxWidth: "600px", mx: "auto" }}>
							{t("location.description")}
						</Typography>
					</motion.div>
				</Box>

				<Grid container spacing={4} alignItems="stretch">
					<Grid size={{ xs: 12, md: 4 }}>
						<motion.div
							initial={{ opacity: 0, x: -50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.2 }}>
							<Card
								sx={{
									height: "100%",
									display: "flex",
									flexDirection: "column",
									background:
										"linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
									backdropFilter: "blur(10px)",
									border: "1px solid rgba(255,255,255,0.2)",
									borderRadius: "16px",
									boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
								}}>
								<CardContent sx={{ p: 3, flexGrow: 1 }}>
									<Typography
										variant="h5"
										color="primary.main"
										sx={{ fontWeight: 600, mb: 3 }}>
										{t("location.addressLabel")}
									</Typography>

									<Box
										sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
										<Box
											display="flex"
											alignItems="center"
											sx={{
												p: 2,
												borderRadius: "12px",
												backgroundColor: "rgba(255,255,255,0.05)",
												transition: "all 0.3s ease",
												"&:hover": {
													backgroundColor: "rgba(255,255,255,0.1)",
													transform: "translateY(-2px)",
												},
											}}>
											<LocationOn
												color="primary"
												sx={{ mr: 2, fontSize: "2rem" }}
											/>
											<Box>
												<Typography
													variant="subtitle2"
													color="primary.main"
													sx={{ fontWeight: 600 }}>
													{t("location.addressLabel")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("location.addressValue")}
												</Typography>
											</Box>
										</Box>

										<Box
											display="flex"
											alignItems="center"
											sx={{
												p: 2,
												borderRadius: "12px",
												backgroundColor: "rgba(255,255,255,0.05)",
												transition: "all 0.3s ease",
												"&:hover": {
													backgroundColor: "rgba(255,255,255,0.1)",
													transform: "translateY(-2px)",
												},
											}}>
											<Schedule
												color="primary"
												sx={{ mr: 2, fontSize: "2rem" }}
											/>
											<Box>
												<Typography
													variant="subtitle2"
													color="primary.main"
													sx={{ fontWeight: 600 }}>
													{t("location.hoursLabel")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("location.hoursValue")}
												</Typography>
											</Box>
										</Box>

										<Box
											display="flex"
											alignItems="center"
											sx={{
												p: 2,
												borderRadius: "12px",
												backgroundColor: "rgba(255,255,255,0.05)",
												transition: "all 0.3s ease",
												"&:hover": {
													backgroundColor: "rgba(255,255,255,0.1)",
													transform: "translateY(-2px)",
												},
											}}>
											<Public
												color="primary"
												sx={{ mr: 2, fontSize: "2rem" }}
											/>
											<Box>
												<Typography
													variant="subtitle2"
													color="primary.main"
													sx={{ fontWeight: 600 }}>
													{t("location.mapLabel")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("location.mapDescription")}
												</Typography>
											</Box>
										</Box>
									</Box>
								</CardContent>
							</Card>
						</motion.div>
					</Grid>

					<Grid size={{ xs: 12, md: 8 }}>
						<div
							style={{ height: "400px", width: "100%", position: "relative" }}>
							{mapReady ? (
								<MapContainer
									center={[32.40373, 14.581843]}
									zoom={15}
									style={{ height: "100%", width: "100%" }}
									whenReady={() => console.log("Map is ready!")}>
									<TileLayer
										url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
										attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
									/>
									<Marker position={[32.40373, 14.581843]}>
										<Popup>Safi Almutajadidah - مستلزمات الأم والطفل</Popup>
									</Marker>
								</MapContainer>
							) : (
								<div
									style={{
										height: "100%",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										backgroundColor: "#f0f0f0",
										borderRadius: "8px",
									}}>
									<p>Loading map...</p>
								</div>
							)}
						</div>
						{/* <motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.4 }}>
							<Card
								sx={{
									width: "100%",
									height: "100%",
									display: "flex",
									flexDirection: "column",
									background:
										"linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
									backdropFilter: "blur(10px)",
									border: "1px solid rgba(255,255,255,0.2)",
									borderRadius: "16px",
									boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
								}}>
								<CardContent sx={{ p: 3, flexGrow: 1 }}>
									<Box
										sx={{
											borderRadius: "16px",
											height: "100%",
											backgroundImage:
												"linear-gradient(180deg, rgba(60,86,134,0.15), rgba(92,124,250,0.05)), url('https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80')",
											backgroundSize: "cover",
											backgroundPosition: "center",
											position: "relative",
										}}>
										<Box
											sx={{
												position: "absolute",
												top: 0,
												left: 0,
												right: 0,
												height: "100%",
												background:
													"linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.45))",
												borderRadius: "16px",
											}}
										/>
										<Box
											sx={{
												position: "relative",
												height: "100%",
												display: "flex",
												flexDirection: "column",
												justifyContent: "space-between",
												p: 3,
											}}>
											<Box>
												<Typography
													variant="h5"
													color="#fff"
													sx={{ fontWeight: 700, mb: 1 }}>
													{t("location.mapTitle")}
												</Typography>
												<Typography
													variant="body2"
													color="#e7e7ff"
													sx={{ maxWidth: "420px", lineHeight: 1.7 }}>
													{t("location.mapDescription")}
												</Typography>
											</Box>
											<Button
												component="a"
												href="https://maps.google.com?q=Zliten+Libya"
												target="_blank"
												variant="contained"
												color="secondary"
												sx={{
													mt: 3,
													borderRadius: "12px",
													fontWeight: 700,
													textTransform: "none",
												}}>
												{t("location.mapLink")}
											</Button>
										</Box>
									</Box>
								</CardContent>
							</Card>
						</motion.div> */}
					</Grid>
				</Grid>
			</Box>
		</Wrapper>
	);
};

export default Location;
