import "./App.css";

const topics = [
  { title: "let & const", desc: "Predictable State" },
  { title: "Arrow Functions", desc: "Lexical this" },
  { title: "Destructuring", desc: "Clean APIs" },
  { title: "Spread & Rest", desc: "Immutable Updates" },
  { title: "Template Literals", desc: "Dynamic UI & Logs" },
  { title: "Default Parameters", desc: "Stable APIs" },
  { title: "Modules", desc: "Architecture Backbone" },
  { title: "Classes", desc: "Framework Internals" },
  { title: "Promises", desc: "Async Control Flow" },
  { title: "Async / Await", desc: "Readable Side Effects" },
  { title: "Closures", desc: "State & Memory Model" },
  { title: "Higher Order Functions", desc: "Composition" },
  { title: "Array Methods", desc: "Declarative UI" },
  { title: "Optional Chaining", desc: "Avoid Errors" },
  { title: "Generators", desc: "Control Flow Engines" },
  { title: "WeakMap / WeakSet", desc: "Memory Safety" },
  { title: "Immutability", desc: "Performance" },
  { title: "Functional Programming", desc: "Pure Functions" }
];

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>ES6+ Essentials</h1>
        <p>For Framework Engineering</p>
      </header>

      <div className="grid">
        {topics.map((item, index) => (
          <div className="card" key={index}>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>Week 2 | Frontend Lab</p>
      </footer>
    </div>
  );
}

export default App;
