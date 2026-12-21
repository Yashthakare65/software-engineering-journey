
class StudentManager:
    def __init__(self):
        self.students = []

    def add_student(self, student):
        for existing_student in self.students:
            if existing_student.student_id == student.student_id:
                raise ValueError("Student ID already exists.")

        self.students.append(student)

    def display_students(self):
        if len(self.students) == 0:  # if not self.students: //Both works same
            print("No student found")
        else:
            for student in self.students:
                print(student)

    def search_student(self, student_id):
        for student in self.students:
            if (student.student_id == student_id):
                print(f"Student Found: {student}")
                return student

        print("Student Not Found")
        return None

    def update_student(self, student_id, new_marks):
        student = self.search_student(student_id)

        if student is None:
            return

        student.marks = new_marks
        print("Student marks updated successfully.")

    def delete_student(self, student_id):
        student = self.search_student(student_id)

        if student is None:
            return

        self.students.remove(student)
        print("Student deleted successfully.")

    def calculate_average(self):
        if not self.students:
            print("No students available.")
            return None

        total_marks = 0

        for student in self.students:
            total_marks += student.marks

        average = total_marks / len(self.students)
        return average

    def find_topper(self):
        if not self.students:
            print("No students available.")
            return None
        topper = self.students[0]
        for student in self.students:
            if student.marks > topper.marks:
                topper = student

        return topper
