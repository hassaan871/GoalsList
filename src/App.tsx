import { useState } from "react";

import goalsImg from "./assets/goals.jpg";

import Header from "./components/Header.tsx";
import CourseGoal from "./components/CourseGoal.tsx";
import CourseGoalList from "./components/CourseGoalList.tsx";
import NewGoal from "./components/NewGoal.tsx";

export type CourseGoal = {
  id: number;
  title: string;
  description: string;
};

export default function App() {
  const [goals, setGoals] = useState<CourseGoal[]>([]);

  function addGoalHandler(goal: string, summary: string) {

    setGoals((prevGoals) => {
      const newGoal: CourseGoal = {
        id: Math.round(Math.random() * 1000),
        title: goal,
        description: summary,
      };
      return [...prevGoals, newGoal];
    });
  }

  function deleteGoalHandler(id: number) {
    setGoals(
      prevGoals => prevGoals.filter((goal) => goal.id != id)
    );
  }

  return (
    <main>
      <Header image={{ src: goalsImg, alt: "A list of goals" }}>
        <p>Your Course Goals</p>
      </Header>
      <NewGoal onAddGoal={addGoalHandler}/>
      <CourseGoalList goals={goals} onDeleteGoal={deleteGoalHandler}/>
    </main>
  );
}
