import { useState } from "react";
import { useForm } from "react-hook-form";
import "./MainCard.css";

type FormData = {
  answer: string;
};
type Question = {
  question: string;
  answer: string;
};

type Props = {
  questions: Question[];
};

const MainCard = ({ questions }: Props) => {
  const { register, handleSubmit } = useForm<FormData>();
  const [score, setScore] = useState(0);

  const onSubmit = (data: FormData) => {
    if (questions[currentIndex].answer === data.answer) {
      setScore((prev) => prev + 1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      alert("Incorrect answer!");
    }
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion = questions[currentIndex];

  return (
    <>
      <div className="container">
        <div className="card">
          <h1 className="">Score: {score}</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <p className="question">{currentQuestion.question}</p>
            <input type="text" placeholder="Answer" className="answerInput" {...register("answer")} />
            <button className="submit">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default MainCard;
