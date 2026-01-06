import { useEffect, useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Chip,
  CircularProgress,
} from '@mui/material';
import { Delete, ClearAll, Visibility, Home } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import DiagnosisCard from '../components/DiagnosisCard';
import CareSteps from '../components/CareSteps';

export default function History() {
  const navigate = useNavigate();
  const scanHistory = useStore((state) => state.scanHistory);
  const isLoadingHistory = useStore((state) => state.isLoadingHistory);
  const loadHistory = useStore((state) => state.loadHistory);
  const removeFromHistory = useStore((state) => state.removeFromHistory);
  const clearHistory = useStore((state) => state.clearHistory);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewingEntry, setViewingEntry] = useState<any>(null);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleDelete = async () => {
    if (selectedId) {
      await removeFromHistory(selectedId);
      setDeleteDialogOpen(false);
      setSelectedId(null);
    }
  };

  const handleClear = async () => {
    await clearHistory();
    setClearDialogOpen(false);
  };

  const handleView = (entry: any) => {
    setViewingEntry(entry);
    setViewDialogOpen(true);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  if (isLoadingHistory) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Scan History
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Home />}
            onClick={() => navigate('/')}
          >
            Home
          </Button>
          {scanHistory.length > 0 && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<ClearAll />}
              onClick={() => setClearDialogOpen(true)}
            >
              Clear All
            </Button>
          )}
        </Box>
      </Box>

      {scanHistory.length === 0 ? (
        <Alert severity="info">
          <Typography variant="body1">No scan history yet.</Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/scan')}
            sx={{ mt: 2 }}
          >
            Scan Your First Plant
          </Button>
        </Alert>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {scanHistory.map((entry) => (
            <Box key={entry.id}>
              <Card>
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    paddingTop: '75%', // 4:3 aspect ratio
                    bgcolor: 'black',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={entry.image}
                    alt="Plant scan"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </Box>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {entry.diagnosis.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {formatDate(entry.timestamp)}
                  </Typography>
                  <Chip
                    label={`${entry.diagnosis.confidence}% confidence`}
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  <Chip
                    label={`Severity: ${entry.diagnosis.severity}`}
                    size="small"
                    color={
                      entry.diagnosis.severity === 'High'
                        ? 'error'
                        : entry.diagnosis.severity === 'Medium'
                        ? 'warning'
                        : 'success'
                    }
                  />
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => handleView(entry)}
                  >
                    View Details
                  </Button>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => {
                      setSelectedId(entry.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Delete />
                  </IconButton>
                </CardActions>
              </Card>
            </Box>
          ))}
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Scan?</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this scan? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Clear All Confirmation Dialog */}
      <Dialog open={clearDialogOpen} onClose={() => setClearDialogOpen(false)}>
        <DialogTitle>Clear All History?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete all scan history? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setClearDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleClear} color="error" variant="contained">
            Clear All
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Details Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Scan Details</DialogTitle>
        <DialogContent>
          {viewingEntry && (
            <Box>
              <Box sx={{ mb: 3, borderRadius: 2, overflow: 'hidden', bgcolor: 'black' }}>
                <img
                  src={viewingEntry.image}
                  alt="Plant scan"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </Box>
              <Box sx={{ mb: 3 }}>
                <DiagnosisCard diagnosis={viewingEntry.diagnosis} />
              </Box>
              <CareSteps disease={viewingEntry.diagnosis} />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

