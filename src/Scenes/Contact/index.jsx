import React, { useState } from "react";
import Wrapper from "../../Components/Wrapper";
import {
	Box,
	Typography,
	TextField,
	Button,
	Grid,
	Card,
	CardContent,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Email, Phone, LocationOn, Send } from "@mui/icons-material";
import TextInput from "../../Components/TextInput";

const Contact = () => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const { t, i18n } = useTranslation();

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Form submitted:", formData);
		setFormData({ name: "", email: "", message: "" });
	};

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
				{/* Header Section */}
				<Box textAlign="center" mb={6}>
					<motion.div
						initial={{ opacity: 0, y: -30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}>
						<Typography
							variant={isMobile ? "h3" : "h2"}
							fontFamily={"decotype"}
							color="primary.main"
							sx={{
								textShadow: "0 0 20px #3c5686",
								mb: 2,
							}}>
							{t("contact.title")}
						</Typography>
						<Typography
							variant="h5"
							color="#3c5686"
							sx={{ mb: 1, fontWeight: 600 }}>
							{t("contact.subtitle")}
						</Typography>
						<Typography
							variant="body1"
							color="text.secondary"
							sx={{ maxWidth: "600px", mx: "auto" }}>
							{t("contact.description")}
						</Typography>
					</motion.div>
				</Box>

				<Grid container spacing={4}>
					{/* Contact Information */}
					<Grid size={{ xs: 12, md: 4 }}>
						<motion.div
							initial={{ opacity: 0, x: -50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.2 }}>
							<Card
								sx={{
									height: "100%",
									background:
										"linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
									backdropFilter: "blur(10px)",
									border: "1px solid rgba(255,255,255,0.2)",
									borderRadius: "16px",
									boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
								}}>
								<CardContent sx={{ p: 3 }}>
									<Typography
										variant="h5"
										color="primary.main"
										gutterBottom
										sx={{ fontWeight: 600, mb: 3 }}>
										{t("contact.contactInfo")}
									</Typography>

									<Box
										sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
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
											<Email
												color="primary"
												sx={{ mr: 2, fontSize: "1.8rem" }}
											/>
											<Box>
												<Typography
													variant="subtitle2"
													color="primary.main"
													sx={{ fontWeight: 600 }}>
													{t("contact.emailLabel")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("contact.emailValue")}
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
											<Phone
												color="primary"
												sx={{ mr: 2, fontSize: "1.8rem" }}
											/>
											<Box>
												<Typography
													variant="subtitle2"
													color="primary.main"
													sx={{ fontWeight: 600 }}>
													{t("contact.phoneLabel")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("contact.phoneValue")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("contact.secondPhoneValue")}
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
											<LocationOn
												color="primary"
												sx={{ mr: 2, fontSize: "1.8rem" }}
											/>
											<Box>
												<Typography
													variant="subtitle2"
													color="primary.main"
													sx={{ fontWeight: 600 }}>
													{t("contact.locationLabel")}
												</Typography>
												<Typography variant="body2" color="text.secondary">
													{t("contact.locationValue")}
												</Typography>
											</Box>
										</Box>
									</Box>
								</CardContent>
							</Card>
						</motion.div>
					</Grid>

					{/* Contact Form */}
					<Grid size={{ xs: 12, md: 8 }}>
						<motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.4 }}>
							<Card
								sx={{
									background:
										"linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
									backdropFilter: "blur(10px)",
									border: "1px solid rgba(255,255,255,0.2)",
									borderRadius: "16px",
									boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
									width: "100%",
								}}>
								<CardContent sx={{ p: 3 }}>
									<Typography
										variant="h5"
										color="primary.main"
										gutterBottom
										sx={{ fontWeight: 600, mb: 3 }}>
										{t("contact.send")}
									</Typography>

									<Box
										component="form"
										onSubmit={handleSubmit}
										sx={{
											display: "flex",
											flexDirection: "column",
											gap: 2,
										}}>
										<TextInput
											label={t("contact.name")}
											name="name"
											value={formData.name}
											onChange={handleChange}
											required
											fullWidth
											variant="outlined"
											sx={{
												"& .MuiOutlinedInput-root": {
													backgroundColor: "rgba(255,255,255,0.05)",
													borderRadius: "12px",
													"& fieldset": {
														borderColor: "rgba(255,255,255,0.3)",
													},
													"&:hover fieldset": {
														borderColor: "primary.main",
													},
													"&.Mui-focused fieldset": {
														borderColor: "primary.main",
													},
												},
												"& .MuiInputLabel-root": {
													color: "text.secondary",
												},
												"& .MuiInputBase-input": {
													color: "text.primary",
												},
											}}
										/>

										<TextInput
											label={t("contact.email")}
											name="email"
											type="email"
											value={formData.email}
											onChange={handleChange}
											required
											fullWidth
											variant="outlined"
											sx={{
												"& .MuiOutlinedInput-root": {
													backgroundColor: "rgba(255,255,255,0.05)",
													borderRadius: "12px",
													"& fieldset": {
														borderColor: "rgba(255,255,255,0.3)",
													},
													"&:hover fieldset": {
														borderColor: "primary.main",
													},
													"&.Mui-focused fieldset": {
														borderColor: "primary.main",
													},
												},
												"& .MuiInputLabel-root": {
													color: "text.secondary",
												},
												"& .MuiInputBase-input": {
													color: "text.primary",
												},
											}}
										/>

										<TextInput
											label={t("contact.message")}
											name="message"
											value={formData.message}
											onChange={handleChange}
											required
											fullWidth
											multiline
											rows={4}
											variant="outlined"
											sx={{
												"& .MuiOutlinedInput-root": {
													backgroundColor: "rgba(255,255,255,0.05)",
													borderRadius: "12px",
													"& fieldset": {
														borderColor: "rgba(255,255,255,0.3)",
													},
													"&:hover fieldset": {
														borderColor: "primary.main",
													},
													"&.Mui-focused fieldset": {
														borderColor: "primary.main",
													},
												},
												"& .MuiInputLabel-root": {
													color: "text.secondary",
												},
												"& .MuiInputBase-input": {
													color: "text.primary",
												},
											}}
										/>

										<Button
											type="submit"
											variant="contained"
											color="primary"
											size="large"
											spacing={2}
											{...(i18n.language === "ar"
												? { endIcon: <Send /> }
												: { startIcon: <Send /> })}
											sx={{
												mt: 1,
												borderRadius: "12px",
												padding: "10px 20px",
												fontSize: "1rem",
												fontWeight: 600,
												background:
													"linear-gradient(45deg, #3c5686 30%, #5c7cfa 90%)",
												boxShadow: "0 3px 5px 2px rgba(60, 86, 134, .3)",
												transition: "all 0.3s ease",
												"&:hover": {
													background:
														"linear-gradient(45deg, #5c7cfa 30%, #3c5686 90%)",
													transform: "translateY(-2px)",
													boxShadow: "0 6px 10px 2px rgba(60, 86, 134, .3)",
												},
											}}
											component={motion.button}
											whileHover={{ scale: 1.02 }}
											whileTap={{ scale: 0.98 }}>
											{t("contact.send")}
										</Button>
									</Box>
								</CardContent>
							</Card>
						</motion.div>
					</Grid>
				</Grid>
			</Box>
		</Wrapper>
	);
};

export default Contact;
