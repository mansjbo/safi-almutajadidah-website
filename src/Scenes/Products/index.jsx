import React, { useState } from "react";
import Wrapper from "../../Components/Wrapper";
import {
	Box,
	Typography,
	Card,
	CardContent,
	CardMedia,
	IconButton,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { products } from "../../data/products";

const Products = () => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const { t } = useTranslation();
	const [currentIndex, setCurrentIndex] = useState(0);

	const nextSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === products.length - 1 ? 0 : prevIndex + 1,
		);
	};

	const prevSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? products.length - 1 : prevIndex - 1,
		);
	};

	const goToSlide = (index) => {
		setCurrentIndex(index);
	};

	return (
		<Wrapper className={"slide"}>
			<Box
				sx={{
					height: "100vh",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					padding: "20px",
					position: "relative",
					overflow: "hidden",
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

				{/* Carousel Container */}
				<Box
					sx={{
						position: "relative",
						width: "100%",
						maxWidth: "1200px",
						height: isMobile ? "400px" : "500px",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
					}}>
					{/* Navigation Buttons */}
					<IconButton
						onClick={prevSlide}
						sx={{
							position: "absolute",
							left: isMobile ? "10px" : "20px",
							zIndex: 2,
							backgroundColor: "rgba(6, 37, 85, 0.8)",
							color: "white",
							"&:hover": {
								backgroundColor: "primary.main",
							},
						}}
						component={motion.div}
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.9 }}>
						<ChevronLeft fontSize={isMobile ? "medium" : "large"} />
					</IconButton>

					<IconButton
						onClick={nextSlide}
						sx={{
							position: "absolute",
							right: isMobile ? "10px" : "20px",
							zIndex: 2,
							backgroundColor: "rgba(6, 37, 85, 0.8)",
							color: "white",
							"&:hover": {
								backgroundColor: "primary.main",
							},
						}}
						component={motion.div}
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.9 }}>
						<ChevronRight fontSize={isMobile ? "medium" : "large"} />
					</IconButton>

					{/* Product Cards Container */}
					<Box
						sx={{
							display: "flex",
							width: "100%",
							height: "100%",
							position: "relative",
						}}>
						{products.map((product, index) => (
							<Card
								key={product.id}
								component={motion.div}
								initial={{ opacity: 0, scale: 0.8 }}
								animate={{
									opacity: index === currentIndex ? 1 : 0.3,
									scale: index === currentIndex ? 1 : 0.8,
									x: `${(index - currentIndex) * 100}%`,
								}}
								transition={{ duration: 0.5 }}
								sx={{
									position: "absolute",
									width: isMobile ? "280px" : "400px",
									height: "100%",
									display: "flex",
									flexDirection: "column",
									boxShadow:
										index === currentIndex
											? "0 20px 40px rgba(6, 37, 85, 0.3)"
											: "0 10px 20px rgba(0, 0, 0, 0.1)",
									borderRadius: "16px",
									overflow: "hidden",
									border: index === currentIndex ? "2px solid" : "none",
									borderColor: "primary.main",
								}}>
								<CardMedia
									component="img"
									height={isMobile ? "200" : "100%"}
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
											variant="h5"
											component="h3"
											color="primary.main"
											sx={{
												fontWeight: 600,
												marginBottom: "8px",
												fontSize: isMobile ? "1.2rem" : "1.5rem",
											}}>
											{product.name}
										</Typography>
										<Typography
											variant="body1"
											color="text.secondary"
											sx={{
												marginBottom: "16px",
												lineHeight: 1.6,
											}}>
											{product.description}
										</Typography>
									</Box>
									<Typography
										variant="h6"
										color="secondary.main"
										sx={{
											fontWeight: 700,
											alignSelf: "flex-start",
										}}>
										{product.price}
									</Typography>
								</CardContent>
							</Card>
						))}
					</Box>
				</Box>

				{/* Dots Indicator */}
				<Box
					sx={{
						display: "flex",
						justifyContent: "center",
						marginTop: "30px",
						gap: "8px",
					}}>
					{products.map((_, index) => (
						<Box
							key={index}
							onClick={() => goToSlide(index)}
							sx={{
								width: "12px",
								height: "12px",
								borderRadius: "50%",
								backgroundColor:
									index === currentIndex
										? "primary.main"
										: "rgba(6, 37, 85, 0.3)",
								cursor: "pointer",
								transition: "all 0.3s ease",
								"&:hover": {
									backgroundColor: "primary.main",
									transform: "scale(1.2)",
								},
							}}
							component={motion.div}
							whileHover={{ scale: 1.2 }}
							whileTap={{ scale: 0.8 }}
						/>
					))}
				</Box>
			</Box>
		</Wrapper>
	);
};

export default Products;
