# 🗄️ MongoDB Atlas Setup Guide — Step by Step (FREE)

> This guide will walk you through setting up a **free** MongoDB cloud database in under 5 minutes.

---

## Step 1: Create a MongoDB Atlas Account

1. Go to **[https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)**
2. Click **"Try Free"**
3. Sign up with your **Google account** or **email**
4. It's **100% FREE** — no credit card required

---

## Step 2: Create a Free Cluster

After signing in, MongoDB will guide you through cluster creation:

1. **Choose "FREE" tier** (M0 Sandbox — this is the free option!)
2. **Choose a cloud provider**: Pick any (AWS is default and fine)
3. **Choose a region**: Pick the one closest to you (e.g., Mumbai for India)
4. **Cluster name**: Leave as "Cluster0" or name it whatever you like
5. Click **"Create Deployment"**

> ⏰ The cluster takes about 1-3 minutes to provision. MongoDB will show a loading animation.

---

## Step 3: Create a Database User

MongoDB will immediately ask you to create a user:

1. **Username**: Choose any (e.g., `myuser`)
2. **Password**: Choose a password (e.g., `mypassword123`)
3. Click **"Create Database User"**

> ⚠️ **IMPORTANT**: Remember this username and password! You need them for the connection string.
> 
> ⚠️ **DO NOT** use special characters like `@`, `#`, `%` in your password — they can cause connection issues.

---

## Step 4: Whitelist Your IP Address

MongoDB will ask where you want to connect from:

1. Click **"Add My Current IP Address"** (easiest option)
2. OR click **"Allow Access from Anywhere"** (adds `0.0.0.0/0`) — good for development
3. Click **"Finish and Close"**

---

## Step 5: Get Your Connection String

1. In the Atlas dashboard, click **"Connect"** on your cluster
2. Choose **"Drivers"**
3. Select **Node.js** driver (it should be default)
4. You'll see a connection string like this:

```
mongodb+srv://myuser:<password>@cluster0.abc123.mongodb.net/?retryWrites=true&w=majority
```

5. **Replace `<password>`** with your actual password from Step 3
6. **Add your database name** before the `?`: 

```
mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/contactsDB?retryWrites=true&w=majority
```

---

## Step 6: Paste It In Your .env File

1. Open `server/.env` in your code editor
2. Replace the placeholder with your real connection string:

```env
MONGO_URI=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/contactsDB?retryWrites=true&w=majority
PORT=5000
```

3. **Save the file**

---

## Step 7: Start the App! 🚀

Open **two terminals** and run:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Then open **http://localhost:5173** in your browser!

---

## ✅ If It Works, You'll See:

- `✅ MongoDB Connected: cluster0-shard-00-xx.xxxxx.mongodb.net` in the backend terminal
- The frontend will show **"Connected to MongoDB Atlas"** with a green dot
- You can start adding contacts!

---

## ❌ Common Issues & Fixes

| Problem | Fix |
|---------|-----|
| `MongoServerError: bad auth` | Wrong username or password in MONGO_URI |
| `MongoNetworkError: connect ETIMEDOUT` | Your IP is not whitelisted. Go to Atlas → Network Access → Add Current IP |
| `Cannot connect to server` | Make sure the backend is running (`npm run dev` in server folder) |
| Frontend shows "error" | Backend isn't running, or MONGO_URI is wrong |
| `ECONNREFUSED 127.0.0.1:5000` | Backend crashed. Check the terminal for errors |

---

## 📁 Where Is My Data Stored?

- Go to **MongoDB Atlas Dashboard** → Click **"Browse Collections"**
- You'll see your `contactsDB` database with a `contacts` collection
- All your contacts are visible there as JSON documents!

---

## 🎉 That's It!

You now have a **free, cloud-hosted MongoDB database** connected to your full-stack app.
The free tier gives you **512 MB storage** — more than enough for learning and small projects!
