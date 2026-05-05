import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D",
  },
  {
    skill: "TypeScript",
    level: "intermediate",
    color: "#C3DCAF",
  },
  {
    skill: "Angular",
    level: "intermediate",
    color: "#E84F33",
  },
  {
    skill: "C#",
    level: "beginner",
    color: "#60DAFB",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <img src="./profile-pic.jpg" alt="Jessica Franke" className="avatar" />
  );
}

function Intro() {
  return (
    <main>
      <h1>Jessica Franke</h1>
      <p>
        Motivated, organized, and dedicated full stack web developer seeks to
        obtain a position with a progressive organization that will allow me to
        demonstrate my technical, communication and leadership skills.
      </p>
    </main>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((skill) => (
        <Skill skillObj={skill} />
      ))}
    </div>
  );
}

function Skill({ skillObj }) {
  return (
    <div className="skill" style={{ backgroundColor: skillObj.color }}>
      <span>{skillObj.skill}</span>
      <span>
        {skillObj.level === "beginner" && "👶"}
        {skillObj.level === "intermediate" && "👍"}
        {skillObj.level === "advanced" && "💪"}
        {/* {skillObj.level === "advanced"
          ? "💪"
          : skillObj.level === "intermediate"
            ? "👍"
            : "👶"} */}
      </span>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
