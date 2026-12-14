import type { Request, Response } from "express"
import User from "../models/User"

export class AuthController {

    static createAccount = async (req: Request, res: Response) => {
        try {
            const user = new User({ ...req.body, confirmed: false })
            await user.save()

            res.send('Cuenta creada, revisa tu email para confirmarla')
        } catch (error) {
            console.error(error)
            if (error.name === 'ValidationError') {
                res.status(400).json({ error: error.message })
            } else if (error.code === 11000) {
                res.status(409).json({ error: 'El email ya está registrado' })
            } else {
                res.status(500).json({ error: 'Hubo un error' })
            }
        }
    }
}