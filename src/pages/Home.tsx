import { Box, Container, Typography, Card, CardContent, CardActions, Button, Paper, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  CameraAlt,
  History,
  Chat,
  Notifications,
  WifiOff,
} from '@mui/icons-material';
import { useStore } from '../store/useStore';

export default function Home() {
  const navigate = useNavigate();
  const isOnline = useStore((state) => state.isOnline);

  const features = [
    {
      title: 'Scan Plant',
      description: 'Capture or upload a photo to diagnose plant health issues',
      icon: <CameraAlt sx={{ fontSize: 48 }} />,
      path: '/scan',
      color: 'primary',
    },
    {
      title: 'Scan History',
      description: 'View your previous plant diagnoses and treatments',
      icon: <History sx={{ fontSize: 48 }} />,
      path: '/history',
      color: 'secondary',
    },
    {
      title: 'Plant Chatbot',
      description: 'Get AI-powered answers about plant diseases and health issues',
      icon: <Chat sx={{ fontSize: 48 }} />,
      path: '/chatbot',
      color: 'primary',
    },
    {
      title: 'Reminders',
      description: 'Schedule watering and treatment reminders',
      icon: <Notifications sx={{ fontSize: 48 }} />,
      path: '#',
      color: 'secondary',
      onClick: () => {
        // This will be handled by a reminder button in the layout
      },
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {!isOnline && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WifiOff />
            <Typography>You are offline. Some features may be limited.</Typography>
          </Box>
        </Alert>
      )}

      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,
          textAlign: 'center',
          bgcolor: 'primary.main',
          color: 'white',
          borderRadius: 3,
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          SmartGarden
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9 }}>
          AI Plant Health Assistant
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, opacity: 0.8 }}>
          Diagnose plant diseases, get organic treatment plans, and receive expert gardening advice
        </Typography>
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3 }}>
        {features.map((feature) => (
          <Box key={feature.title}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 3 }}>
                <Box sx={{ color: `${feature.color}.main`, mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                <Button
                  variant="contained"
                  color={feature.color as any}
                  onClick={() => {
                    if (feature.onClick) {
                      feature.onClick();
                    } else {
                      navigate(feature.path);
                    }
                  }}
                  fullWidth
                >
                  Open
                </Button>
              </CardActions>
            </Card>
          </Box>
        ))}
      </Box>
    </Container>
  );
}

