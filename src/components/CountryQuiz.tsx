import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, CheckCircle2, AlertCircle, ArrowRight, Award } from "lucide-react";
import { QuizQuestion } from "../data/countries";

interface CountryQuizProps {
  quizQuestions: QuizQuestion[];
  countryName: string;
  onSuccessSound: () => void;
  onQuizComplete: () => void;
}

export default function CountryQuiz({
  quizQuestions,
  countryName,
  onSuccessSound,
  onQuizComplete,
}: CountryQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [status, setStatus] = useState<"UNANSWERED" | "CORRECT" | "INCORRECT">("UNANSWERED");
  const [completed, setCompleted] = useState(false);

  // Reset local quiz state if the array or country changes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedChoice(null);
    setStatus("UNANSWERED");
    setCompleted(false);
  }, [quizQuestions]);

  if (!quizQuestions || quizQuestions.length === 0) {
    return (
      <div className="text-center p-4 bg-amber-50 rounded-2xl border border-amber-100 text-xs text-amber-700 font-medium">
        საინტერესო ტესტი მზადდება... ✍️
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentIndex];

  const handleChoiceClick = (choiceIndex: number) => {
    if (status === "CORRECT") return; // cannot change after answering correctly
    setSelectedChoice(choiceIndex);

    if (choiceIndex === currentQuestion.correctIndex) {
      setStatus("CORRECT");
      onSuccessSound();
      // If we answered the last question correctly, check if we complete the quiz
      if (currentIndex === quizQuestions.length - 1) {
        setCompleted(true);
        onQuizComplete();
      }
    } else {
      setStatus("INCORRECT");
    }
  };

  const handleNextQuestion = () => {
    setSelectedChoice(null);
    setStatus("UNANSWERED");
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="bg-[#FAF9F5] border-2 border-amber-200 rounded-3xl p-5 md:p-6 shadow-sm overflow-hidden relative">
      {/* Decorative top strip */}
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-amber-400 to-amber-500" />

      <div className="flex justify-between items-center mb-4">
        <span className="text-3xs uppercase tracking-wider font-extrabold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300 animate-pulse" />
          მოგზაურის მინი-ტესტი 🧠✨
        </span>
        <span className="text-xs font-bold text-amber-800">
          კითხვა {currentIndex + 1} / {quizQuestions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {completed ? (
          <motion.div
            key="completed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6 px-4 space-y-4"
          >
            <div className="w-16 h-16 bg-gradient-to-tr from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-3xl mx-auto shadow-md animate-bounce">
              🎓
            </div>
            <h4 className="text-lg font-display font-extrabold text-amber-900">
              ყოჩაღ! ტესტი წარმატებით გაიარე! 🎉🌟
            </h4>
            <p className="text-xs text-[#78350F] leading-relaxed max-w-sm mx-auto">
              შენ შესანიშნავად დაამახსოვრე ყველაფერი {countryName}-ის შესახებ! ახლა ნამდვილი დამოუკიდებელი მკვლევარი ხარ.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Question Text */}
            <h3 className="text-sm md:text-base font-extrabold text-slate-800 leading-snug">
              {currentQuestion.questionKa}
            </h3>

            {/* Answer choices */}
            <div className="grid grid-cols-1 gap-2.5 mt-2">
              {currentQuestion.choicesKa.map((choiceTxt, index) => {
                const isSelected = selectedChoice === index;
                const isCorrectChoice = index === currentQuestion.correctIndex;
                
                let btnStyle = "bg-white border-stone-200 hover:border-amber-300 text-slate-700";
                if (isSelected) {
                  if (status === "CORRECT") {
                    btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-800 ring-2 ring-emerald-300";
                  } else {
                    btnStyle = "bg-red-50 border-red-300 text-red-800 ring-2 ring-red-200 animate-shake";
                  }
                } else if (status === "CORRECT" && isCorrectChoice) {
                  // highlight correct answer in green even if child clicked wrong first
                  btnStyle = "bg-emerald-50 border-emerald-300 text-emerald-800";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleChoiceClick(index)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 text-xs md:text-sm font-bold transition-all duration-200 flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{choiceTxt}</span>
                    {isSelected && status === "CORRECT" && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {isSelected && status === "INCORRECT" && (
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Micro feed-back explanation strings */}
            <div className="h-6 flex items-center">
              {status === "CORRECT" && (
                <p className="text-emerald-600 text-xs font-extrabold flex items-center gap-1 animate-pulse">
                  🌟 ყოჩაღ! პასუხი სწორია!
                </p>
              )}
              {status === "INCORRECT" && (
                <p className="text-red-500 text-xs font-bold flex items-center gap-1">
                  🧸 ოჰო, სცადე სხვა პასუხი!
                </p>
              )}
            </div>

            {/* Next question navigator button */}
            {status === "CORRECT" && currentIndex < quizQuestions.length - 1 && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleNextQuestion}
                className="w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold p-3 rounded-2xl flex items-center justify-center gap-2 text-xs transition-all border-b-2 border-amber-700"
              >
                შემდეგი კითხვა
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
