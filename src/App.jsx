import PostCard from "./PostCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Like & Dislike Counter</h1>

      <PostCard
        title="React Basics"
        content="Understanding components and JSX."
      />

      <PostCard
        title="Learning useState"
        content="Managing state in React."
      />

      <PostCard
        title="React Hooks"
        content="Hooks make React development easier."
      />
    </div>
  );
}

export default App;