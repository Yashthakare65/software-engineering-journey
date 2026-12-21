class Student:
    def __init__(self, student_id, name, marks):
        self.student_id = student_id
        if not name.strip():
            raise ValueError("Student name cannot be empty.")
        self.name = name
        self.marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, marks):
        if marks < 0 or marks > 100:
            raise ValueError("Marks must be between 0 and 100")

        self._marks = marks

    def __str__(self):
        return f"ID: {self.student_id}, Name: {self.name}, Marks: {self.marks}"

    def to_dict(self):
        return {
            "student_id": self.student_id,
            "name": self.name,
            "marks": self.marks
        }

    @classmethod
    def from_dict(cls, data):
        return cls(
            data["student_id"],
            data["name"],
            data["marks"]
        )
