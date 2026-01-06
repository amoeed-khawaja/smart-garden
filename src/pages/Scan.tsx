import { useState } from 'react';
import { Box, Container, Typography, Tabs, Tab, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CameraCapture from '../components/CameraCapture';
import ImageUploader from '../components/ImageUploader';
import { useStore } from '../store/useStore';
import { diagnosePlant } from '../services/aiService';

type TabValue = 'camera' | 'upload';

export default function Scan() {
  const [tab, setTab] = useState<TabValue>('upload');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  
  const setCurrentImage = useStore((state) => state.setCurrentImage);
  const setIsAnalyzing = useStore((state) => state.setIsAnalyzing);
  const setCurrentDiagnosis = useStore((state) => state.setCurrentDiagnosis);
  const isOnline = useStore((state) => state.isOnline);

  const handleImageCapture = async (imageBase64: string) => {
    setError(null);
    setCurrentImage(imageBase64);
    setIsAnalyzing(true);

    try {
      const diagnosis = await diagnosePlant(imageBase64, undefined, isOnline);
      setCurrentDiagnosis(diagnosis);
      setIsAnalyzing(false);
      navigate('/results');
    } catch (err: any) {
      console.error('Diagnosis error:', err);
      setError('Failed to analyze image. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Scan Your Plant
      </Typography>
      <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
        Capture a photo or upload an image to diagnose plant health issues
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Box sx={{ mb: 3 }}>
        <Tabs
          value={tab}
          onChange={(_, newValue) => setTab(newValue)}
          centered
          sx={{ mb: 3 }}
        >
          <Tab label="Upload Image" value="upload" />
          <Tab label="Use Camera" value="camera" />
        </Tabs>

        {tab === 'camera' ? (
          <CameraCapture onCapture={handleImageCapture} />
        ) : (
          <ImageUploader onUpload={handleImageCapture} />
        )}
      </Box>
    </Container>
  );
}

