import { useRef, useState } from 'react';
import { Box, Button, Paper, Typography, Alert } from '@mui/material';
import { CloudUpload, Image as ImageIcon } from '@mui/icons-material';
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from '../utils/constants';

interface ImageUploaderProps {
  onUpload: (imageBase64: string) => void;
}

export default function ImageUploader({ onUpload }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);

    // Validate file type
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError('Please select a JPEG or PNG image file.');
      return;
    }

    // Validate file size
    if (file.size > MAX_IMAGE_SIZE) {
      setError(`Image size must be less than ${MAX_IMAGE_SIZE / 1024 / 1024}MB.`);
      return;
    }

    // Read file as base64
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onUpload(result);
    };
    reader.onerror = () => {
      setError('Failed to read image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleClear = () => {
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Paper
        elevation={3}
        sx={{
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ALLOWED_IMAGE_TYPES.join(',')}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />

        {!preview ? (
          <>
            <ImageIcon sx={{ fontSize: 64, color: 'text.secondary' }} />
            <Typography variant="body1" color="text.secondary" textAlign="center">
              Upload a plant image from your device
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Supported formats: JPEG, PNG (Max {MAX_IMAGE_SIZE / 1024 / 1024}MB)
            </Typography>
            <Button
              variant="contained"
              startIcon={<CloudUpload />}
              onClick={handleClick}
              size="large"
            >
              Choose Image
            </Button>
          </>
        ) : (
          <>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                maxWidth: '100%',
                borderRadius: 2,
                overflow: 'hidden',
                bgcolor: 'black',
              }}
            >
              <img
                src={preview}
                alt="Preview"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2, width: '100%' }}>
              <Button variant="outlined" onClick={handleClear} fullWidth>
                Remove
              </Button>
              <Button
                variant="contained"
                onClick={handleClick}
                fullWidth
                color="primary"
              >
                Change Image
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
}

