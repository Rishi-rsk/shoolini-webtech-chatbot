# 🎓 Shoolini University WebTech Chatbot (RAG-Based)

A Web Technology project that implements a chatbot capable of answering queries about **Shoolini University** using **RAG (Retrieval-Augmented Generation)**.  
This project uses **HTML, CSS, JavaScript, Node.js (Express), and a TF-IDF retriever**—with a local JSON knowledge base (no external APIs needed).

---

## 🚀 Features
- ChatGPT-style modern chat UI  
- RAG-based retrieval using TF-IDF (Natural library)  
- Local JSON “knowledge base” built from Shoolini University website  
- Fully dynamic backend APIs  
- Clean & responsive frontend built with HTML/CSS  
- Works offline (no OpenAI / Azure required)

---

## 🏗️ Tech Stack
### **Frontend**
- HTML5  
- CSS3  
- JavaScript  

### **Backend**
- Node.js  
- Express.js  
- Natural (TF-IDF)

### **Others**
- JSON dataset  
- RAG pipeline  

---

## 📁 Project Structure
shoolini-webtech-chatbot/
│
├── server.js
├── package.json
├── data/
│ └── shoolini_pages.json
└── public/
├── index.html
├── style.css
└── script.js


---

## 🔍 How RAG Works in This Project
1. User asks a question  
2. Backend retrieves relevant documents using TF-IDF  
3. Best-matching text chunks are summarized  
4. Final clean answer is sent back to frontend  

---

## ▶️ How to Run
### 1. Install dependencies
npm install

### 2. Start server
node server.js

### 3. Open website  
Visit:
http://localhost:5000

---

## 📌 Example Questions
- “What is BBA at Shoolini?”  
- “Tell me about placements”  
- “Hostel facilities?”  
- “Admissions process”  

---

## 🚀 Future Enhancements
- HuggingFace LLM integration  
- Semantic search  
- Voice chatbot  
- Admin panel  
- Deploy backend API on Render or Railway  

---

## 🧑‍💻 Author
**Rishi Kulshresth**  
B.Tech CSE (AI) – Shoolini University  

---

## 📄 License
Open Source – Free to use for educational purposes.
