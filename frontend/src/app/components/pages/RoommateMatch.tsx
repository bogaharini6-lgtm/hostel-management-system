import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, CheckCircle, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const questions = [
  {
    id: 1,
    question: 'What is your sleep schedule?',
    options: ['Early bird (Before 10 PM)', 'Night owl (After 12 AM)', 'Flexible']
  },
  {
    id: 2,
    question: 'How clean do you keep your space?',
    options: ['Very organized', 'Moderately clean', 'Casual about cleanliness']
  },
  {
    id: 3,
    question: 'Do you like to socialize in your room?',
    options: ['Yes, often have friends over', 'Occasionally', 'Prefer quiet space']
  },
  {
    id: 4,
    question: 'What is your study preference?',
    options: ['Complete silence', 'Light music okay', 'Can study anywhere']
  },
  {
    id: 5,
    question: 'How do you feel about sharing?',
    options: ['Happy to share everything', 'Okay with sharing some things', 'Prefer separate items']
  }
];

const mockMatches = [
  {
    id: 1,
    name: 'Harini Boga',
    matchPercentage: 92,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    traits: ['Early bird', 'Very organized', 'Quiet space'],
    room: 'A-205'
  },
  {
    id: 2,
    name: 'Riya Badapure',
    matchPercentage: 87,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam',
    traits: ['Night owl', 'Moderately clean', 'Sociable'],
    room: 'B-101'
  },
  {
    id: 3,
    name: 'Rohan Redkar',
    matchPercentage: 78,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
    traits: ['Flexible', 'Casual', 'Light music okay'],
    room: 'A-310'
  }
];

export function RoommateMatch() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer });

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
      toast.success('Quiz completed! Here are your matches.');
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Heart className="w-8 h-8 text-primary" />
            Your Roommate Matches
          </h1>
          <p className="text-muted-foreground mt-1">Based on your preferences</p>
        </motion.div>

        <div className="grid gap-6">
          {mockMatches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 rounded-xl"
            >
              <div className="flex items-start gap-6">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#00d9ff] to-[#a855f7] p-1">
                    <img
                      src={match.avatar}
                      alt={match.name}
                      className="w-full h-full rounded-full bg-background"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{match.name}</h3>
                      <p className="text-sm text-muted-foreground">Room {match.room}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold bg-gradient-to-r from-[#00d9ff] to-[#a855f7] bg-clip-text text-transparent">
                        {match.matchPercentage}%
                      </div>
                      <p className="text-xs text-muted-foreground">Match</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Common Traits:</p>
                    <div className="flex flex-wrap gap-2">
                      {match.traits.map((trait, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs border border-primary/30"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="px-6 py-2 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg hover:opacity-90 transition-all flex items-center gap-2">
                    Connect
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button
          onClick={resetQuiz}
          className="w-full py-3 glass-card rounded-lg hover:bg-accent transition-all"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Heart className="w-8 h-8 text-primary" />
          Roommate Matching Quiz
        </h1>
        <p className="text-muted-foreground mt-1">Answer a few questions to find your perfect roommate</p>
      </motion.div>

      {/* Progress Bar */}
      <div className="glass-card p-4 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</span>
          <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-accent rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#00d9ff] to-[#a855f7]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="glass-card p-8 rounded-2xl"
      >
        <h2 className="text-2xl font-bold mb-6">{questions[currentQuestion].question}</h2>

        <div className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleAnswer(option)}
              className="w-full p-4 glass-card rounded-xl hover:bg-accent/50 transition-all text-left border-2 border-transparent hover:border-primary group"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg">{option}</span>
                <CheckCircle className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
