import { Button } from "@mui/material";
import { useQuestionsStore } from "./store/questions";

export const Start = () => {
	const { fetchQuestions } = useQuestionsStore();

	const handleClick = () => {
		fetchQuestions(5);
	};

	return (
		<Button onClick={handleClick} variant="contained">
			Start!
		</Button>
	);
};
