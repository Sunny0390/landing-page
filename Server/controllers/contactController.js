export const sendMessage = (req, res) => {

  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" })
  }

  console.log(name, email, message)

  res.json({ message: "Message sent successfully" })
}