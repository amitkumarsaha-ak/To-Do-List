# 📝 To-Do List

> A lightweight browser-based task management application for creating, editing, completing, and deleting tasks with optional date and time information.

## 📌 Overview

**To-Do List** is a simple client-side task management application built with **HTML, CSS, and JavaScript**.

The application allows users to:

* Create tasks
* Add a date and time
* Edit existing tasks
* Mark tasks as completed
* Delete tasks
* View active tasks
* View completed tasks
* Persist tasks in browser `localStorage`

The project is available on GitHub:

**Repository:**
https://github.com/amitkumarsaha-ak/To-Do-List

The repository currently contains `script.js`, `style.css`, and `test.html`.

---

## ✨ Features

### ➕ Add Tasks

Users can create a new task using the floating **＋** button.

Each task can contain:

* Task name
* Date
* Time

The task creation interface is implemented through a modal form.

### ✏️ Edit Tasks

Existing active tasks can be edited.

Users can update:

* Task name
* Date
* Time

The application loads the selected task's existing values into the editing form.

### ✅ Complete Tasks

Users can mark an active task as completed using the **✓** button.

Completed tasks are moved from the Active view to the Completed view.

### ❌ Delete Tasks

Tasks can be permanently removed using the delete button.

### 📂 Active & Completed Views

The bottom navigation provides two task views:

```text
Active
Completed
```

The application filters tasks according to their completion status.

### 💾 Local Storage

Tasks are stored in the browser's `localStorage`.

The application loads previously saved tasks when it starts:

```javascript
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
```

Changes are saved using:

```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

Therefore, tasks persist between browser sessions on the same browser/device.

---

## 🛠️ Technologies Used

### Frontend

* **HTML5** — application structure
* **CSS3** — user interface and responsive layout
* **JavaScript** — task management and application logic
* **Browser localStorage** — client-side data persistence

No backend server or database is required.

---

## 🏗️ System Architecture

```text
                    ┌──────────────────────┐
                    │      Web Browser     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │      test.html       │
                    │    Application UI    │
                    └──────────┬───────────┘
                               │
                     ┌─────────┴─────────┐
                     │                   │
                     ▼                   ▼
              ┌──────────────┐    ┌──────────────┐
              │   style.css  │    │  script.js   │
              │ UI / Styling │    │  App Logic   │
              └──────────────┘    └──────┬───────┘
                                         │
                                         ▼
                                ┌─────────────────┐
                                │   localStorage  │
                                │  Task Storage   │
                                └─────────────────┘
```

---

## 🔄 Application Flow

```text
Open Application
       ↓
Load Tasks from localStorage
       ↓
Display Active Tasks
       ↓
 ┌──────────────┬──────────────┬──────────────┐
 ▼              ▼              ▼              ▼
Add            Edit          Complete        Delete
Task           Task            Task            Task
 │              │              │              │
 └──────────────┴──────────────┴──────────────┘
                       ↓
               Save to localStorage
                       ↓
                    Re-render
```

The JavaScript implementation uses a central `render()` function to rebuild the visible task list after task changes.

---

## 📁 Project Structure

```text
To-Do-List/
│
├── test.html
├── style.css
└── script.js
```

### File Description

| File        | Description                           |
| ----------- | ------------------------------------- |
| `test.html` | Main application interface            |
| `style.css` | Application styling                   |
| `script.js` | Task management and interaction logic |

The current repository contains these three files on the `main` branch.

---

## 🎨 User Interface

The application uses a compact, card-style interface.

### Main Layout

```text
┌──────────────────────────────────┐
│          ACTIVE TASKS            │
├──────────────────────────────────┤
│                                  │
│  ┌────────────────────────────┐  │
│  │ Task 1              ✎ ✓ ✕ │  │
│  │ Date / Time               │  │
│  └────────────────────────────┘  │
│                                  │
│  ┌────────────────────────────┐  │
│  │ Task 2              ✎ ✓ ✕ │  │
│  │ Date / Time               │  │
│  └────────────────────────────┘  │
│                                  │
│                         ┌─────┐  │
│                         │  +  │  │
│                         └─────┘  │
├──────────────────────────────────┤
│       Active  |  Completed       │
└──────────────────────────────────┘
```

The CSS defines a 400×640px application container with rounded corners, a card-based task list, a floating action button, modal form, and bottom navigation.

---

## 📝 Task Data Structure

Each task is stored as a JavaScript object:

```javascript
{
  id: Date.now(),
  text: "Task name",
  date: "2026-08-16",
  time: "10:30",
  completed: false
}
```

The task contains:

| Property    | Description            |
| ----------- | ---------------------- |
| `id`        | Unique task identifier |
| `text`      | Task name              |
| `date`      | Optional task date     |
| `time`      | Optional task time     |
| `completed` | Completion status      |

The structure is implemented directly in `script.js`.

---

## 🔍 Task Filtering

The application maintains two views:

### Active

Displays tasks where:

```javascript
!t.completed
```

### Completed

Displays tasks where:

```javascript
t.completed
```

This filtering is handled inside the `render()` function.

---

## 💾 Data Persistence

The application uses browser storage rather than a server-side database.

### Save

```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

