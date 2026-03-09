import express from 'express'
import { router as usersRouter } from './userRoute.js'

export const router = express.Router()

router.use('/v3', usersRouter)