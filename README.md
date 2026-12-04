# 📝 To-Do App

A full-stack To-Do application built using **Next.js, React, MongoDB, Mongoose, and Upstash Redis**. The application provides task management through REST API endpoints, with Redis caching to improve API response performance and reduce unnecessary database queries.

🔗 **Live Demo:** [View To-Do App](https://to-do-app-abhay-31ec.vercel.app/)

🔗 **GitHub Repository:** [to-do-app](https://github.com/abhayanandmishra260/to-do-app)

---

## ✨ Features

- **Create Tasks:** Add new tasks to your to-do list.
- **View Tasks:** Fetch and display saved tasks.
- **Update Tasks:** Modify task details and completion status.
- **Delete Tasks:** Remove tasks that are no longer needed.
- **MongoDB Integration:** Persistently store tasks using MongoDB and Mongoose.
- **Redis Caching:** Cache frequently requested Todo data using Upstash Redis.
- **Cache HIT/MISS Detection:** Identify whether API responses are served from Redis or MongoDB using response headers.
- **Cache Expiration (TTL):** Automatically expire cached Todo data after 60 seconds.
- **Cache Invalidation:** Automatically invalidate cached data after successful create, update, and delete operations.
- **REST API:** Handle CRUD operations through Next.js API routes.
- **Responsive UI:** Access the application across different screen sizes.
- **Cloud Deployment:** Deployed using Vercel.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| React 19 | Building the user interface |
| JavaScript | Application logic |
| MongoDB | Primary database |
| Mongoose | MongoDB object modeling (ODM) |
| Upstash Redis | Serverless Redis caching |
| @upstash/redis | Redis HTTP client |
| Tailwind CSS 4 | Styling and responsive design |
| Node.js | JavaScript runtime |
| Vercel | Application deployment |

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
│   │   ├── db.js
│   │   ├── redis.js
│   │   └── cache.js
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
- `src/app/api/todos/route.js` – Handles fetching and creating tasks, including Redis caching.
- `src/app/api/todos/[id]/route.js` – Handles updating and deleting individual tasks with cache invalidation.
- `src/lib/db.js` – Manages the MongoDB connection.
- `src/lib/redis.js` – Initializes the Upstash Redis client.
- `src/lib/cache.js` – Provides reusable cache helper functions.
- `src/models/Todo.js` – Defines the Todo data model using Mongoose.

---

## 🔄 API Routes

The application uses Next.js App Router API handlers to perform CRUD operations.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | Fetch all tasks with Redis caching |
| POST | `/api/todos` | Create a new task and invalidate cache |
| PATCH | `/api/todos/[id]` | Update a task and invalidate cache |
| DELETE | `/api/todos/[id]` | Delete a task and invalidate cache |

---

## ⚡ Redis Caching Architecture

The application uses **Upstash Redis** as a caching layer between the API and MongoDB.

### How Caching Works

```text
             Client Request
                   |
                   v
             GET /api/todos
                   |
                   v
             Check Redis
                   |
             +-----+-----+
             |           |
             v           v
          CACHE HIT   CACHE MISS
             |           |
             v           v
        Return Cache   Query MongoDB
             |           |
             |           v
             |       Fetch Todos
             |           |
             |           v
             |       Store in Redis
             |           |
             +-----+-----+
                   |
                   v
              API Response
                   |
                   v
              Update UI
```

### 1. Cache HIT

When a GET request is received:

- The API checks Redis first.
- If cached Todo data exists, it returns the cached response.
- MongoDB is not queried.
- Response header: `X-Cache: HIT`.

### 2. Cache MISS

When the requested data is not available in Redis:

- The API connects to MongoDB.
- Fetches all Todo records.
- Stores the results in Redis.
- Sets the cache expiration to 60 seconds.
- Returns the database response.

Response header: `X-Cache: MISS`.

### 3. Cache Expiration (TTL)

The application uses a 60-second Time To Live (TTL).

```javascript
const CACHE_TTL = 60;
```

After 60 seconds, Redis automatically expires the cached entry. The next GET request fetches fresh data from MongoDB and caches it again.

### 4. Cache Invalidation

To prevent stale data, the application invalidates the shared Todo cache after successful write operations.

| Operation | Cache Action |
|---|---|
| POST | Invalidate after creating a Todo |
| PATCH | Invalidate after updating a Todo |
| DELETE | Invalidate after deleting a Todo |

This ensures that subsequent GET requests fetch the latest data from MongoDB instead of returning outdated cached results.

### Cache Helper Functions

The reusable cache helper is implemented in:

`src/lib/cache.js`

It provides:

- `getCache()` – Retrieves cached data from Redis.
- `setCache()` – Stores data in Redis with a configurable TTL (60 seconds by default).
- `deleteCache()` – Deletes the specified cache entry.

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

Install the Upstash Redis client if it is not already installed:

```bash
npm install @upstash/redis
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string

UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url

UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

Replace the placeholder values with your actual MongoDB Atlas and Upstash Redis credentials.

**MongoDB:** Get your connection string from MongoDB Atlas → Connect → Drivers.

**Upstash Redis:** Get the REST URL and REST token from your Upstash Redis database → Connect → REST API.

**Important:** Never commit `.env.local` or expose your database credentials and Redis token publicly.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database Configuration

The application uses MongoDB as its primary database and Mongoose as its ODM.

The database connection is managed in:

```text
src/lib/db.js
```

The Todo model is defined in:

```text
src/models/Todo.js
```

MongoDB stores the permanent Todo records, while Redis stores temporary cached responses to reduce repeated database queries.

---

## 🔴 Upstash Redis Configuration

The application uses Upstash Redis through the `@upstash/redis` package.

Redis initialization is handled in:

```text
src/lib/redis.js
```

Redis credentials are provided through environment variables:

| Variable | Description |
|---|---|
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | Authentication token for Redis |

The cache implementation is handled separately in:

```text
src/lib/cache.js
```

This separation makes Redis operations reusable across different API routes.

---

## 🧪 Testing Redis Caching

You can verify the caching implementation using Postman, Thunder Client, or your browser's developer tools.

### Test 1: First GET Request

```http
GET /api/todos
```

Expected response header:

```http
X-Cache: MISS
```

The application fetches data from MongoDB and stores it in Redis.

### Test 2: Second GET Request

Send the same request again within 60 seconds.

```http
GET /api/todos
```

Expected response header:

```http
X-Cache: HIT
```

The application returns the cached data without querying MongoDB.

### Test 3: Cache Invalidation

Perform the following operations:

1. Create a Todo using POST.
2. Update a Todo using PATCH.
3. Delete a Todo using DELETE.
4. Send GET `/api/todos` again.

After each successful mutation, the shared cache entry is invalidated. The next GET request should return:

```http
X-Cache: MISS
```

This verifies that updated data is fetched from MongoDB and cached again.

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

### Deployment Steps

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables in Vercel Project Settings → Environment Variables.
4. Ensure the MongoDB and Upstash credentials are correctly configured.
5. Deploy the application.

### Required Vercel Environment Variables

```env
MONGODB_URI=your_mongodb_connection_string

UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url

UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

**Live Application:** https://to-do-app-abhay-31ec.vercel.app/

---

## 🎯 Learning Outcomes

Through this project, I explored:

- Building full-stack applications using Next.js.
- Understanding the Next.js App Router.
- Creating backend REST API routes.
- Implementing CRUD operations.
- Connecting MongoDB with Mongoose.
- Managing database connections.
- Integrating frontend and backend using the Fetch API.
- Implementing Redis caching with Upstash.
- Understanding cache HIT and MISS mechanisms.
- Implementing cache expiration using TTL.
- Managing cache invalidation after database mutations.
- Improving backend API performance through caching.
- Deploying full-stack applications using Vercel.

---

## 👨‍💻 Author

**Abhayanand Mishra**

GitHub: [@abhayanandmishra260](https://github.com/abhayanandmishra260)

⭐ If you find this project useful, consider giving it a star!
