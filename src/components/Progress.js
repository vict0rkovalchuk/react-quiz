import { useQuiz } from "../contexts/QuizContext";

export default function Progress() {
  const { numQuestions, maxPossiblePoints, index, answer, points } = useQuiz();

  return (
    <header className="progress">
      <progress max={numQuestions} value={index + Number(answer !== null)}></progress>

      <p>Question <strong>{index + 1}</strong> / {numQuestions}</p>
      <p><strong>{points}</strong> / {maxPossiblePoints}</p>
    </header>
  );
}
