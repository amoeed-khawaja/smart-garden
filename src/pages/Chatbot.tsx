import { Container, Box, Typography, Button } from '@mui/material';
import { Home } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ChatbotUI from '../components/ChatbotUI';

export default function Chatbot() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 4, height: 'calc(100vh - 200px)' }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Plant Health & Disease Assistant
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Home />}
          onClick={() => navigate('/')}
        >
          Home
        </Button>
      </Box>

      <Box sx={{ height: '100%' }}>
        <ChatbotUI />
      </Box>
    </Container>
  );
}

