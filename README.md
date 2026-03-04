
## WELCOME TO ( সহজ সরল সিম্পল ) ASSIGNMENT-02


---


# Customer Support Zone

This project is a React-based **Customer Support Zone** designed to display customer tickets, track progress, and mark them as resolved. It follows a Figma design and includes additional features like status management, responsiveness, and toast notifications using **React-Toastify**.

---

## 📌 Features & Requirements 

### ✅ Navbar 

* Website name/logo on the **left**.
* Menu items and **New Ticket** button on the **right**.

### ✅ Banner

* Banner section designed according to Figma.
* Shows a **linear gradient** background.
* Displays ticket statistics:

  * **In Progress Count**
  * **Resolved Count** (default = 0).

### ✅ Main Section

1. **JSON Data **

   * Created **10–15 tickets** with the following properties:

     * `id`, `title`, `description`, `customer`, `priority`, `status`, `createdAt`.

2. **Ticket Cards**

   * Display all ticket information in a **card layout**.
   * Cards arranged in a **2-column grid** (left side).

3. **Task Status Section**

   * Clicking a card adds it to the **Task Status Section** (right side) and shows alert. It will increase the count of in-progress in banner
   * Task Status shows:

     * Ticket Title
     * **Complete Button**
   * Clicking **Complete Button**:

     * show alert
     


### ✅ Footer 

* Designed according to Figma.

### ✅ Responsiveness 

* The entire website is **responsive** for mobile devices.

### ✅ Readme: 
Create a README file to answer the following question-

 - What is JSX, and why is it used?
 - What is the difference between State and Props?
 - What is the useState hook, and how does it work?
 - How can you share state between components in React?
 - How is event handling done in React?

### 📘 React Concepts Explained

**What is JSX, and why is it used?**
JSX (JavaScript XML) is a syntax extension that allows HTML‑like markup inside JavaScript. It makes the UI code more readable and expressive by letting developers declare component structure in a template‑style format. Under the hood Babel compiles JSX into `React.createElement` calls.

**What is the difference between State and Props?**
- **State** is internal to a component and managed by that component (using hooks like `useState`). It can change over time, triggering re‑renders.
- **Props** (short for properties) are read‑only values passed from a parent to a child component. Props allow data flow down the component tree but cannot be modified by the receiving component.

**What is the useState hook, and how does it work?**
`useState` is a React hook that lets functional components maintain state. Calling `const [value, setValue] = useState(initial)` returns a state variable and an updater function. When you call `setValue`, React schedules a re‑render with the new state.

**How can you share state between components in React?**
State can be lifted up to the closest common ancestor and then passed down via props. For more complex scenarios, you can use context (`React.createContext`), global state libraries (Redux, Zustand), or custom hooks to provide shared state.

**How is event handling done in React?**
React events are written in camelCase (e.g. `onClick`) and passed functions as handlers. You provide a function reference or arrow function to the event prop: `<button onClick={() => doSomething()}>`. React wraps native events in its own `SyntheticEvent` for cross‑browser consistency.

---

### 

## 📌 Challenge Requirements 

### 🔔 React-Toastify 

* Used **React-Toastify** to replace all alerts with stylish toast notifications.

### 📝 Task Completion Logic 

Clicking **Complete Button**:

1. It is **removed from Task Status**. 
2. It is added to the **Resolved List**. 
3. The **In Progress count decreases**. 
4. The **Resolved count increases**. 
5. It is removed from the **Customer Tickets list**. 



## 🧰 Required Technology Stack

- **HTML**
- **CSS** (Vanilla / Tailwind / DaisyUI)
- **JavaScript**
- **React.js** (Mandatory)

> ⚠️ **Important:** The project must be built using **React.js**. Other frameworks such as Vue are not permitted.

---

## 📌 Project Rules

- ✅ At least **5 meaningful commits** are required.
- ❌ Do not use dummy text where real data can be displayed.

---

## 🔗 Submission
- **Live Link :** YOUR_DEPLOYED_URL_HERE
- **GitHub Repository:** YOUR_REPO_URL_HERE


### 📅 Deadline For 60 marks: 5th March, 2026 (11:59 pm ⏱️)

### 📅 Deadline For 50 marks: 6th March, 2026 (11:59 pm ⏱️)

### 📅 Deadline For 30 marks: Until the next assignment is published.

---

## 🚀 Running the App Locally

1. Open a terminal in `customer-support-zone` folder.
2. Run `npm install` to install dependencies (if not done already).
3. Start the dev server with `npm run dev`.
4. Visit `http://localhost:5173` in your browser to see the Customer Support Zone.


---


