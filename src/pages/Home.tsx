
import { Box, Typography, Button, Stack, Paper } from '@mui/material'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 6 }}>
        <Stack spacing={3} alignItems="flex-start">
          <Typography variant="h3" fontWeight={700}>AI Career Path Finder</Typography>
          <Typography variant="body1" color="text.secondary">
            Interactive quiz that suggests career tracks, skill sets, and resources — great for showcasing product thinking and polished frontend work.
          </Typography>
          <Box>
            <Button component={Link} to="/quiz" variant="contained" size="large" sx={{ mr: 2 }}>Start Quiz</Button>
            <Button component={Link} to="/result" variant="outlined" size="large">View Sample Result</Button>
          </Box>
        </Stack>
      </Paper>
      <Box sx={{ mt: 6, display: 'grid', gap: 16 }}>
        <Feature title="Interactive UI" desc="Smooth transitions, progress, and instant feedback." />
        <Feature title="Actionable Results" desc="Career suggestions with skill lists and learning resources." />
      </Box>
    </motion.div>
  )
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <Paper sx={{ p:3, borderRadius: 2, boxShadow: 3 }}>
      <Typography variant="h6">{title}</Typography>
      <Typography variant="body2" color="text.secondary">{desc}</Typography>
    </Paper>
  )
}
