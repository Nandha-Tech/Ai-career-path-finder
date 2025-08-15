
import React, { useState } from 'react'
import { Box, Paper, Typography, Stack, Button, LinearProgress } from '@mui/material'
import { questions } from '../data/questions'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<string,string>>({})
  const [index, setIndex] = useState(0)
  const nav = useNavigate()

  const q = questions[index]
  const progress = Math.round(((index) / questions.length) * 100)

  const choose = (optId: string) => {
    const nextAnswers = { ...answers, [q.id]: optId }
    setAnswers(nextAnswers)
    if (index < questions.length - 1) {
      setIndex(i => i + 1)
    } else {
      // compute simple scoring and store result
      const scores: Record<string, number> = {}
      for (const qu of questions) {
        const aid = nextAnswers[qu.id] || qu.options[0].id
        const choice = qu.options.find(o => o.id === aid) || qu.options[0]
        for (const k of Object.keys(choice.scores)) scores[k] = (scores[k]||0) + (choice.scores[k]||0)
      }
      const items = Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0])
      localStorage.setItem('cpf_result', JSON.stringify({ scores, items }))
      nav('/result')
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Paper sx={{ p:4, borderRadius:3, boxShadow:6 }}>
        <Stack spacing={2}>
          <Typography variant="h5">{q.q}</Typography>
          <Stack spacing={2}>
            {q.options.map(opt => (
              <Button key={opt.id} variant="outlined" onClick={() => choose(opt.id)}>{opt.text}</Button>
            ))}
          </Stack>
          <Box>
            <LinearProgress variant="determinate" value={progress} />
            <Typography variant="caption">{index+1} / {questions.length}</Typography>
          </Box>
        </Stack>
      </Paper>
    </motion.div>
  )
}
