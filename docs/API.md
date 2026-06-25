# LinkedIn Clone API Documentation

## Authentication Endpoints

### Register User
```
POST /api/auth/register
Body: {
  email: string
  password: string
  firstName: string
  lastName: string
}
Response: {
  user: User
  token: string
}
```

### Login
```
POST /api/auth/login
Body: {
  email: string
  password: string
}
Response: {
  user: User
  token: string
}
```

### Logout
```
POST /api/auth/logout
Headers: { Authorization: 'Bearer TOKEN' }
```

## User Endpoints

### Get User Profile
```
GET /api/users/:id
Response: User
```

### Update Profile
```
PUT /api/users/:id
Headers: { Authorization: 'Bearer TOKEN' }
Body: {
  firstName?: string
  lastName?: string
  bio?: string
  headline?: string
  location?: string
  industry?: string
  website?: string
}
```

### Search Users
```
GET /api/users/search?q=query&limit=10
Response: User[]
```

### Upload Profile Picture
```
POST /api/users/:id/profile-picture
Headers: { Authorization: 'Bearer TOKEN', Content-Type: 'multipart/form-data' }
Body: FormData with 'file'
```

## Posts Endpoints

### Create Post
```
POST /api/posts
Headers: { Authorization: 'Bearer TOKEN' }
Body: {
  content: string
  images?: string[]
}
Response: Post
```

### Get Feed
```
GET /api/posts/feed?page=1&limit=10
Headers: { Authorization: 'Bearer TOKEN' }
Response: Post[]
```

### Get Post by ID
```
GET /api/posts/:id
Response: Post
```

### Update Post
```
PUT /api/posts/:id
Headers: { Authorization: 'Bearer TOKEN' }
Body: { content: string }
```

### Delete Post
```
DELETE /api/posts/:id
Headers: { Authorization: 'Bearer TOKEN' }
```

### Like Post
```
POST /api/posts/:id/like
Headers: { Authorization: 'Bearer TOKEN' }
Response: { likesCount: number }
```

### Unlike Post
```
DELETE /api/posts/:id/like
Headers: { Authorization: 'Bearer TOKEN' }
```

### Comment on Post
```
POST /api/posts/:id/comments
Headers: { Authorization: 'Bearer TOKEN' }
Body: { content: string }
Response: Comment
```

### Get Comments
```
GET /api/posts/:id/comments?page=1&limit=10
Response: Comment[]
```

### Delete Comment
```
DELETE /api/comments/:id
Headers: { Authorization: 'Bearer TOKEN' }
```

### Share Post
```
POST /api/posts/:id/share
Headers: { Authorization: 'Bearer TOKEN' }
Response: { sharesCount: number }
```

## Connection Endpoints

### Send Connection Request
```
POST /api/connections/request
Headers: { Authorization: 'Bearer TOKEN' }
Body: { receiverId: string }
Response: Connection
```

### Get Connection Requests
```
GET /api/connections/requests
Headers: { Authorization: 'Bearer TOKEN' }
Response: Connection[]
```

### Accept Connection
```
PUT /api/connections/:id/accept
Headers: { Authorization: 'Bearer TOKEN' }
Response: Connection
```

### Reject Connection
```
PUT /api/connections/:id/reject
Headers: { Authorization: 'Bearer TOKEN' }
Response: Connection
```

### Get Connections
```
GET /api/connections?page=1&limit=10
Headers: { Authorization: 'Bearer TOKEN' }
Response: Connection[]
```

### Remove Connection
```
DELETE /api/connections/:id
Headers: { Authorization: 'Bearer TOKEN' }
```

## Follower Endpoints

### Follow User
```
POST /api/followers/:userId
Headers: { Authorization: 'Bearer TOKEN' }
Response: { success: boolean }
```

### Unfollow User
```
DELETE /api/followers/:userId
Headers: { Authorization: 'Bearer TOKEN' }
Response: { success: boolean }
```

### Get Followers
```
GET /api/users/:userId/followers?page=1&limit=10
Response: User[]
```

### Get Following
```
GET /api/users/:userId/following?page=1&limit=10
Response: User[]
```

## Job Endpoints

### Create Job Posting
```
POST /api/jobs
Headers: { Authorization: 'Bearer TOKEN' }
Body: {
  title: string
  description: string
  location: string
  jobType: 'full-time' | 'part-time' | 'contract' | 'internship'
  salaryMin?: number
  salaryMax?: number
}
Response: Job
```

### Get Jobs
```
GET /api/jobs?page=1&limit=10&location=&jobType=
Response: Job[]
```

### Get Job by ID
```
GET /api/jobs/:id
Response: Job
```

### Update Job
```
PUT /api/jobs/:id
Headers: { Authorization: 'Bearer TOKEN' }
Body: { title?: string, description?: string, ... }
```

### Delete Job
```
DELETE /api/jobs/:id
Headers: { Authorization: 'Bearer TOKEN' }
```

### Apply to Job
```
POST /api/jobs/:id/apply
Headers: { Authorization: 'Bearer TOKEN' }
Response: JobApplication
```

### Get Job Applications
```
GET /api/jobs/:id/applications
Headers: { Authorization: 'Bearer TOKEN' }
Response: JobApplication[]
```

### Get My Applications
```
GET /api/applications
Headers: { Authorization: 'Bearer TOKEN' }
Response: JobApplication[]
```

## Messaging Endpoints

### Send Message
```
POST /api/messages
Headers: { Authorization: 'Bearer TOKEN' }
Body: {
  receiverId: string
  content: string
}
Response: Message
```

### Get Conversation
```
GET /api/messages/:userId?page=1&limit=20
Headers: { Authorization: 'Bearer TOKEN' }
Response: Message[]
```

### Get All Conversations
```
GET /api/conversations
Headers: { Authorization: 'Bearer TOKEN' }
Response: Conversation[]
```

### Mark Message as Read
```
PUT /api/messages/:id/read
Headers: { Authorization: 'Bearer TOKEN' }
Response: Message
```

## Socket.io Events

### Client -> Server
- `user:online` - Emit when user comes online
  ```
  socket.emit('user:online', userId: string)
  ```

- `message:send` - Send real-time message
  ```
  socket.emit('message:send', {
    receiverId: string
    content: string
  })
  ```

- `message:read` - Mark message as read
  ```
  socket.emit('message:read', messageId: string)
  ```

- `user:typing` - Notify typing
  ```
  socket.emit('user:typing', { receiverId: string })
  ```

### Server -> Client
- `user:online` - User came online
  ```
  socket.on('user:online', (userId: string) => {})
  ```

- `user:offline` - User went offline
  ```
  socket.on('user:offline', (userId: string) => {})
  ```

- `message:received` - New message received
  ```
  socket.on('message:received', (message: Message) => {})
  ```

- `message:read` - Message marked as read
  ```
  socket.on('message:read', (messageId: string) => {})
  ```

- `notification:new` - New notification
  ```
  socket.on('notification:new', (notification: Notification) => {})
  ```

- `user:typing` - User is typing
  ```
  socket.on('user:typing', (userId: string) => {})
  ```

## Error Responses

All endpoints return errors in the following format:
```
{
  error: string
  message?: string
  statusCode: number
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error
