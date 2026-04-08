import { useState } from 'react';
import { Award, CheckCircle, XCircle, Sparkles, RefreshCw } from 'lucide-react';

export default function LoveQuiz() {
  const questions = [
    {
      question: "Qual é a minha lembrança favorita ao seu lado?",
      options: ["O primeiro encontro no volei KK", "Nossa primeira viagem para Gramado", "O primeiro jantar juntos", "Todas as anteriores!"],
      answer: "Todas as anteriores!",
      hint: "Pense com carinho..."
    },
    {
      question: "Eu te amo até quantos anos? ",
      options: ["1000 anos", "30 anos", "20 anos", "Até a eternidade!"],
      answer: "Até a eternidade!",
      hint: "Uma nova década linda começa! E eu quero passar cada segundo dela ao seu lado."
    },
    {
      question: "Onde foi nosso primiero beijo?",
      options: ["No céu", "Na praia", "Na Disney KK", "Na pizzaria!"],
      answer: "Na pizzaria!",
      hint: "RSRSRSRS "
    },
    {
      question: "O que eu acho mais bonita em voce?",
      options: ["Olhos", "Sorriso", "O espirito santo que abita em você", "Todas as anteriores!"],
      answer: "Todas as anteriores!",
      hint: "Te amo minha gatinha!!"
    },


  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const checkAnswer = (option: string) => {
    setSelectedOption(option);
    const correct = option === questions[currentStep].answer;
    setIsCorrect(correct);
    if (correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="py-12 px-4 max-w-xl mx-auto text-center">
      <h2 className="font-dancing text-4xl md:text-5xl text-purple-200 mb-6">Nosso Quiz do Amor (Se errar vai dar BO em)</h2>

      {!quizFinished ? (
        <div className="bg-purple-900/40 backdrop-blur-md border border-purple-400/30 rounded-3xl p-6 md:p-8 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-purple-300 mb-4">
            <span>Questão {currentStep + 1} de {questions.length}</span>
            <span>Placar: {score} acertos</span>
          </div>

          <h3 className="font-playfair text-lg md:text-xl text-white font-medium mb-6">
            {questions[currentStep].question}
          </h3>

          <div className="space-y-3">
            {questions[currentStep].options.map((option) => {
              const isChosen = selectedOption === option;
              let btnClass = "w-full text-left py-3 px-4 bg-purple-950/40 border border-purple-500/10 rounded-xl text-purple-200 text-sm font-medium transition-all hover:bg-purple-800/40";

              if (isChosen) {
                if (isCorrect) btnClass = "w-full text-left py-3 px-4 bg-green-500/20 border-green-400 text-green-200 text-sm font-medium transition-all";
                else btnClass = "w-full text-left py-3 px-4 bg-red-500/20 border-red-400 text-red-200 text-sm font-medium transition-all";
              }

              return (
                <button
                  key={option}
                  onClick={() => selectedOption === null && checkAnswer(option)}
                  disabled={selectedOption !== null}
                  className={btnClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {isChosen && (
                      isCorrect ? <CheckCircle className="w-5 h-5 text-green-400" /> : <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="mt-6 animate-fade-in">
              <button
                onClick={nextQuestion}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 rounded-xl shadow-lg transition-all text-sm"
              >
                Próxima Pergunta
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-gradient-to-br from-purple-900/60 to-purple-950/80 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-8 shadow-2xl">
          <Award className="w-16 h-16 text-yellow-300 mx-auto mb-4 animate-bounce" />
          <h3 className="font-dancing text-3xl text-white font-bold mb-2">Quiz Concluído!</h3>
          <p className="font-sans-jakarta text-purple-200/80 text-sm mb-6">
            Você acertou {score} de {questions.length} perguntas. Mas para mim, você tira nota 10 todos os dias!
          </p>

          <div className="bg-purple-500/10 border border-purple-400/20 rounded-2xl p-4 text-purple-200 text-sm font-sans-jakarta italic mb-6">
            <Sparkles className="w-4 h-4 inline mr-1 text-purple-300" /> Troféu: Esposa Mais Perfeita do Mundo Concedido com Sucesso! 💜
          </div>

          <button
            onClick={resetQuiz}
            className="flex items-center gap-2 mx-auto text-purple-300 hover:text-purple-200 transition-colors text-xs font-medium"
          >
            <RefreshCw className="w-3 h-3" /> Jogar Novamente
          </button>
        </div>
      )}
    </div>
  );
}