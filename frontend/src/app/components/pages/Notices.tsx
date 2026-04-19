import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, BarChart3, Calendar } from 'lucide-react';
import { mockNotices, mockPolls } from '../../services/mockData';
import { toast } from 'sonner';

export function Notices() {
  const [votedPolls, setVotedPolls] = useState<{ [key: string]: string }>({});

  const handleVote = (pollId: string, optionId: string) => {
    setVotedPolls({ ...votedPolls, [pollId]: optionId });
    toast.success('Vote recorded successfully!');
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Bell className="w-8 h-8 text-primary" />
          Notice Board & Polls
        </h1>
        <p className="text-muted-foreground mt-1">Stay updated with announcements and polls</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notices */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Latest Notices
          </h2>

          {mockNotices.map((notice, index) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-6 rounded-xl border-l-4 ${
                notice.priority === 'high'
                  ? 'border-red-500'
                  : notice.priority === 'medium'
                  ? 'border-yellow-500'
                  : 'border-green-500'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold flex-1">{notice.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  notice.priority === 'high'
                    ? 'bg-red-500/20 text-red-500'
                    : notice.priority === 'medium'
                    ? 'bg-yellow-500/20 text-yellow-500'
                    : 'bg-green-500/20 text-green-500'
                }`}>
                  {notice.priority}
                </span>
              </div>

              <p className="text-muted-foreground mb-4">{notice.content}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-3 border-t border-border">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(notice.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  By {notice.author}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Polls */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-secondary" />
            Active Polls
          </h2>

          {mockPolls.map((poll, index) => {
            const userVote = votedPolls[poll.id];
            const hasVoted = !!userVote;

            return (
              <motion.div
                key={poll.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-xl"
              >
                <h3 className="text-lg font-bold mb-4">{poll.question}</h3>

                <div className="space-y-3">
                  {poll.options.map((option) => {
                    const percentage = poll.totalVotes > 0
                      ? Math.round((option.votes / poll.totalVotes) * 100)
                      : 0;
                    const isSelected = userVote === option.id;

                    return (
                      <button
                        key={option.id}
                        onClick={() => !hasVoted && handleVote(poll.id, option.id)}
                        disabled={hasVoted}
                        className={`w-full p-4 rounded-lg border-2 transition-all text-left relative overflow-hidden ${
                          isSelected
                            ? 'border-primary bg-primary/10'
                            : hasVoted
                            ? 'border-border bg-accent/30'
                            : 'border-border hover:border-primary hover:bg-accent/50'
                        }`}
                      >
                        {/* Progress Bar */}
                        {hasVoted && (
                          <div
                            className="absolute inset-0 bg-gradient-to-r from-[#00d9ff]/20 to-[#a855f7]/20"
                            style={{ width: `${percentage}%` }}
                          />
                        )}

                        <div className="relative flex items-center justify-between">
                          <span className="font-medium">{option.text}</span>
                          {hasVoted && (
                            <span className="text-sm font-bold text-primary">
                              {percentage}% ({option.votes})
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
                  <span>{poll.totalVotes} total votes</span>
                  <span>Ends {new Date(poll.endsAt).toLocaleDateString()}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
