# Task Manager (simple, teaching version)

## Run it
```bash
npm install
npm run dev
```
Open the local URL Vite prints (usually http://localhost:5173).

## Folder structure
```
task-manager/
├── index.html            # includes Bootstrap CDN for the btn/form-control classes
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx           # ReactDOM entry point
    ├── App.jsx            # Parent: all state + logic lives here
    ├── App.css
    ├── index.css
    └── Components/
        └── TaskItem.jsx   # Child component (only one, on purpose)
```

## Concepts and where to point students
- **Functional components (parent/child)**: `App` renders `TaskItem`. One
  relationship only — easy to diagram.
- **Props**: `TaskItem` receives `taskName`, `onComplete`, `onDelete`,
  `showButtons` as plain props.
- **Lists & Keys**: `myTasks.map((task, index) => ...)` in `App.jsx`,
  `key={index}`.
- **useState**: three independent pieces — `newTask`, `myTasks`,
  `completedTasks`.
- **useEffect**: one simple effect that updates the browser tab title
  whenever `myTasks` changes — no JSON, no localStorage.
- **Two-way binding**: the input's `value` and `onChange` in `App.jsx`.
- **Conditional rendering**: empty-state messages (ternary), and hiding
  action buttons on completed tasks (`&&`).
- **Prop drilling**: `onComplete` / `onDelete` are defined in `App` and
  passed straight down to `TaskItem`.

## Deliberately left out (for a later lesson)
- No localStorage — tasks reset on refresh. Good "what's missing?" prompt.
- No unique ids — `key={index}` is used. Worth revisiting once students
  are comfortable, to explain why ids are safer once lists can reorder.
- No priority/tags — kept to one field (task text) to avoid noise.
