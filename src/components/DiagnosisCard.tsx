import { Box, Card, CardContent, Typography, LinearProgress, Chip, Skeleton } from '@mui/material';
import { LocalHospital, CheckCircle, Warning, Error } from '@mui/icons-material';
import type { Disease } from '../types';

interface DiagnosisCardProps {
  diagnosis: Disease | null;
  isLoading?: boolean;
}

export default function DiagnosisCard({ diagnosis, isLoading }: DiagnosisCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Skeleton variant="text" width="60%" height={40} />
          <Skeleton variant="rectangular" height={20} sx={{ mt: 2, mb: 1 }} />
          <Skeleton variant="text" width="40%" />
        </CardContent>
      </Card>
    );
  }

  if (!diagnosis) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low':
        return 'success';
      case 'Medium':
        return 'warning';
      case 'High':
        return 'error';
      default:
        return 'default';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Low':
        return <CheckCircle />;
      case 'Medium':
        return <Warning />;
      case 'High':
        return <Error />;
      default:
        return <LocalHospital />;
    }
  };

  const isHealthy = diagnosis.name === 'Healthy';

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <LocalHospital color={isHealthy ? 'success' : 'primary'} />
          <Typography variant="h5" component="h2">
            {diagnosis.name}
          </Typography>
        </Box>

        {diagnosis.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {diagnosis.description}
          </Typography>
        )}

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Confidence
            </Typography>
            <Typography variant="body2" fontWeight="medium">
              {diagnosis.confidence}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={diagnosis.confidence}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'grey.200',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                bgcolor: isHealthy ? 'success.main' : 'primary.main',
              },
            }}
          />
        </Box>

        <Chip
          icon={getSeverityIcon(diagnosis.severity)}
          label={`Severity: ${diagnosis.severity}`}
          color={getSeverityColor(diagnosis.severity) as any}
          variant="outlined"
          sx={{ fontWeight: 'medium' }}
        />
      </CardContent>
    </Card>
  );
}

