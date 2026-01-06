import { useEffect } from 'react';
import { Container, Box, Typography, Button, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Save, Home } from '@mui/icons-material';
import DiagnosisCard from '../components/DiagnosisCard';
import CareSteps from '../components/CareSteps';
import { useStore } from '../store/useStore';
import { diseaseDatabase } from '../utils/diseaseData';

export default function Results() {
  const navigate = useNavigate();
  const currentImage = useStore((state) => state.currentImage);
  const currentDiagnosis = useStore((state) => state.currentDiagnosis);
  const isAnalyzing = useStore((state) => state.isAnalyzing);
  const addToHistory = useStore((state) => state.addToHistory);

  useEffect(() => {
    // Redirect to scan if no image or diagnosis
    if (!currentImage && !isAnalyzing) {
      navigate('/scan');
    }
  }, [currentImage, isAnalyzing, navigate]);

  const handleSave = async () => {
    if (!currentImage || !currentDiagnosis) return;

    const diseaseInfo = diseaseDatabase[currentDiagnosis.name];
    const treatment = diseaseInfo
      ? diseaseInfo.treatmentSteps.map((step) => `${step.step}. ${step.title}: ${step.description}`).join('\n')
      : 'No treatment information available.';

    const entry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      image: currentImage,
      diagnosis: currentDiagnosis,
      treatment,
    };

    try {
      await addToHistory(entry);
      navigate('/history');
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  if (isAnalyzing) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <DiagnosisCard diagnosis={null} isLoading={true} />
      </Container>
    );
  }

  if (!currentDiagnosis) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="info">No diagnosis available. Please scan a plant first.</Alert>
        <Button
          variant="contained"
          startIcon={<Home />}
          onClick={() => navigate('/')}
          sx={{ mt: 2 }}
        >
          Go Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Diagnosis Results
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Home />}
          onClick={() => navigate('/')}
        >
          Home
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        {currentImage && (
          <Box
            sx={{
              mb: 3,
              borderRadius: 2,
              overflow: 'hidden',
              bgcolor: 'black',
            }}
          >
            <img
              src={currentImage}
              alt="Scanned plant"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </Box>
        )}
      </Box>

      <Box sx={{ mb: 3 }}>
        <DiagnosisCard diagnosis={currentDiagnosis} />
      </Box>

      <Box sx={{ mb: 3 }}>
        <CareSteps disease={currentDiagnosis} />
      </Box>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={handleSave}
          size="large"
        >
          Save to History
        </Button>
        <Button
          variant="outlined"
          onClick={() => navigate('/scan')}
          size="large"
        >
          Scan Another
        </Button>
      </Box>
    </Container>
  );
}

