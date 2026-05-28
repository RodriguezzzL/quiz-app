import MainCard from "./Components/MainCard";
type Question = {
  question: string;
  answer: string;
};
function App() {
  const questionCard: Question[] = [
    {
      question: "Whats the capital of Mexico?",
      answer: "Mexico City",
    },
    {
      question: "whats my favorite color?",
      answer: "blue",
    },
    {
      question: "what city do you live in?",
      answer: "hemet",
    },
  ];
  return (
    <>
      <MainCard questions={questionCard} />
    </>
  );
}

export default App;
