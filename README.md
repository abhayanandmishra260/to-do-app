# 📝 To-Do App

A full-stack To-Do application built with **Next.js, React, MongoDB, and Mongoose**. It allows users to manage their daily tasks through a simple interface, with data stored persistently in MongoDB.

🔗 **Live Demo:** [View To-Do App](https://to-do-app-abhay-31ec.vercel.app/)

🔗 **GitHub Repository:** [to-do-app](https://github.com/abhayanandmishra260/to-do-app)

---

## ✨ Features

- **Create Tasks:** Add new tasks to your to-do list.
- **View Tasks:** Fetch and display saved tasks.
- **Update Tasks:** Modify task details and completion status.
- **Delete Tasks:** Remove tasks that are no longer needed.
- **Database Integration:** Store tasks persistently using MongoDB.
- **REST API:** Handle CRUD operations through Next.js API routes.
- **Responsive UI:** Access the application across different screen sizes.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| React 19 | Building the user interface |
| JavaScript | Application logic |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling (ODM) |
| Tailwind CSS 4 | Styling and responsive design |
| Node.js | JavaScript runtime |

---

## 📂 Project Structure

```text
to-do-app/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── todos/
│   │   │       ├── route.js
│   │   │       └── [id]/
│   │   │           └── route.js
│   │   │
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   │
│   ├── lib/
│   │   └── db.js
│   │
│   └── models/
│       └── Todo.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.mjs
└── README.md
```

### Folder Explanation

- `src/app/page.js` – Main application interface.
- `src/app/layout.js` – Root layout of the application.
- `src/app/globals.css` – Global styling.
- `src/app/api/todos/route.js` – Handles task creation and retrieval.
- `src/app/api/todos/[id]/route.js` – Handles operations on individual tasks.
- `src/lib/db.js` – Manages the MongoDB connection.
- `src/models/Todo.js` – Defines the Todo data model using Mongoose.

---

## 🔄 API Routes

The application uses Next.js App Router API handlers to perform CRUD operations.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | Fetch all tasks |
| POST | `/api/todos` | Create a new task |
| PATCH | `/api/todos/[id]` | Update a specific task |
| DELETE | `/api/todos/[id]` | Delete a specific task |

### API Workflow

```text
        React Frontend
              |
              v
       Fetch API Request
              |
              v
      Next.js API Routes
              |
              v
       Mongoose Model
              |
              v
          MongoDB
              |
              v
       API Response
              |
              v
       Update UI
```

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/abhayanandmishra260/to-do-app.git
```

### 2. Navigate to the Project

```bash
cd to-do-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB connection URI.

For MongoDB Atlas, you can get the connection string from your Atlas cluster's **Connect → Drivers** section.

**Important:** Never commit your `.env.local` file or expose your database credentials publicly.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database Configuration

This project uses MongoDB as its database and Mongoose as its ODM.

The database connection is managed separately in:

```text
src/lib/db.js
```

The Todo model is defined in:

```text
src/models/Todo.js
```

Mongoose provides schema-based data modeling and simplifies database operations.

---

## 🚀 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |

---

## ☁️ Deployment

The application is deployed using **Vercel**.

To deploy your own instance:

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Configure the `MONGODB_URI` environment variable in Vercel project settings.
4. Deploy the application.

**Live Application:** https://to-do-app-abhay-31ec.vercel.app/

---

🎯 Learning Outcomes

Through this project, I explored:

Building full-stack applications using Next.js.

Understanding the Next.js App Router.

Creating backend API routes.

Implementing CRUD operations.

Connecting MongoDB with Mongoose.

Managing database connections.

Integrating frontend and backend using the Fetch API.

Deploying a full-stack application using Vercel.

👨‍💻 Author

Abhayanand Mishra

GitHub: @abhayanandmishra260

⭐ If you find this project useful, consider giving it a star!
