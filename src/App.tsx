import "./App.css";
import { Container, Stack, Typography } from "@mui/material";
import { JavaScriptLogo } from "./JavaScriptLogo";
import { Start } from "./Start";
import { useQuestionsStore } from "./store/questions";

function App() {
	const questions = useQuestionsStore((state) => state.questions);
	console.log(questions);

	return (
		<main>
			<Container maxWidth="sm">
				<Stack
					direction="row"
					gap={2}
					alignItems="center"
					justifyContent="center"
				>
					<JavaScriptLogo />
					<Typography variant="h2" component="h1">
						Javascript Quiz
					</Typography>
				</Stack>

				{questions.length === 0 ? <Start /> : <h1>juego</h1>}
			</Container>
		</main>
	);
}

export default App;
