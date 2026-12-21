# Student Management System

A console-based Student Management System developed using Python and Object-Oriented Programming (OOP). The application allows users to manage student records and persist data using JSON file storage.

## Features

- **Add Student:** Register students with unique IDs, names and marks.
- **Display Students:** View all registered students.
- **Search Student:** Find a student using their ID.
- **Update Marks:** Modify an existing student's marks.
- **Delete Student:** Remove a student record.
- **Class Average:** Calculate the average marks of all students.
- **Find Topper:** Identify the student with the highest marks.
- **JSON Persistence:** Automatically load and save student records across application sessions.
- **Input Validation:** Validate student names and marks and prevent duplicate IDs.
- **Exception Handling:** Handle invalid inputs, missing data files and corrupted JSON files.

## Technologies Used

- Python 3
- Object-Oriented Programming
- JSON
- Python File Handling
- Exception Handling

## Project Structure

```text
Student-Management-System/
│
├── main.py
├── student.py
├── student_manager.py
├── students.json       # Created automatically when data is saved
└── README.md
```

## How to Run

1. Make sure Python 3 is installed.
2. Clone the repository or navigate to the project directory.
3. Run the application:

```bash
python main.py
```

4. Follow the console menu to manage student records.

## Data Persistence

Student records are stored in `students.json`.

- Existing records are loaded when the application starts.
- Student objects are converted into dictionaries before JSON serialization.
- Records are reconstructed as Student objects during deserialization.
- Changes are saved to the JSON file.
- Missing files are handled by starting with an empty student collection.
- Invalid JSON is detected to prevent accidentally overwriting existing data.

## OOP Concepts Practiced

- Classes and Objects
- Constructors
- Encapsulation
- Properties and Setters
- Instance Methods
- Class Methods
- Object Serialization and Deserialization

## Learning Outcomes

Through this project, I practised:

- Designing a multi-file Python application.
- Applying OOP principles in a practical project.
- Managing collections of custom Python objects.
- Working with JSON and file handling.
- Implementing exception handling and input validation.
- Testing application functionality and data persistence.

---

**Project:** Student Management System  
**Language:** Python  
**Type:** Console-based Application
