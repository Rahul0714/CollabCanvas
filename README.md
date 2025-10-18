# CollabCanvas — Collaborative Drawing Platform

A real-time collaborative drawing platform inspired by Excalidraw, built with modern web technologies. Users can create rooms and draw together in real-time with multiple drawing tools.

Note: This repository uses the OPCODE template at the root. All application code for CollabCanvas lives inside the `app/` folder. Run all workspace commands from within `app/` unless otherwise noted.

```

## 🚀 Features

- **Real-time Collaboration**: Multiple users can draw simultaneously in the same room
- **Multiple Drawing Tools**: Pencil, rectangle, and circle drawing tools
- **Room-based Sessions**: Create and join drawing rooms
- **User Authentication**: Secure sign-up and sign-in system
- **Real-time Chat**: Chat with other users while drawing (coming soon)

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, WebSocket (ws)
- **Database**: PostgreSQL with Prisma ORM
- **Monorepo**: Turborepo for workspace management
- **Real-time**: WebSocket connections for live collaboration

## 📁 Repository Layout

Top-level (template): linting/commit tooling and docs.

Active monorepo lives under `app/`:

- `apps/excalidraw-frontend` — Next.js UI for the canvas and auth
- `apps/http-backend` — Express REST API for auth and rooms (listens on port 4000)
- `apps/ws-backend` — WebSocket server for realtime collaboration (port 8080)
- `packages/db` — Prisma schema and client
- `packages/common` — Shared types and validation schemas
- `packages/backend-common` — Shared backend config (e.g., JWT secret)
- `packages/ui` — Shared React components
- `packages/eslint-config`, `packages/typescript-config` — Shared configs

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn
- PostgreSQL database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/OPCODE-Open-Spring-Fest/CollabCanvas.git
   cd CollabCanvas/app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create `.env` for the database package:
   ```bash
   # packages/db/.env
   DATABASE_URL="postgresql://username:password@localhost:5432/collabcanvas"
   ```

   JWT secret is currently defined in code at `packages/backend-common/src/index.ts` and defaults to "123123". You can change it there for development. (Production-ready env-based configuration is planned.)

4. **Set up the database**
   ```bash
   cd packages/db
   npx prisma migrate dev
   npx prisma generate
   cd ../..
   ```

5. **Start the development servers**
   ```bash
   # Start all services (from app/)
   pnpm dev

   # Or start specific services
   pnpm dev --filter=excalidraw-frontend
   pnpm dev --filter=http-backend
   pnpm dev --filter=ws-backend
   ```

   Default ports:
   - Frontend: http://localhost:3000
   - HTTP Backend (Express): http://localhost:4000
   - WebSocket Backend (ws): ws://localhost:8080

### Build

To build all apps and packages:

```bash
cd app
pnpm build
```

To build specific packages:

```bash
cd app
pnpm build --filter=excalidraw-frontend
pnpm build --filter=http-backend
```

## 🎯 How It Works

1. **Authentication**: Users sign up/sign in through the HTTP backend
2. **Room Creation**: Users can create or join drawing rooms using a unique slug
3. **Real-time Drawing**: WebSocket connections enable real-time synchronization of drawing events
4. **Drawing Tools**: Multiple tools available - pencil for freehand, rectangle, and circle shapes
5. **Persistence**: Drawings will be stored in PostgreSQL database (⚠️ **Currently not implemented**)

## 🔧 Current Status & Known Issues

**✅ Working Features:**
- User authentication (sign-up/sign-in)
- Room creation and joining
- Real-time chat system
- Drawing tools UI (pencil, rectangle, circle)
- WebSocket connection setup

**⚠️ Issues to Fix:**
- **Drawing data is not being saved to database** - No database schema for drawings
- **Drawing events are not broadcasted to other users** - WebSocket server doesn't handle drawing events
- **No persistence of drawings** - Missing API endpoints for saving/loading drawings

## 🛠️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Frontend       │    │  HTTP Backend   │    │  WebSocket      │
│  (Next.js)      │    │  (Express)      │    │  Backend        │
│                 │    │                 │    │                 │
│  - Drawing UI   │◄──►│  - Auth APIs    │    │  - Chat events  │
│  - Canvas       │    │  - Room APIs    │◄──►│  - Join/Leave   │
│  - Tools        │    │  - User mgmt    │    │  - [Drawing]*   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   PostgreSQL    │
                    │   Database      │
                    │                 │
                    │  - Users        │
                    │  - Rooms        │
                    │  - Chats        │
                    │  - [Drawings]*  │
                    └─────────────────┘
```
*Features marked with [*] are planned but not yet implemented.

## 📚 API Endpoints

### HTTP Backend (Port 4000)
- `POST /sign-up` - User registration
- `POST /sign-in` - User authentication  
- `POST /create-room` - Create new drawing room
- `GET /room/:slug` - Get room details
- `GET /chats/:roomId` - Get chat history

### WebSocket Backend (Port 8080)
- `join_room` - Join a drawing room
- `leave_room` - Leave a drawing room
- `chat` - Send chat messages
- *(Missing: drawing event handlers)*

## 🤝 Contributing

We welcome contributions! Please read `CONTRIBUTING.md` for setup, coding standards, and the PR process.

Main areas open for contribution:
1. **Database Schema** – Models for storing drawings and room states
2. **WebSocket Events** – Broadcast and persistence for drawing events
3. **API Endpoints** – Save/load drawings and room metadata
4. **Frontend Integration** – Hook drawing tools to realtime events

