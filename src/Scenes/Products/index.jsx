import React from "react";
import Wrapper from "../../Components/Wrapper";
import {
	Box,
	Typography,
	Card,
	CardContent,
	CardMedia,
	Grid,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { products } from "../../data/products";

const Products = () => {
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
				{/* Title */}
				<Typography
					variant={isMobile ? "h3" : "h2"}
					color="primary.main"
					sx={{
						textAlign: "center",
						marginBottom: "40px",
						fontWeight: 700,
						textShadow: "0 0 20px rgba(6, 37, 85, 0.3)",
					}}
					component={motion.div}
					initial={{ opacity: 0, y: -50 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}>
					{t("products.title", "Our Products")}
				</Typography>

				{/* Products Grid */}
				<Box sx={{ width: "100%", maxWidth: "1400px", padding: "0 20px" }}>
					<Grid
						container
						spacing={3}
						justifyItems="center"
						alignContent="center">
						{products.map((product, index) => (
							<Grid size={{ xs: 12, md: 4 }} key={product.id}>
								<Card
									component={motion.div}
									initial={{ opacity: 0, y: 50 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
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
										overflow: "hidden",
										transition: "all 0.3s ease",
										"&:hover": {
											transform: "translateY(-8px)",
											boxShadow: "0 20px 40px rgba(6, 37, 85, 0.2)",
											borderColor: "primary.main",
										},
									}}>
									<CardMedia
										component="img"
										height="250"
										image={product.image}
										alt={product.name}
										sx={{
											objectFit: "cover",
											backgroundColor: "background.default",
										}}
									/>
									<CardContent
										sx={{
											flexGrow: 1,
											display: "flex",
											flexDirection: "column",
											justifyContent: "space-between",
											padding: "24px",
										}}>
										<Box>
											<Typography
												variant="h6"
												component="h3"
												color="primary.main"
												sx={{
													fontWeight: 600,
													marginBottom: "12px",
													fontSize: "1.1rem",
												}}>
												{t(product.nameKey)}
											</Typography>
											<Typography
												variant="body2"
												color="text.secondary"
												sx={{
													marginBottom: "16px",
													lineHeight: 1.6,
												}}>
												{t(product.descriptionKey)}
											</Typography>
										</Box>
										<Typography
											variant="h6"
											color="secondary.main"
											sx={{
												fontWeight: 700,
												alignSelf: "flex-start",
											}}>
											{t(product.priceKey)}
										</Typography>
									</CardContent>
								</Card>
							</Grid>
						))}
					</Grid>
				</Box>
			</Box>
		</Wrapper>
	);
};

export default Products;
