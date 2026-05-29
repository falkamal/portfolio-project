export default function handler(req, res) {

  const skills = [
    { id: 1, name: "HTML & CSS" },
    { id: 2, name: "JavaScript" },
    { id: 3, name: "Java" },
    { id: 4, name: "SQL" }
  ];

  res.status(200).json(skills);

}