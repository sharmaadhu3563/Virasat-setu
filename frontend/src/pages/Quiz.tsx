import React, { useState, useEffect } from 'react';
import { Award, Compass, Sparkles, CheckCircle2, XCircle, ArrowRight, RefreshCw, Star } from 'lucide-react';
import { api } from '../services/api';
import { QuizQuestion, QuizProfile } from '../types';

interface QuizProps {
  onScoreUpdated: () => void; // Trigger navbar score refresh
}

export const Quiz: React.FC<QuizProps> = ({ onScoreUpdated }) => {
  const [profile, setProfile] = useState<QuizProfile | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  
  // Game states
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'summary'>('lobby');
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [loading, setLoading] = useState(false);
  const [badgesEarnedThisRound, setBadgesEarnedThisRound] = useState<string[]>([]);

  const categories = [
    'All',
    'Architecture',
    'Art',
    'Crafts',
    'Cuisine',
    'Dance',
    'Clothing'
  ];

  const badgeDescriptions = [
    { name: "Heritage Explorer", desc: "Awarded at 50 points. You have begun mapping the cultural landscape.", icon: "🗺️", points: 50 },
    { name: "Culture Keeper", desc: "Awarded at 120 points. You actively understand regional secrets.", icon: "🔑", points: 120 },
    { name: "Art Enthusiast", desc: "Awarded at 200 points. You are familiar with India's ancient arts and designs.", icon: "🎨", points: 200 },
    { name: "Heritage Guardian", desc: "Awarded at 350 points. You stand as a savior of folklore and history.", icon: "🛡️", points: 350 },
  ];

  const fetchProfile = async () => {
    const data = await api.getQuizProfile();
    setProfile(data);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleStartQuiz = async () => {
    setLoading(true);
    setGameState('playing');
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setQuizScore(0);
    setBadgesEarnedThisRound([]);

    try {
      const catParam = selectedCat === 'All' ? undefined : selectedCat;
      const data = await api.getQuizQuestions(catParam);
      setQuestions(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleAnswerSubmit = () => {
    if (selectedOpt === null || isAnswered) return;
    setIsAnswered(true);

    const question = questions[currentIdx];
    if (selectedOpt === question.correctAnswer) {
      setQuizScore(prev => prev + 10); // 10 points per question
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      handleFinishQuiz();
    }
  };

  const handleFinishQuiz = async () => {
    setGameState('summary');
    
    // Submit score to local profile/DB
    const { profile: updatedProfile, newBadges } = await api.submitQuizScore(quizScore, selectedCat === 'All' ? undefined : selectedCat);
    setProfile(updatedProfile);
    setBadgesEarnedThisRound(newBadges);
    onScoreUpdated(); // refresh points inside navbar
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8 pb-16">
      
      {/* Title */}
      <div className="border-b border-indigo/5 pb-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-indigo flex items-center gap-2">
          <Award className="h-7 w-7 text-terracotta" />
          Heritage Quiz & Badges
        </h1>
        <p className="text-sm text-indigo/60">Test your knowledge of Indian folklore, architectures, and arts to earn points and claim prestigious culture badges.</p>
      </div>

      {gameState === 'lobby' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Lobby Actions */}
          <div className="md:col-span-2 space-y-6">
            <div className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-5">
              <h2 className="font-serif text-lg font-bold text-indigo">Launch Culture Quiz</h2>
              <p className="text-xs text-indigo/70 leading-relaxed font-semibold">
                Generate a dynamic 5-question quiz based on cultural categories. Each correct answer awards you <span className="text-terracotta font-bold">10 points</span>. Earn points to level up and unlock historic badges.
              </p>
              
              {/* Category selector */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-indigo/50 font-bold">Select Quiz Field</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCat(cat)}
                      className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all ${
                        selectedCat === cat
                          ? 'bg-terracotta text-cream shadow-sm'
                          : 'bg-cream-dark/40 text-indigo/70 hover:bg-cream-dark/65'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleStartQuiz}
                className="w-full flex items-center justify-center gap-2 py-3 bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-bold rounded-xl shadow-lg shadow-terracotta/20 transition-all hover:scale-[1.01]"
              >
                <Sparkles className="h-4.5 w-4.5 text-gold fill-gold" />
                Initialize AI Quiz
              </button>
            </div>
          </div>

          {/* Right Column: Badges Locker */}
          <div className="space-y-6">
            <div className="bg-indigo-900 text-cream p-6 rounded-2xl border border-indigo-light/20 shadow-md space-y-5">
              <div className="border-b border-cream/10 pb-2">
                <h3 className="font-serif text-base font-bold text-white">Your Badge Vault</h3>
                <p className="text-[10px] text-cream/60">Unlocked accomplishments and milestone requirements.</p>
              </div>

              {/* Earned Badges list */}
              <div className="space-y-4">
                {badgeDescriptions.map((badge, idx) => {
                  const isUnlocked = profile ? profile.badges.includes(badge.name) : false;
                  return (
                    <div 
                      key={idx}
                      className={`flex gap-3 items-center p-3 rounded-xl border ${
                        isUnlocked 
                          ? 'bg-cream/5 border-gold/40 text-cream' 
                          : 'bg-cream/0 border-cream/5 text-cream/40'
                      }`}
                    >
                      <span className={`text-2xl ${isUnlocked ? 'grayscale-0' : 'grayscale opacity-30'}`}>{badge.icon}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold">{badge.name}</p>
                          {isUnlocked && <span className="text-[8px] bg-gold/20 text-gold px-1.5 py-0.5 rounded font-black uppercase">UNLOCKED</span>}
                        </div>
                        <p className="text-[10px] leading-relaxed mt-0.5 text-cream/60">{badge.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="max-w-2xl mx-auto culture-card bg-cream border border-indigo/10 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl">
          {loading ? (
            <div className="text-center py-20 space-y-4 animate-pulse">
              <RefreshCw className="h-10 w-10 text-terracotta animate-spin mx-auto" />
              <p className="text-xs font-bold text-indigo/60 uppercase tracking-widest">Consulting archives...</p>
            </div>
          ) : questions.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-sm font-semibold text-indigo/60">Failed to load quiz. Let's try again.</p>
              <button onClick={handleStartQuiz} className="text-terracotta font-bold text-sm hover:underline">Retry</button>
            </div>
          ) : (
            <>
              {/* Quiz playing panel */}
              <div className="flex items-center justify-between border-b border-indigo/5 pb-3">
                <span className="text-[9px] font-bold text-terracotta bg-terracotta/5 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Category: {questions[currentIdx].category || selectedCat}
                </span>
                <span className="text-xs font-bold text-indigo/60">
                  Question {currentIdx + 1} of {questions.length}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1 bg-indigo/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-terracotta transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h3 className="font-serif text-lg font-bold text-indigo leading-snug">
                {questions[currentIdx].question}
              </h3>

              {/* Options Grid */}
              <div className="space-y-3">
                {questions[currentIdx].options.map((opt, idx) => {
                  let optStyle = "bg-cream-dark/25 border-indigo/5 text-indigo hover:bg-cream-dark/50";
                  
                  if (selectedOpt === idx) {
                    optStyle = "bg-indigo/5 border-indigo text-indigo font-bold";
                  }

                  if (isAnswered) {
                    if (idx === questions[currentIdx].correctAnswer) {
                      optStyle = "bg-green-50 border-green-500 text-green-700 font-bold";
                    } else if (selectedOpt === idx) {
                      optStyle = "bg-red-50 border-red-500 text-red-700";
                    } else {
                      optStyle = "bg-cream-dark/10 border-indigo/5 text-indigo/40 cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-3.5 border rounded-xl text-xs transition-all flex items-center justify-between ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && idx === questions[currentIdx].correctAnswer && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                      {isAnswered && selectedOpt === idx && idx !== questions[currentIdx].correctAnswer && <XCircle className="h-4 w-4 text-red-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation block */}
              {isAnswered && (
                <div className="p-4 bg-cream-dark/30 rounded-xl border border-indigo/5 space-y-1.5 animate-in slide-in-from-bottom-2 duration-150">
                  <p className="text-[10px] font-bold text-indigo/50 uppercase tracking-wider">Historical Insight</p>
                  <p className="text-xs text-indigo/80 leading-relaxed font-semibold">
                    {questions[currentIdx].explanation}
                  </p>
                </div>
              )}

              {/* Navigation Action */}
              <div className="pt-2 border-t border-indigo/5 flex justify-end">
                {!isAnswered ? (
                  <button
                    onClick={handleAnswerSubmit}
                    disabled={selectedOpt === null}
                    className="flex items-center gap-1.5 bg-indigo text-cream text-xs font-bold px-5 py-2.5 rounded-xl transition-all disabled:opacity-40 uppercase tracking-wider shadow"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-1.5 bg-terracotta hover:bg-terracotta-dark text-cream text-xs font-bold px-5 py-2.5 rounded-xl transition-all uppercase tracking-wider shadow"
                  >
                    {currentIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {gameState === 'summary' && (
        <div className="max-w-md mx-auto culture-card bg-cream border border-indigo/10 p-6 sm:p-8 rounded-2xl text-center space-y-6 shadow-xl">
          <div className="mx-auto w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center border border-gold/30">
            <Award className="h-8 w-8 text-gold animate-bounce" />
          </div>

          <div className="space-y-1">
            <h2 className="font-serif text-xl font-bold text-indigo">Quiz Summary</h2>
            <p className="text-xs text-indigo/60">Spectacular effort exploring cultural archives!</p>
          </div>

          <div className="py-4 border-y border-indigo/5 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] uppercase font-bold text-indigo/40 tracking-wider">Score Earned</p>
              <p className="text-2xl font-black text-terracotta">+{quizScore} pts</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-indigo/40 tracking-wider">New Total Balance</p>
              <p className="text-2xl font-black text-indigo">{profile ? profile.score : 0} pts</p>
            </div>
          </div>

          {/* Badges unlocked this round */}
          {badgesEarnedThisRound.length > 0 && (
            <div className="p-4 bg-gold/10 border border-gold/30 rounded-xl space-y-2">
              <span className="text-[8px] font-black text-gold-dark bg-gold/20 px-2 py-0.5 rounded uppercase tracking-wider">Badge Unlocked!</span>
              <p className="text-xs font-bold text-gold-dark">You have earned the title of:</p>
              <div className="flex justify-center gap-2 mt-1">
                {badgesEarnedThisRound.map((bName, idx) => (
                  <span key={idx} className="inline-block bg-indigo text-cream text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                    {bName}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => setGameState('lobby')}
            className="w-full py-3 bg-terracotta hover:bg-terracotta-dark text-cream text-xs font-extrabold rounded-xl transition-all shadow-md shadow-terracotta/20 flex items-center justify-center gap-1 uppercase tracking-wider"
          >
            Lobby & Choose Category
          </button>
        </div>
      )}

    </div>
  );
};
