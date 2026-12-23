import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import CopyIcon from '@mui/icons-material/ContentCopy';
import ResumeButton from '../components/ResumeButton.jsx';
import { PageHeader, Section } from '../components/Page.jsx';
import { profile } from '../data/profile.js';

const rows = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: true },
  { label: 'Phone', value: profile.phone, href: `tel:+1${profile.phone.replace(/\D/g, '')}`, copy: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/swalpesh-kotalwar', href: profile.linkedin },
  { label: 'GitHub', value: 'github.com/swalpesh', href: profile.github },
  { label: 'Location', value: `${profile.location}. ${profile.relocation}.` },
].filter((r) => r.value);

export default function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState('');

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const copy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(`${label} copied`);
    } catch {
      setToast(`Copy is blocked in this browser. Select the ${label.toLowerCase()} and copy it.`);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name';
    if (!form.message.trim()) next.message = 'Write a short message';
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      e.target.elements[first].focus();
      return;
    }
    const subject = form.subject.trim() || `Message from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n${form.name.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setToast('Opening your email app. Send the message from there.');
  };

  const field = (name) => ({
    id: name, name, value: form[name], onChange: update, error: Boolean(errors[name]), helperText: errors[name], fullWidth: true,
  });

  return (
    <>
      <PageHeader title="Contact" intro="Email is the quickest way to reach me about a role or a project." />
      <Section>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 9 }, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) minmax(0,1fr)' } }}>
          <Box>
            <Box component="dl" sx={{ m: 0, borderTop: 2, borderColor: 'text.primary' }}>
              {rows.map((r) => (
                <Box key={r.label} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 1.75, minHeight: 78, borderBottom: 1, borderColor: 'divider' }}>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography component="dt" variant="body2" color="text.secondary">{r.label}</Typography>
                    <Typography component="dd" sx={{ m: 0, fontWeight: 600, overflowWrap: 'anywhere' }}>
                      {r.href
                        ? <Link href={r.href} color="inherit" target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{r.value}</Link>
                        : r.value}
                    </Typography>
                  </Box>
                  {r.copy && (
                    <Tooltip title={`Copy ${r.label.toLowerCase()}`}>
                      <IconButton aria-label={`Copy ${r.label.toLowerCase()}`} color="primary" onClick={() => copy(r.label, r.value)}><CopyIcon /></IconButton>
                    </Tooltip>
                  )}
                </Box>
              ))}
            </Box>
            <ResumeButton sx={{ mt: 4 }} />
          </Box>

          <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 2.5, alignContent: 'start' }}>
            <Typography variant="h2">Write a message</Typography>
            <TextField label="Your name" required autoComplete="name" {...field('name')} />
            <TextField label="Subject" {...field('subject')} />
            <TextField label="Message" required multiline minRows={6} {...field('message')} />
            <Box>
              <Button type="submit" size="large" variant="contained">Open in email app</Button>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                This opens a draft in your own email app, addressed to me.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Section>
      <Snackbar open={Boolean(toast)} autoHideDuration={4000} onClose={() => setToast('')} message={toast} />
    </>
  );
}
