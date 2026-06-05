import { Subscriber } from "../models/Subscriber.js"

export const subscribeUser = async (req, res) => {

  try {

    const { email } = req.body

    if (!email) {
      return res.status(400).json({ message: "Email required" })
    }

    const newSubscriber = new Subscriber({ email })

    await newSubscriber.save()

    res.json({ message: "Subscribed successfully" })

  } catch (error) {

    res.status(500).json({ message: "Server error" })

  }

}