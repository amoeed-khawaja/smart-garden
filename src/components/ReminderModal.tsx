import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Box,
  Typography,
} from '@mui/material';
import type { ReminderType } from '../types';
import { useStore } from '../store/useStore';
import { requestNotificationPermission } from '../services/notificationService';

interface ReminderModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ReminderModal({ open, onClose }: ReminderModalProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState<ReminderType>('watering');
  const [error, setError] = useState<string | null>(null);
  const [requestingPermission, setRequestingPermission] = useState(false);

  const addReminder = useStore((state) => state.addReminder);
  const notificationPermission = useStore((state) => state.notificationPermission);
  const setNotificationPermission = useStore((state) => state.setNotificationPermission);

  const handleRequestPermission = async () => {
    setRequestingPermission(true);
    try {
      const granted = await requestNotificationPermission();
      setNotificationPermission(granted ? 'granted' : 'denied');
      if (!granted) {
        setError('Notification permission is required to set reminders.');
      }
    } catch (err) {
      setError('Failed to request notification permission.');
    } finally {
      setRequestingPermission(false);
    }
  };

  const handleSave = () => {
    setError(null);

    if (!title.trim()) {
      setError('Please enter a reminder title.');
      return;
    }

    if (!date || !time) {
      setError('Please select both date and time.');
      return;
    }

    const dateTime = new Date(`${date}T${time}`);
    const now = new Date();

    if (dateTime <= now) {
      setError('Please select a future date and time.');
      return;
    }

    if (notificationPermission !== 'granted') {
      setError('Notification permission is required. Please allow notifications.');
      return;
    }

    const reminder = {
      id: Date.now().toString(),
      title: title.trim(),
      time: dateTime.getTime(),
      type,
      active: true,
    };

    addReminder(reminder);

    // Reset form
    setTitle('');
    setDate('');
    setTime('');
    setType('watering');
    onClose();
  };

  const handleClose = () => {
    setTitle('');
    setDate('');
    setTime('');
    setType('watering');
    setError(null);
    onClose();
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Schedule Reminder</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {notificationPermission !== 'granted' && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2" gutterBottom>
              Notifications are required for reminders to work.
            </Typography>
            <Button
              size="small"
              variant="outlined"
              onClick={handleRequestPermission}
              disabled={requestingPermission}
              sx={{ mt: 1 }}
            >
              {requestingPermission ? 'Requesting...' : 'Enable Notifications'}
            </Button>
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            label="Reminder Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Water tomato plants"
            fullWidth
            required
          />

          <FormControl fullWidth required>
            <InputLabel>Reminder Type</InputLabel>
            <Select value={type} onChange={(e) => setType(e.target.value as ReminderType)} label="Reminder Type">
              <MenuItem value="watering">Watering</MenuItem>
              <MenuItem value="treatment">Treatment</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            inputProps={{ min: today }}
            fullWidth
            required
          />

          <TextField
            label="Time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            InputLabelProps={{ shrink: true }}
            inputProps={{ step: 300 }} // 5 minute steps
            fullWidth
            required
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" disabled={notificationPermission !== 'granted'}>
          Schedule
        </Button>
      </DialogActions>
    </Dialog>
  );
}

