import React from "react";
import Wrapper from "../../Components/Wrapper";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";

const About = () => {
	const { t } = useTranslation();
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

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
				<Typography
					variant="h2"
					color="primary.main"
					pb={2}
					// sx={{ textShadow: "0 0 10px #70a7fa" }}
				>
					{t("about.title")}
				</Typography>

				<Box width={isMobile ? "100%" : "90%"} margin={"0 auto"}>
					<Typography
						variant={isMobile ? "p" : "h6"}
						component={"p"}
						lineHeight={isMobile ? 1.3 : 2.5}
						color="#fff">
						{t("about.description.p1")}
					</Typography>

					<Typography
						variant={isMobile ? "p" : "h6"}
						component={"p"}
						lineHeight={isMobile ? 1.3 : 2.5}
						color="#fff">
						{t("about.description.p2")}
					</Typography>

					<Typography
						variant={isMobile ? "p" : "h6"}
						component={"p"}
						lineHeight={isMobile ? 1.3 : 2.5}
						color="#fff">
						{t("about.description.p3")}
					</Typography>

					<Typography
						variant={isMobile ? "p" : "h6"}
						component={"p"}
						lineHeight={isMobile ? 1.3 : 2.5}
						color="#fff">
						{t("about.description.p4")}
					</Typography>
				</Box>
			</Box>
		</Wrapper>
	);
};

export default About;
