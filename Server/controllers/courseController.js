export const getCourses = (req, res) => {

  const courses = [
    { id: 1, name: "Web Development" },
    { id: 2, name: "Software Development" },
    { id: 3, name: "Apps Development" }
  ]

  res.json(courses)
}