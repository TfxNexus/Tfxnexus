import express from 'express'
import cors from 'cors'
import profileRouter from './routes/profile.js'
import projectsRouter from './routes/projects.js'
import resumeRouter from './routes/resume.js'
import statsRouter from './routes/stats.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://tfxnexus.vercel.app',
    /^https:\/\/tfxnexus[a-z0-9-]*\.vercel\.app$/,
  ]
}))
app.use(express.json())

app.use('/api', profileRouter)
app.use('/api', projectsRouter)
app.use('/api', resumeRouter)
app.use('/api', statsRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

export default app
