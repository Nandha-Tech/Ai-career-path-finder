
import React from 'react'
import { Container, AppBar, Toolbar, Typography, Box } from '@mui/material'

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      <AppBar position="static" color="primary" enableColorOnDark>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>AI Career Path Finder</Typography>
    
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 6, flexGrow: 1 }}>{children}</Container>
      <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary' }}>
        Built with React • MUI • Framer Motion • Tailwind
      </Box>
    </Box>
  )
}
