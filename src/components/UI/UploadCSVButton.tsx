// components/UploadCSVButton.tsx
import React from 'react';
import { Button } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

interface UploadCSVButtonProps {
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  color?: string;
  borderColor?: string;
  sx?: object;
}

const UploadCSVButton: React.FC<UploadCSVButtonProps> = ({
  onUpload,
  label = 'Upload CSV',
  color = 'green',
  borderColor = 'green',
  sx = {},
}) => {
  return (
    <Button
      variant="outlined"
      component="label"
      startIcon={<UploadFileIcon />}
      sx={{
        marginTop: '20px',
        color,
        borderColor,
        ...sx,
      }}
    >
      {label}
      <input
        type="file"
        accept=".csv"
        hidden
        onChange={onUpload}
      />
    </Button>
  );
};

export default UploadCSVButton;
