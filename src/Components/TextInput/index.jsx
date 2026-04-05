import { TextField } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function TextInput(props) {
	const { i18n } = useTranslation();
	const isArabic = i18n.language === "ar";

	return (
		<TextField
			{...props}
			fullWidth
			slotProps={{
				inputLabel: {
					sx: isArabic
						? {
								left: "auto",
								right: 34,
								paddingLeft: "20px",
								transformOrigin: "top right",
								"&.Mui-focused": {
									color: "primary.main",
								},
								"&.MuiFormLabel-filled": {
									color: "primary.main",
								},
							}
						: {
								"&.Mui-focused": {
									color: "primary.main",
								},
								"&.MuiFormLabel-filled": {
									color: "primary.main",
								},
							},
				},
				input: {
					sx: {
						textAlign: isArabic ? "right" : "left",
					},
				},
			}}
			sx={{
				direction: isArabic ? "rtl" : "ltr",

				"& .MuiOutlinedInput-notchedOutline": {
					textAlign: isArabic ? "right" : "left",
				},

				"& .MuiOutlinedInput-root": {
					backgroundColor: "rgba(255,255,255,0.05)",
					borderRadius: "12px",
					"& fieldset": {
						borderColor: "rgba(255,255,255,0.3)",
						legend: {
							textAlign: isArabic ? "right" : "left",
						},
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
					"&.Mui-focused": {
						color: "primary.main",
					},
					"&.MuiFormLabel-filled": {
						color: "primary.main",
					},
				},

				"& .MuiInputBase-input": {
					color: "text.primary",
				},

				...props.sx, // allow user custom styles
			}}
		/>
	);
}
