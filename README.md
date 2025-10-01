# 📘 HomeWork Manager

### 🎯 Main Idea  
**HomeWork Manager** is a system for managing homework in the format of structured notes.  
It replaces chaotic Telegram messages or notebook scribbles, giving students **a single tool for planning and storing study information**.  

---

## 🔑 MVP

### 1. 📂 Subjects  
- Create **categories (subjects)**: Math, History, Programming, etc.  
- Each subject includes:  
  - Name  
  - Color / icon
  - A list of related notes / tasks  

---

### 2. 📝 Notes / Tasks  
- The main building block of the system.  
- Fields:  
  - ✍ Task or note text  
  - ⏰ Deadline (date/time)  
  - 🏷️ Tags (e.g., exam, presentation, reading)  
  - 📎 Attachments (PDF, images, screenshots)  
- Mark tasks as completed ✅  

---

### 3. 📅 Calendar & Deadlines  
- Calendar view (similar to Google Calendar or Trello timeline).  
- Tasks with deadlines are displayed on the calendar.  
- Sorting options:  
  - By upcoming deadlines  
  - By subject  
  - By status (done / not done)  

---

### 4. 📚 Resources  
- A separate tab for **useful materials**: links, PDFs, YouTube videos.  
- Works like structured “study bookmarks”.  

---

### 5. 🔍 Search & Filtering  
- Full-text search across notes.  
- Filters:  
  - By subject  
  - By tag  
  - By status  
  - By date  

---

### 6. 🔔 Reminders (Max MVP feature)  
- Push notifications in browser or on phone.  
- Example: *"Tomorrow: Programming exam at 8:00 AM"*.  

---

## 🛠️ Max MVP Features  
1. Create subjects  
2. Add notes with text and deadline  
3. Sort notes by date and subject  
4. Mark tasks as "done"  
5. Save data in Firebase(in progress)  
6. File / media attachments  
7. Tags for notes  
8. Calendar view  
9. Shared access (group projects)  
10. Push notifications  
11. Dark mode 

---

## Setup Instructions

To run this project locally, follow these steps:

1.  **Navigate to the frontend directory:**
    ```bash
    cd front-end/my-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

    The application will typically be available at `http://localhost:5000` (or another port if 5000 is in use).
