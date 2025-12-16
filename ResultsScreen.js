import React, { useContext } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Share,
} from 'react-native';
import { QuizContext } from '../context/QuizContext';

const ResultsScreen = ({ navigation }) => {
  const { questions, answers, paragraph, resetQuiz } = useContext(QuizContext);

  const correctAnswers = answers.filter(answer => answer.isCorrect).length;
  const totalQuestions = questions.length;
  const percentageScore = Math.round((correctAnswers / totalQuestions) * 100);

  let performanceMessage = '';
  let performanceColor = '#e74c3c';

  if (percentageScore >= 90) {
    performanceMessage = 'Outstanding! 🌟';
    performanceColor = '#27ae60';
  } else if (percentageScore >= 70) {
    performanceMessage = 'Great Job! 👏';
    performanceColor = '#2ecc71';
  } else if (percentageScore >= 50) {
    performanceMessage = 'Good Effort! 💪';
    performanceColor = '#f39c12';
  } else {
    performanceMessage = 'Keep Practicing! 📚';
    performanceColor = '#e74c3c';
  }

  const handleRetake = () => {
    resetQuiz();
    navigation.navigate('Input');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `I scored ${correctAnswers}/${totalQuestions} (${percentageScore}%) on BrainBuster! Can you beat my score? Download BrainBuster now!`,
        title: 'BrainBuster Results',
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quiz Complete! 🎉</Text>
      </View>

      <View style={styles.scoreCard}>
        <View style={[styles.scoreCircle, { borderColor: performanceColor }]}>
          <Text style={[styles.scorePercentage, { color: performanceColor }]}>
            {percentageScore}%
          </Text>
          <Text style={styles.scoreText}>
            {correctAnswers}/{totalQuestions}
          </Text>
        </View>
        <Text style={[styles.performanceMessage, { color: performanceColor }]}>
          {performanceMessage}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Correct</Text>
            <Text style={[styles.statValue, { color: '#27ae60' }]}>
              {correctAnswers}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Incorrect</Text>
            <Text style={[styles.statValue, { color: '#e74c3c' }]}>
              {totalQuestions - correctAnswers}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total</Text>
            <Text style={styles.statValue}>{totalQuestions}</Text>
          </View>
        </View>

        <View style={styles.reviewSection}>
          <Text style={styles.reviewTitle}>Answer Review</Text>
          {answers.map((answer, index) => (
            <View key={index} style={styles.reviewItem}>
              <View
                style={[
                  styles.statusIndicator,
                  {
                    backgroundColor: answer.isCorrect ? '#27ae60' : '#e74c3c',
                  },
                ]}
              >
                <Text style={styles.statusText}>
                  {answer.isCorrect ? '✓' : '✗'}
                </Text>
              </View>
              <View style={styles.reviewContent}>
                <Text style={styles.questionNum}>
                  Q{index + 1}: {answer.questionText}
                </Text>
                <Text
                  style={[
                    styles.selectedAnswer,
                    {
                      color: answer.isCorrect ? '#27ae60' : '#e74c3c',
                    },
                  ]}
                >
                  Your answer: {answer.selectedOption}
                </Text>
                {!answer.isCorrect && (
                  <Text style={styles.correctAnswer}>
                    Correct answer: {questions[index].options[answer.correctIndex]}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleRetake}>
            <Text style={styles.buttonText}>Try Another Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleShare}>
            <Text style={styles.secondaryButtonText}>Share Results</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  scoreCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -40,
    marginBottom: 20,
    borderRadius: 12,
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  scorePercentage: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  scoreText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  performanceMessage: {
    fontSize: 20,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  reviewSection: {
    marginBottom: 24,
  },
  reviewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  reviewItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  statusIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  statusText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reviewContent: {
    flex: 1,
  },
  questionNum: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    lineHeight: 18,
  },
  selectedAnswer: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '500',
  },
  correctAnswer: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '500',
  },
  buttonContainer: {
    gap: 12,
    marginTop: 20,
  },
  primaryButton: {
    backgroundColor: '#3498db',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#ecf0f1',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#2c3e50',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ResultsScreen;
