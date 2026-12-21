from student import Student
from student_manager import StudentManager

manager = StudentManager()


while (True):
    print("\n========== STUDENT MANAGEMENT SYSTEM ==========")
    print("1. Add Student")
    print("2. Display All Students")
    print("3. Search Student")
    print("4. Update Student Marks")
    print("5. Delete Student")
    print("6. Calculate Class Average")
    print("7. Find Topper")
    print("8. Exit")

    try:
        choice = int(input("Enter your choice: "))
    except ValueError:
        print("Please enter a valid number.")
        continue

    if choice == 1:
        print("Add Student selected")
        try:
            student_id = int(input("Enter student ID: "))
            name = input("Enter student name: ")
            marks = float(input("Enter student marks: "))

            student_obj = Student(student_id, name, marks)
            manager.add_student(student_obj)

            print("Student added successfully!")
        except ValueError as error:
            print(f"Invalid input: {error}")
            continue

    elif choice == 2:
        print("\n--- All Students ---")
        manager.display_students()
    elif choice == 3:
        print("Search Student selected")
        try:
            student_id = int(input("Enter the StudentId: "))
            manager.search_student(student_id)
        except ValueError:
            print("Enter the StudentId in digits")
            continue
    elif choice == 4:
        print("Update Student Marks selected")
        try:
            student_id = int(input("Enter the StudentId: "))
            new_marks = float(input("Enter the New Marks: "))
            manager.update_student(student_id, new_marks)
        except ValueError as error:
            print(f"Invalid input: {error}")
    elif choice == 5:
        print("Delete Student selected")
        try:
            student_id = int(input("Enter the StudentId: "))
            manager.delete_student(student_id)
        except ValueError:
            print("Please enter the Student ID in digits.")
            continue
    elif choice == 6:
        print("Calculate Class Average selected")
        average = manager.calculate_average()

        if average is not None:
            print(f"Average: {average:.2f}")
    elif choice == 7:
        print("Find Topper selected")
        topper = manager.find_topper()

        if topper is not None:
            print(f"Topper: {topper}")
    elif choice == 8:
        print("Exiting application...")
        break
    else:
        print("Enter valid Number")
