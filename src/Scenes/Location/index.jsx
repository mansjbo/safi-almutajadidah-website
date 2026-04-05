import React from "react";
import Wrapper from "../../Components/Wrapper";
import {
	Box,
	Grid,
	Paper,
	useMediaQuery,
	useTheme,
	Typography,
	Button,
	Card,
	CardContent,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { LocationOn, Public, Schedule } from "@mui/icons-material";
const Location = () => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const { t } = useTranslation();
	return (
		<Wrapper sx={{ padding: "10px", paddingTop: "9.5rem" }} className={"slide"}>
			<Box
				sx={{
					backgroundColor: "#7979799f",
					height: "100%",
					borderRadius: "10px",
					padding: "20px",
					// paddingTop: "40px",
					overflowY: "auto",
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
						<motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.4 }}>
							<div style={{ width: "100%", height: "400px" }}>
								<iframe
									title="Google Map"
									src="https://www.google.com/maps?q=32.40373,14.581843&z=17&output=embed"
									width="100%"
									height="100%"
									style={{ border: 0, borderRadius: "12px" }}
									allowFullScreen=""
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
								/>
							</div>
						</motion.div>
					</Grid>
				</Grid>
			</Box>
		</Wrapper>
	);
};

export default Location;
