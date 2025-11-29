# TicketSupport - Report Ticketing System

Website dummy untuk sistem report ticketing dengan Next.js, TypeScript, Tailwind CSS, dan OpenAI Responses API.

## 🚀 Features

### Frontend
- **Landing Page yang Menarik** - Hero section dengan animasi dan statistik (Bahasa Indonesia)
- **Feature Section** - Showcase fitur-fitur aplikasi

#📖 **Full guide:** [MODEL_AGNOSTIC_GUIDE.md](./MODEL_AGNOSTIC_GUIDE.md)

## 📚 Complete Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Panduan cepat setup dan testing
- **[MODEL_AGNOSTIC_GUIDE.md](./MODEL_AGNOSTIC_GUIDE.md)** - Setup multiple AI providers  
- **[DEEPSEEK_SETUP.md](./DEEPSEEK_SETUP.md)** - Setup DeepSeek (cheapest option!)
- **[CHATWIDGET_FEATURES.md](./CHATWIDGET_FEATURES.md)** - Chat UI features
- **[CONVERSATION_CONTEXT_RAG.md](./CONVERSATION_CONTEXT_RAG.md)** - RAG & conversation context
- **[DATABASE_GUIDE.md](./DATABASE_GUIDE.md)** - 🆕 JSON database & ticket management

## 🎯 Features HighlightsChatWidget
- Floating chat button dengan notification badge
- Full chat interface dengan message history
- **✨ Markdown formatting support** (bold, lists, code, links, etc.)
- **🔄 Refresh button** untuk mulai sesi baru (complete context reset)
- **🧠 Conversation Context Tracking** - RAG approach untuk pengalaman yang lebih personal
- **👤 User Context Management** - Menyimpan userId, userName, registrationStatus
- **📝 Smart Follow-ups** - Agent ingat percakapan sebelumnya
- Real-time loading indicator
- Error handling dengan fallback message
- Bahasa Indonesia UI
- Responsive design
- Auto-scroll to latest message
- High contrast untuk accessibility

### Backend (AI Agent)
- **OpenAI Responses API** - Menggunakan GPT-4o-mini dengan tool calling
- **Smart Agent Flow** - Verifikasi registrasi → Simpan keluhan → Cek status → Konfirmasi
- **Tool Calling** - 3 tools: `checkRegistered`, `storeComplaint`, `checkTicketStatus`
- **Dynamic Prompt Building** - RAG approach dengan `buildImprovedPrompt(context)`
- **Context-Aware Responses** - Agent memanfaatkan conversation history
- **Smart Tool Skipping** - Skip redundant API calls jika status sudah diketahui

### Database
- **💾 In-Memory JSON Database** - keluhan.json untuk persistent storage
- **CRUD Operations** - Create, Read, Update, Delete tickets
- **Ticket Status Tracking** - open, in-progress, resolved, closed
- **Priority Management** - low, medium, high
- **User Ticket History** - Track semua tickets per user
- **Statistics Dashboard** - Real-time stats by status dan priority
- **Auto-Save** - Data otomatis tersimpan setelah setiap operasi
- **Mocked Services** - API endpoints untuk demo tanpa database

## 📦 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **AI:** Model-Agnostic (OpenAI SDK compatible)
  - ✅ OpenAI (GPT-4o, GPT-4o-mini)
  - ✅ DeepSeek (cheapest!)
  - ✅ Grok (X.AI)
  - ✅ Groq (fastest!)
  - ✅ Together AI
  - ✅ Anthropic Claude
