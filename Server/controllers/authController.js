export const loginUser = (req, res) => {

  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" })
  }

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({ message: "Login successful" })
  }

  res.status(401).json({ message: "Invalid login" })
}