### Load

```javascript
JSON.parse(localStorage.getItem("tasks")) || [];
```

This means:

* No database setup is required.
* No API is required.
* No login is required.
* Data is stored locally in the browser.

> **Note:** Clearing browser storage or using a different browser/device can remove or make the saved tasks unavailable.

---

## 🚀 Installation

Because this is a static frontend application, no package installation is required.

### 1. Clone the Repository

```bash
git clone https://github.com/amitkumarsaha-ak/To-Do-List.git
```

### 2. Navigate to the Project

```bash
cd To-Do-List
```

### 3. Open the Application

Open:

```text
test.html
```

in a modern web browser.

---

## 💻 Run with VS Code

For development, you can use **Live Server**.

1. Open the project in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `test.html`.
4. Select **Open with Live Server**.
5. The application will open in your browser.

---

## 🧪 Usage

### Add a Task

1. Click the **＋** button.
2. Enter a task name.
3. Select a date if needed.
4. Select a time if needed.
5. Click **Save**.

### Edit a Task

1. Find the task under **Active**.
2. Click the **✎** button.
3. Modify the task information.
4. Click **Save**.

### Complete a Task

1. Find the task under **Active**.
2. Click the **✓** button.
3. The task becomes completed.
4. Switch to **Completed** to view it.

### Delete a Task

Click the **✕** button on an active task.

---

## ⚡ Performance

The application is lightweight because all task operations are handled locally in the browser.

There is:

* No backend
* No database
* No external API
* No framework dependency
* No server-side processing

This makes the project quick to load and easy to run locally.

---

## 🔐 Privacy

Task information is stored in the browser's `localStorage`.

The current implementation does not send tasks to a remote server or external API.

However, `localStorage` should not be considered a secure storage mechanism for highly sensitive information.

Avoid storing:

* Passwords
* Financial information
* Confidential credentials
* Highly sensitive personal information

---

## ⚠️ Current Limitations

The current implementation is intentionally simple.

Some limitations include:

* No backend database
* No user accounts
* No cloud synchronization
* No cross-device synchronization
* No task search
* No task categories
* No priority system
* No recurring tasks
* No reminders/notifications
* No drag-and-drop ordering
* No task history
* No authentication

The repository currently contains only one commit and does not provide a project description, website, or topics in its GitHub About section.

---

## 🔮 Future Improvements

Possible improvements include:

* Add task priorities.
* Add categories/tags.
* Add task search.
* Add task sorting.
* Add drag-and-drop task ordering.
* Add recurring tasks.
* Add browser notifications.
* Add deadline reminders.
* Add dark/light mode.
* Add task statistics.
* Add progress indicators.
* Add user authentication.
* Add a backend API.
* Add database support.
* Add cloud synchronization.
* Add responsive mobile layouts.
* Add PWA support.
* Add offline-first functionality.
* Add automated testing.

---

## 🤝 Contributing

Contributions and improvements are welcome.

### Development Workflow

1. Fork the repository.
2. Clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/To-Do-List.git
```

3. Create a feature branch:

```bash
git checkout -b feature/your-feature
```

4. Make your changes.
5. Test the application in a modern browser.
6. Commit your changes:

```bash
git commit -m "Add: your feature"
```

7. Push the branch:

```bash
git push origin feature/your-feature
```

8. Open a Pull Request.

---

## 📄 License

No specific open-source license is currently indicated in the repository information.

If you intend to distribute this project as open source, add an appropriate `LICENSE` file and update this section accordingly.

---

## 👨‍💻 Author

**Amit Kumar Saha**

GitHub:
https://github.com/amitkumarsaha-ak

Project Repository:
https://github.com/amitkumarsaha-ak/To-Do-List

---

## ⭐ Support

If you find this project useful for learning or personal productivity, consider giving the repository a ⭐ on GitHub.

---

## 📌 Summary

**To-Do List** is a simple, lightweight task-management application demonstrating core frontend development concepts:

```text
HTML
  +
CSS
  +
JavaScript
  +
localStorage
  ↓
Task Management Application
```

It is particularly useful as a beginner-friendly project for learning **DOM manipulation, event handling, localStorage, JavaScript state management, and frontend UI design**.
