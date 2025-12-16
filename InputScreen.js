import React, { useContext, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { QuizContext } from '../context/QuizContext';
import { generateQuestions } from '../utils/questionGenerator';

const InputScreen = ({ navigation }) => {
  const { startQuiz } = useContext(QuizContext);
  const [paragraph, setParagraph] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStartQuiz = async () => {
    if (!paragraph.trim()) {
      Alert.alert('Error', 'Please enter a paragraph');
      return;
    }

    const wordCount = paragraph.trim().split(/\s+/).length;
    if (wordCount < 100) {
      Alert.alert('Error', `Paragraph must contain at least 100 words (current: ${wordCount})`);
      return;
    }

    setIsLoading(true);
    try {
      const questions = await generateQuestions(paragraph);
      startQuiz(paragraph, questions);
      navigation.navigate('Question');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>BrainBuster</Text>
        <Text style={styles.subtitle}>Test Your Comprehension</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Enter a Paragraph (100+ words)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Paste your paragraph here..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={10}
            value={paragraph}
            onChangeText={setParagraph}
            editable={!isLoading}
          />
          <Text style={styles.wordCount}>
            Words: {paragraph.trim().split(/\s+/).filter(w => w.length > 0).length}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleStartQuiz}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Start Quiz</Text>
          )}
        </TouchableOpacity>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>How it works:</Text>
          <Text style={styles.infoText}>
            1. Enter a paragraph with at least 100 words{'\n'}
            2. The app will generate 10 questions based on the content{'\n'}
            3. Answer each question in sequence{'\n'}
            4. View your final results
          </Text>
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
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#2c3e50',
    textAlignVertical: 'top',
    backgroundColor: '#fff',
    minHeight: 150,
  },
  wordCount: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 8,
    textAlign: 'right',
  },
  button: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonDisabled: {
    backgroundColor: '#95a5a6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoSection: {
    backgroundColor: '#ecf0f1',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#34495e',
    lineHeight: 20,
  },
});

export default InputScreen;
