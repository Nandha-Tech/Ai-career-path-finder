
import React, { useEffect, useState } from 'react'
import { Paper, Typography, Stack, Chip, Button, Box } from '@mui/material'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const mapping: Record<string, { title: string; skills: string[]; desc: string; resources: string[] }> = {
  frontend: { title: 'Frontend Engineer', skills: ['React', 'TypeScript', 'CSS', 'Testing'], desc: 'Build delightful UIs and interactive web apps.', resources: ['reactjs.org', 'frontendmasters.com'] },
  backend: { title: 'Backend Engineer', skills: ['Node.js', 'Databases', 'APIs'], desc: 'Design systems, APIs, and services.', resources: ['nodejs.org', 'pluralsight.com'] },
  data: { title: 'Data Engineer', skills: ['SQL', 'ETL', 'Spark'], desc: 'Build data pipelines and infrastructure.', resources: ['kaggle.com', 'datacamp.com'] },
  ml: { title: 'Machine Learning Engineer', skills: ['Python', 'ML', 'Modeling'], desc: 'Create models and ML pipelines.', resources: ['paperswithcode.com', 'fast.ai'] },
  ux: { title: 'UX / Product Designer', skills: ['Figma', 'User Research', 'Prototyping'], desc: 'Design user experiences and prototypes.', resources: ['figma.com', 'uxdesign.cc'] },
  pm: { title: 'Product Manager', skills: ['Roadmapping', 'Stakeholder mgmt', 'Strategy'], desc: 'Lead product vision and execution.', resources: ['productschool.com'] },
  product: { title: 'Product Role', skills: ['Strategy', 'Market Research'], desc: 'Product-focused career.', resources: ['intercom.com'] }
}

export default function Result() {
  const [res, setRes] = useState<{ scores: Record<string,number>; items: string[] } | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('cpf_result')
    if (raw) setRes(JSON.parse(raw))
    else setRes({ scores: { frontend: 8, ml: 5 }, items: ['frontend', 'ml'] })
  }, [])

  if (!res) return null

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Stack spacing={3}>
        <Paper sx={{ p:4, borderRadius:3, boxShadow:6 }}>
          <Typography variant="h4" fontWeight={700}>Suggested Career Paths</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb:2 }}>Based on your answers — curated suggestions and learning paths.</Typography>
          <Stack spacing={2}>
            {res.items.map((id) => {
              const info = mapping[id] || mapping['frontend']
              return (
                <Paper key={id} sx={{ p:3, borderRadius:2, bgcolor: 'grey.50' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="h6">{info.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{info.desc}</Typography>
                      <Stack direction="row" spacing={1} sx={{ mt:1 }}>
                        {info.skills.map(s => <Chip key={s} label={s} />)}
                      </Stack>
                    </Box>
                    <Box textAlign="right">
                      <Button component={Link} to="/quiz" variant="contained">Retake</Button>
                    </Box>
                  </Stack>
                  <Box sx={{ mt:2 }}>
                    <Typography variant="subtitle2">Resources</Typography>
                    <Stack direction="row" spacing={1}>
                      {info.resources.map(r => <Button key={r} variant="text" href={`https://${r}`} target="_blank">{r}</Button>)}
                    </Stack>
                  </Box>
                </Paper>
              )
            })}
          </Stack>
        </Paper>
      </Stack>
    </motion.div>
  )
}
