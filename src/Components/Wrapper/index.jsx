import { Box } from "@mui/material";
import "./index.css";

const Wrapper = ({ children, sx }) => {
	return (
		<Box className={"wrapper"} sx={sx}>
			{children}
		</Box>
	);
};

export default Wrapper;
