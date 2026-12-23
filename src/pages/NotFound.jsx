import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import { PageHeader } from '../components/Page.jsx';

export default function NotFound() {
  return (
    <PageHeader title="This page doesn’t exist" intro="The address may be mistyped, or the page may have moved.">
      <Button component={Link} to="/" size="large" variant="contained" sx={{ mt: 4 }}>Go to the home page</Button>
    </PageHeader>
  );
}
