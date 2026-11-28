# Learning API

A simple **RESTful Posts app** built with Node.js, Express and EJS. I built it to learn how APIs and REST routes actually work (CRUD).

## Features
- View all posts
- Create a new post
- View a single post
- Edit a post
- Delete a post

## Tech Stack
- Node.js
- Express.js
- EJS (templating)
- CSS

## Folder Structure
```
Learning_API/
├── public/
│   └── style.css
├── views/
│   ├── index.ejs     # all posts
│   ├── new.ejs       # new post form
│   ├── show.ejs      # single post
│   └── edit.ejs      # edit form
├── index.js          # server + routes
├── package.json
└── package-lock.json
```

## API Routes (RESTful)
| Method | Route             | Purpose              |
|--------|-------------------|----------------------|
| GET    | /posts            | List all posts       |
| GET    | /posts/new        | New post form        |
| POST   | /posts            | Create a post        |
| GET    | /posts/:id        | View one post        |
| GET    | /posts/:id/edit   | Edit form            |
| PATCH  | /posts/:id        | Update a post        |
| DELETE | /posts/:id        | Delete a post        |

## How to Run
```bash
git clone https://github.com/divyanshugupta72688/Learning_API.git
cd Learning_API
npm install
node index.js
```
Open in browser: `http://localhost:8080/posts`

## Moral of the Story / What I Learned
- An API is a way for a client and a server to talk to each other (request → response).
- In REST, every action maps to an **HTTP method + URL** (GET, POST, PATCH, DELETE).
- Dynamic routes (`/posts/:id`) give access to a specific item through `req.params`.
- HTML forms only send GET/POST, so PATCH/DELETE need method-override.
- `res.render()` sends data to EJS templates, and `res.redirect()` sends the user back after an action.
- Data is currently stored in memory (an array), so it resets when the server restarts. Next step: MongoDB.

## Next Steps
- [ ] Connect to MongoDB
- [ ] Add validation and error handling
- [ ] Add authentication

## Author
**Divyanshu Gupta**
GitHub: [@divyanshugupta72688](https://github.com/divyanshugupta72688)