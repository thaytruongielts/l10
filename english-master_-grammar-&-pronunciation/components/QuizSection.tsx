import React, { useState, useEffect } from 'react';
import { Question, QuestionType } from '../types';
import { ArrowRight } from 'lucide-react';

interface Props {
  questions: Question[];
  title: string;
}

export const QuizSection: React.FC<Props> = ({ questions, title }) => {
  // Store answers as map: questionId -> userAnswer
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionSelect = (qId: string, option: string) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleInputChange = (qId: string, value: string) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const handleSubmit = () => {
    let newScore = 0;
    questions.forEach(q => {
      const userAns = answers[q.id]?.trim().toLowerCase() || '';
      const correctAns = q.correctAnswer.toLowerCase();
      
      // For Input types, we check partial match if multiple correct answers provided in explanation (simplified here to check main answer)
      // For open text in Q49 "visiting/exploring", we check contains
      if (q.type === QuestionType.INPUT) {
        const validAnswers = q.explanation.split('(')[0].split('/').map(a => a.trim().toLowerCase());
        // Add the main correctAnswer to valid list
        validAnswers.push(q.correctAnswer.toLowerCase());
        
        if (validAnswers.some(va => userAns === va) || validAnswers.some(va => userAns.includes(va) && va.length > 3)) {
            newScore++;
        }
      } else {
        if (userAns === correctAns) {
          newScore++;
        }
      }
    });
    setScore(newScore);
    setSubmitted(true);
    
    // Scroll to top slightly to show result header
    const header = document.getElementById(`section-${title}`);
    if(header) header.scrollIntoView({ behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const calculateScoreOnScale10 = () => {
    if (questions.length === 0) return 0;
    const scaledScore = (score / questions.length) * 10;
    // Format to max 1 decimal place, remove .0 if integer
    return parseFloat(scaledScore.toFixed(1));
  };

  return (
    <div className="space-y-8" id={`section-${title}`}>
      {/* Header & Score */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        {submitted && (
          <div className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg animate-fade-in">
            Score: {calculateScoreOnScale10()} / 10
          </div>
        )}
      </div>

      {/* Questions Grid */}
      <div className="grid gap-6">
        {questions.map((q) => {
          const isCorrect = submitted && (
              q.type === QuestionType.INPUT 
              ? (q.explanation.toLowerCase().includes(answers[q.id]?.toLowerCase()) || answers[q.id]?.toLowerCase() === q.correctAnswer.toLowerCase())
              : answers[q.id] === q.correctAnswer
          );
          
          return (
            <div 
              key={q.id} 
              className={`p-6 rounded-2xl border-2 transition-all ${
                submitted 
                  ? isCorrect 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                  : 'bg-white border-slate-100 hover:border-blue-200 shadow-sm'
              }`}
            >
              <div className="flex gap-4">
                <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
                  submitted 
                    ? isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {q.number}
                </span>
                <div className="w-full">
                  <p className="text-slate-800 font-medium mb-4 text-lg">{q.text}</p>

                  {/* MCQ Options */}
                  {q.type === QuestionType.MCQ && q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleOptionSelect(q.id, opt)}
                          disabled={submitted}
                          className={`px-4 py-3 rounded-xl border text-left transition-all font-medium ${
                            answers[q.id] === opt
                              ? submitted
                                ? isCorrect
                                  ? 'bg-green-600 text-white border-green-600 ring-4 ring-green-100' // Selected Correct
                                  : 'bg-red-500 text-white border-red-500' // Selected Wrong
                                : 'bg-blue-600 text-white border-blue-600 shadow-md' // Selected (Active)
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50' // Not Selected
                          }
                          `}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Input Field */}
                  {q.type === QuestionType.INPUT && (
                    <div className="mb-4">
                      <input
                        type="text"
                        placeholder="Type your answer..."
                        value={answers[q.id] || ''}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        disabled={submitted}
                        className={`w-full p-3 rounded-xl border outline-none transition-all ${
                            submitted 
                            ? isCorrect ? 'border-green-500 bg-green-100 text-green-800' : 'border-red-500 bg-red-100 text-red-800'
                            : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                        }`}
                      />
                    </div>
                  )}

                  {/* Status Message (No explanation/answer shown) */}
                  {submitted && (
                    <div className={`mt-3 text-sm font-bold uppercase tracking-wide ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex justify-center py-8">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-bold px-10 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
          >
            Submit Answers <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <button
            onClick={resetQuiz}
            className="bg-white text-slate-700 border border-slate-300 font-bold px-8 py-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};