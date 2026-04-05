import React from "react";
import Wrapper from "../../Components/Wrapper";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Hero = () => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const { t } = useTranslation();
	return (
		<Wrapper
			// sx={{ padding: "10px", backgroundColor: "orange" }}
			className={"slide"}>
			<Box
				mt={12}
				display={"flex"}
				flexDirection={"column"}
				alignItems={"center"}
				justifyContent={"center"}
				padding={"20px"}
				component={motion.div}
				initial={{ opacity: 0, y: 500 }}
				animate={{ opacity: 1, y: 30 }}
				transition={{ duration: 1.8, ease: "easeOut", delay: 3 }}>
				<Typography
					variant={isMobile ? "h3" : "h1"}
					fontFamily={"decotype"}
					color="primary.main"
					sx={{ textShadow: "0 0 20px #3c5686", padding: "20px" }}>
					{t("hero.title")}
				</Typography>

				<Typography variant={isMobile ? "h5" : "h3"} color="#3c5686">
					{t("hero.subtitle")}
				</Typography>
			</Box>
		</Wrapper>
	);
};

export default Hero;
