import Button from '@mui/material/Button';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';
import { profile } from '../data/profile.js';

export default function ResumeButton(props) {
  if (import.meta.env.MODE === 'embed') return null; // downloads are blocked in previews
  return (
    <Button
      size="large"
      variant="outlined"
      color="inherit"
      startIcon={<DownloadIcon />}
      href={`${import.meta.env.BASE_URL}${profile.resumeFile}`}
      download
      {...props}
    >
      Download resume
    </Button>
  );
}
