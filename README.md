# PostingApp Workshop

This is a 5-level Next.js workshop project for learning how to build a social media posting platform.

## Workshop Levels

Each level is in a separate Git branch:

- **level-1**: Basic folder structure with placeholder pages
- **level-2**: Add Tailwind CSS, basic styling, and layout
- **level-3**: Add components and client-side interactivity
- **level-4**: Complete frontend with all forms and features
- **level-5**: Full backend integration with NextAuth, MongoDB, and Cloudinary

## How to Use

1. Clone this repository
2. Checkout the branch for the level you want:
   ```bash
   git checkout level-1
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Level Progression

Start with `level-1` and work your way up. Each level builds upon the previous one.

## Current Level: Level 5

### What's in Level 5?
- 🎉 **FULL-STACK APPLICATION COMPLETE!**
- ✅ **NextAuth Authentication**:
  - Real user registration and login
  - JWT-based sessions  
  - Protected routes
  - Secure password hashing with bcrypt
- ✅ **MongoDB Database**:
  - User model with validation
  - Post model with relationships
  - Optimized queries with population
- ✅ **Cloudinary Integration**:  
  - Image uploads to cloud storage
  - Image deletion on post delete
  - Secure API credentials
- ✅ **Complete API Routes**:
  - `POST /api/register` - User registration
  - `POST /api/auth/[...nextauth]` - NextAuth handlers
  - `GET /api/posts` - Fetch all posts
  - `POST /api/posts` - Create post with image
  - `DELETE /api/posts/[id]` - Delete post
  - `PATCH /api/posts/[id]/like` - Like/unlike post
- ✅ **Full Features**:
  - User authentication flow
  - Create posts with image uploads
  - Like/unlike posts  
  - Delete your own posts
  - View user profiles
  - Real-time updates
  - Error handling & validation

### Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Setup environment variables**:
   Copy `.env.local.example` to `.env.local` and fill in:
   - MongoDB connection string (get from MongoDB Atlas)
   - NextAuth secret (generate with: `openssl rand -base64 32`)
   - Cloudinary credentials (get from Cloudinary dashboard)

3. **Run development server**:
   ```bash
   npm run dev
   ```

### 🎓 Workshop Complete!
You've built a complete full-stack social media application with Next.js, MongoDB, NextAuth, and Cloudinary!

