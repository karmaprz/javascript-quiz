import { Card, CardContent, Typography } from "@mui/material";
import { useQuestionsStore } from "./store/questions";
import type { Question as QuestionType } from "./store/types";
// @ts-expect-error: No types available for react-syntax-highlighter
import SyntaxHighlighter from "react-syntax-highlighter";
// @ts-expect-error: No types available for this hljs style import
import { gradientDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

const Question = ({ info }: { info: QuestionType }) => {
	return (
		<Card
			variant="outlined"
			sx={{
				p: 2,
				textAlign: "left",
			}}
		>
			<CardContent>
				<Typography variant="h6">{info.question}</Typography>
				<SyntaxHighlighter language="javascript" style={gradientDark}>
					{info.code}
				</SyntaxHighlighter>
			</CardContent>
		</Card>
	);
};

export const Game = () => {
	const questions = useQuestionsStore((state) => state.questions);
	const currentQuestion = useQuestionsStore((state) => state.currentQuestion);

	const questionInfo = questions[currentQuestion];

	return <Question info={questionInfo} />;
};
