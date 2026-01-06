import { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  Avatar,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Send, SmartToy, Person } from '@mui/icons-material';
import type { ChatMessage } from '../types';
import { findAnswer } from '../utils/chatbotData';
import { chatWithGroq } from '../services/groqService';
import { useStore } from '../store/useStore';

export default function ChatbotUI() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatMessages = useStore((state) => state.chatMessages);
  const addChatMessage = useStore((state) => state.addChatMessage);
  const isOnline = useStore((state) => state.isOnline);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    addChatMessage(userMessage);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      let response: string;

      // Check if question is plant health/disease related
      const plantHealthKeywords = [
        'plant', 'plants', 'disease', 'diseases', 'sick', 'unhealthy', 'problem', 'issues', 'symptoms',
        'mildew', 'rust', 'blight', 'spot', 'fungus', 'fungal', 'bacterial',
        'treatment', 'cure', 'fix', 'help', 'diagnosis', 'diagnose', 'identify',
        'plant health', 'plant care', 'watering', 'water', 'soil', 'nutrients', 'fertilizer',
        'pest', 'pests', 'insect', 'organic', 'prevent', 'prevention', 'leaf', 'leaves',
        'yellow', 'brown', 'wilting', 'dropping', 'spots', 'powdery', 'mold', 'garden',
        'gardening', 'grow', 'growing', 'flower', 'vegetable', 'herb', 'tree', 'shrub'
      ];
      
      const lowerMessage = userMessage.content.toLowerCase();
      const isPlantRelated = plantHealthKeywords.some(keyword => 
        lowerMessage.includes(keyword)
      ) || lowerMessage.length < 50; // Short questions are likely plant-related

      // Always try Groq API first for plant-related questions when online
      // API routes work with relative paths in production, or with VITE_API_URL in dev
      if (isOnline && isPlantRelated) {
        try {
          const conversationHistory = chatMessages.map((msg) => ({
            role: msg.role,
            content: msg.content,
          }));
          
          console.log('Calling Groq API for plant question...');
          const groqResponse = await chatWithGroq(userMessage.content, conversationHistory);
          response = groqResponse.response;
          
          // Check if AI tried to redirect (non-plant question)
          if (response.toLowerCase().includes('i specialize') || 
              response.toLowerCase().includes('please consult other resources')) {
            // AI redirected, use fallback instead
            console.log('AI redirected, using keyword fallback');
            response = findAnswer(userMessage.content);
          } else {
            console.log('Got response from Groq API');
          }
        } catch (apiError) {
          console.warn('Groq API failed, using fallback:', apiError);
          // Fallback to keyword matching
          response = findAnswer(userMessage.content);
        }
      } else {
        // Offline or non-plant question: use keyword matching
        if (!isOnline) {
          console.log('Offline, using keyword matching');
        } else {
          console.log('Non-plant question, using keyword matching');
        }
        response = findAnswer(userMessage.content);
      }

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      };

      addChatMessage(assistantMessage);
    } catch (err: any) {
      console.error('Chat error:', err);
      setError('Failed to get response. Please try again.');
      
      // Fallback response
      const fallbackMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: findAnswer(userMessage.content),
        timestamp: Date.now(),
      };
      addChatMessage(fallbackMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Paper
        elevation={0}
        sx={{
          flex: 1,
          overflow: 'auto',
          p: 2,
          bgcolor: 'grey.50',
          mb: 2,
        }}
      >
        {chatMessages.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: 'text.secondary',
            }}
          >
            <SmartToy sx={{ fontSize: 64, mb: 2, color: 'primary.main' }} />
            <Typography variant="h6" gutterBottom>
              Plant Health & Disease Assistant
            </Typography>
            <Typography variant="body2" textAlign="center">
              Ask me about plant diseases, health issues, symptoms, treatments, or disease prevention!
            </Typography>
          </Box>
        ) : (
          <List>
            {chatMessages.map((message) => (
              <ListItem
                key={message.id}
                sx={{
                  display: 'flex',
                  justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                  mb: 1,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: message.role === 'user' ? 'row-reverse' : 'row',
                    alignItems: 'flex-start',
                    gap: 1,
                    maxWidth: '80%',
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: message.role === 'user' ? 'primary.main' : 'secondary.main',
                    }}
                  >
                    {message.role === 'user' ? <Person /> : <SmartToy />}
                  </Avatar>
                  <Paper
                    elevation={1}
                    sx={{
                      p: 1.5,
                      bgcolor: message.role === 'user' ? 'primary.main' : 'white',
                      color: message.role === 'user' ? 'white' : 'text.primary',
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body1">{message.content}</Typography>
                  </Paper>
                </Box>
              </ListItem>
            ))}
            {isLoading && (
              <ListItem>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Avatar sx={{ bgcolor: 'secondary.main' }}>
                    <SmartToy />
                  </Avatar>
                  <CircularProgress size={20} />
                </Box>
              </ListItem>
            )}
            <div ref={messagesEndRef} />
          </List>
        )}
      </Paper>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <TextField
          fullWidth
          placeholder="Ask about plant diseases, health issues, symptoms, or treatments..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          multiline
          maxRows={3}
        />
        <Button
          variant="contained"
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          sx={{ minWidth: 100 }}
        >
          {isLoading ? <CircularProgress size={24} /> : <Send />}
        </Button>
      </Box>
    </Box>
  );
}

