import { useState } from "react"

function Newsletter() {
  const [email, setEmail] = useState("")

  const handleSubscribe = async () => {
    const response = await fetch("http://localhost:5000/api/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    })

    const data = await response.json()
    alert(data.message)
  }

  return (
    <div>
      <input
        type="email"
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleSubscribe}>
        Subscribe
      </button>
    </div>
  )
}

export default Newsletter