- **Validation:** Zod
- **Runtime:** Node.js

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17 atau lebih tinggi
- API Key dari salah satu provider:
  - OpenAI (https://platform.openai.com)
  - DeepSeek (https://platform.deepseek.com) - Recommended!
  - Grok (https://x.ai)
  - Groq (https://console.groq.com)
  - Together AI (https://api.together.xyz)
  - Anthropic (https://console.anthropic.com)
- npm atau yarn

### Installation

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
# Edit .env.local dan set:
# AI_PROVIDER=deepseek (atau openai, grok, groq, dll)
# AI_API_KEY=your_api_key_here
# AI_MODEL=deepseek-chat (atau model lain sesuai provider)

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

📖 **Detailed Setup:** Lihat [MODEL_AGNOSTIC_GUIDE.md](./MODEL_AGNOSTIC_GUIDE.md) untuk panduan lengkap semua provider.

## 📁 Project Structure

```
isqa/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   └── api/
│       ├── agent/route.ts          # AI Agent endpoint (main)
│       ├── check-registered/route.ts # Check user registration
│       └── store/route.ts          # Store complaint ticket
├── components/
│   ├── Hero.tsx                    # Hero section (ID)
│   ├── Features.tsx                # Features showcase (ID)
│   └── ChatWidget.tsx              # Chat widget with AI (ID)
├── lib/
│   ├── openai.ts                   # OpenAI client config
│   └── prompts.ts                  # Improved prompt with context
├── types/
│   └── index.ts                    # TypeScript interfaces
└── .env.local                      # Environment variables
```

## 🤖 Agent Flow

### User Journey
1. **User sends complaint** via chat widget
   - Contoh: "Saya mau komplain, userId123, tidak bisa login"

2. **Agent verifies registration**
   - Calls `checkRegistered(userId)` tool
   - Checks if userId exists in system

3. **Handle based on registration status**
   - ❌ **Not Registered**: Close ticket with message
   - ✅ **Registered**: Proceed to step 4

4. **Store complaint**
   - Calls `storeComplaint(userId, complaint)` tool
   - Generates unique ticket ID
   - Saves to mock database

5. **Confirmation to user**
   - Returns formatted response with ticket details
   - Status, Ticket ID, and follow-up info

### Tool Definitions

```typescript
// Tool 1: Check if user is registered
checkRegistered(userId: string): { registered: boolean }

// Tool 2: Store complaint and create ticket
storeComplaint(userId: string, complaint: string): { ticketId: string }
```

## � API Endpoints

### 1. POST `/api/agent`
Main AI agent endpoint dengan tool calling

**Request:**
```json
{
  "message": "Saya mau komplain, userId123, tidak bisa login",
  "context": {
    "userId": "userId123",
    "conversationHistory": []
  }
}
```

**Response:**
```json
{
  "success": true,
  "response": "✅ Keluhan Anda telah berhasil dicatat!\n\n📋 Detail Ticket:\n• Ticket ID: TKT-1234567890\n...",
  "iterations": 2,
  "userId": "userId123",
  "userName": "John Doe",
  "registrationStatus": "registered"
}
```

### 2. POST `/api/check-registered`
Verify user registration status

**Request:**
```json
{
  "userId": "user123"
}
```

**Response:**
```json
{
  "registered": true,
  "userId": "user123",
  "message": "User terdaftar di sistem"
}
```

### 3. POST `/api/store`
Store complaint and create ticket

**Request:**
```json
{
  "userId": "user123",
  "complaint": "tidak bisa login"
}
```

**Response:**
```json
{
  "success": true,
  "ticketId": "TKT-1732876543210-ABC123XYZ",
  "userId": "user123",
  "complaint": "tidak bisa login",
  "status": "open"
}
```

### 4. GET `/api/store`
Get all stored tickets (debugging)

**Response:**
```json
{
  "total": 5,
  "tickets": [...]
}
```

## 🧪 Testing the Agent

### Test Case 1: Registered User
```
User: "Saya mau komplain, userId123, tidak bisa login"

Expected Flow:
1. Agent calls checkRegistered("userId123")
2. Returns { registered: true }
3. Agent calls storeComplaint("userId123", "tidak bisa login")
4. Returns { ticketId: "TKT-..." }
5. Agent responds with formatted confirmation
```

### Test Case 2: Unregistered User
```
User: "Komplain dong, userXYZ, aplikasi error"

Expected Flow:
1. Agent calls checkRegistered("userXYZ")
2. Returns { registered: false }
3. Agent responds: "Maaf, akun Anda belum terdaftar..."
4. Ticket closed, no storeComplaint called
```

### Registered Users (Mock Data)
- `user123`
- `user456`
- `pelanggan001`
- `customer789`
- `userId123`

## 🔧 Configuration

### Environment Variables

```env
# .env.local

# AI Configuration (Model Agnostic)
AI_PROVIDER=deepseek              # openai, deepseek, grok, groq, together, anthropic
AI_API_KEY=your_api_key_here      # Your API key
AI_MODEL=deepseek-chat            # Model name

# Optional: Custom endpoint
# AI_BASE_URL=https://custom-api.com/v1

# App URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Quick Provider Switch

Ingin ganti provider? Tinggal edit 3 baris di `.env.local`:

```bash
# From DeepSeek
AI_PROVIDER=deepseek
AI_API_KEY=sk-xxx
AI_MODEL=deepseek-chat

# To Groq (just change these!)
AI_PROVIDER=groq
AI_API_KEY=gsk_xxx
AI_MODEL=llama-3.1-70b-versatile
```

Restart server, done! 🚀

### Supported Models by Provider

**OpenAI:**
- `gpt-4o` - Most capable
- `gpt-4o-mini` - Fast & affordable ⭐
- `gpt-3.5-turbo` - Cheapest

**DeepSeek:**
- `deepseek-chat` - General purpose ⭐⭐⭐
- `deepseek-coder` - For coding
- `deepseek-reasoner` - Advanced reasoning

**Groq:**
- `llama-3.1-70b-versatile` - Best balance ⭐
- `llama-3.1-8b-instant` - Ultra fast
- `mixtral-8x7b-32768` - Large context

**Grok:**
- `grok-beta` - Latest model

**Together AI:**
- `meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo` ⭐
- `mistralai/Mixtral-8x7B-Instruct-v0.1`
- 50+ open source models

**Anthropic:**
- `claude-3-5-sonnet-20241022` - Best reasoning
- `claude-3-5-haiku-20241022` - Fast & cheap

📖 **Full guide:** [MODEL_AGNOSTIC_GUIDE.md](./MODEL_AGNOSTIC_GUIDE.md)

## � Features Highlights

### Chat Widget
- **🧠 Conversation Context Tracking** - RAG approach untuk follow-up yang smart
- **🔄 Complete Reset** - Fresh conversation dengan satu klik
- **✨ Markdown formatting** - Bold, lists, code blocks, links
- Real-time loading indicator
- Error handling dengan fallback message
- Bahasa Indonesia UI
- Responsive design
- High contrast accessibility

### Agent Capabilities
- **Context-aware responses** - Agent ingat percakapan sebelumnya
- **Dynamic prompt building** - RAG dengan `buildImprovedPrompt(context)`
- **Smart tool execution** - Skip redundant API calls
- Multi-step reasoning
- Tool calling orchestration
- Error recovery
- Structured responses

## 🚀 Next Steps

### Recommended Enhancements

1. **Database Integration**
   - Replace mock data dengan real database (PostgreSQL, MongoDB)
   - Implement proper user authentication

2. **WebSocket for Real-time**
   - Pusher, Socket.io, atau Ably
   - Real-time updates untuk agent responses

3. **Dashboard Admin**
   - View all tickets
   - Analytics dan reports
   - Agent management

4. **Advanced Features**
   - File upload untuk attachments
   - Ticket priority dan categorization
   - SLA tracking
   - Email notifications

5. **Production Ready**
   - Rate limiting
   - Caching strategy
   - Error monitoring (Sentry)
   - Analytics (Vercel Analytics)

## 🤝 Contributing

Project ini adalah demonstrasi. Feel free untuk customize sesuai kebutuhan!

## 📄 License

MIT License

---

**Built with ❤️ using Next.js, OpenAI, and Tailwind CSS**
