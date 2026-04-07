import { useQuiz } from "../contexts/QuizContext";

export default function NextButton() {
  const { numQuestions, index, secondsRemaining, dispatch } = useQuiz();

  if (index < numQuestions - 1 && secondsRemaining > 0) {
    return (
      <button 
        className="btn btn-ui" 
        onClick={() => dispatch({ type: 'nextQuestion' })}
      >
        Next
      </button>
    );
  } else if (index === numQuestions - 1) {
    return (
      <button 
        className="btn btn-ui" 
        onClick={() => dispatch({ type: 'finish' })}
      >
        Finish
      </button>
    );
  } else if (index > numQuestions - 1 || secondsRemaining <= 0) {
    return (
      <button 
        className="btn btn-ui" 
        onClick={() => dispatch({ type: 'restart' })}
      >
        Restart Quiz
      </button>
    );
  }
}
