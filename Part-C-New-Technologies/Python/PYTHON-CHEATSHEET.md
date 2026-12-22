# Python Developer Cheat Sheet

**Version 1.0 | Quick Reference Handbook**

A practical reference for Python syntax, data structures, operations, functions and common programming patterns.

---

## 1. Variables & Data Types

```python
name = "Yash"          # str
age = 21               # int
percentage = 85.5      # float
is_student = True      # bool
nothing = None         # NoneType
```

### Check data type

```python
type(age)
isinstance(age, int)
```

### Type conversion

```python
int("25")
float("10.5")
str(100)
bool(1)
list((1, 2, 3))
tuple([1, 2, 3])
set([1, 2, 2, 3])
```

### Input and output

```python
name = input("Enter name: ")
age = int(input("Enter age: "))

print("Hello", name)
print(f"My name is {name} and I am {age}")
```

---

## 2. Operators

| Category   | Operators                           |
| ---------- | ----------------------------------- |
| Arithmetic | `+`, `-`, `*`, `/`, `//`, `%`, `**` |
| Comparison | `==`, `!=`, `>`, `<`, `>=`, `<=`    |
| Logical    | `and`, `or`, `not`                  |
| Assignment | `=`, `+=`, `-=`, `*=`, `/=`         |
| Membership | `in`, `not in`                      |
| Identity   | `is`, `is not`                      |

```python
10 / 3       # 3.333...
10 // 3      # 3
10 % 3       # 1
2 ** 3       # 8

x = 10
x += 5      # 15

5 in [1, 5, 10]   # True
```

**Remember:**

- `=` assigns a value.
- `==` compares values.
- `is` checks object identity, not value equality.

---

## 3. Conditional Statements

```python
if condition:
    pass
elif another_condition:
    pass
else:
    pass
```

### Example

```python
marks = 85

if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
else:
    grade = "C"
```

### Ternary expression

```python
result = "Even" if number % 2 == 0 else "Odd"
```

---

## 4. Loops

### For loop

```python
for i in range(5):
    print(i)             # 0 to 4

for i in range(1, 6):
    print(i)             # 1 to 5

for i in range(10, 0, -1):
    print(i)             # Reverse
```

### While loop

```python
i = 1

while i <= 5:
    print(i)
    i += 1
```

### Loop controls

```python
break       # Exit loop
continue    # Skip current iteration
pass        # Placeholder
```

### Useful loop functions

```python
enumerate(items)      # Index + value
zip(list1, list2)     # Iterate together
range(start, stop, step)
```

---

## 5. Strings

```python
text = "Python Programming"
```

### Access and slicing

```python
text[0]       # First character
text[-1]      # Last character
text[0:6]     # Python
text[::-1]    # Reverse
len(text)
```

### Important string methods

| Method          | Purpose                              |
| --------------- | ------------------------------------ |
| `lower()`       | Lowercase                            |
| `upper()`       | Uppercase                            |
| `title()`       | Title case                           |
| `capitalize()`  | Capitalize first character           |
| `strip()`       | Remove surrounding whitespace        |
| `lstrip()`      | Remove left whitespace               |
| `rstrip()`      | Remove right whitespace              |
| `replace(a, b)` | Replace text                         |
| `split()`       | String to list                       |
| `join()`        | Join iterable strings                |
| `find()`        | Find substring; returns -1 if absent |
| `count()`       | Count occurrences                    |
| `startswith()`  | Check beginning                      |
| `endswith()`    | Check ending                         |
| `isdigit()`     | Check digits                         |
| `isalpha()`     | Check alphabetic characters          |

```python
text = "  Hello Python  "

text.strip()
text.lower()
text.replace("Python", "Java")

words = "Java Python C".split()
result = "-".join(words)
```

---

## 6. Lists — Most Important Operations

Lists are ordered and mutable. Duplicates are allowed.

```python
numbers = [10, 20, 30, 40, 50]
```

### Access and modify

```python
numbers[0] = 100
numbers[-1]
numbers[1:4]
numbers[::-1]
len(numbers)
```

### Adding elements

```python
numbers.append(60)            # Add one element
numbers.insert(1, 15)         # Insert at index
numbers.extend([70, 80, 90])  # Add multiple elements
```

### Removing elements

```python
numbers.remove(30)    # Remove by value
numbers.pop()         # Remove last element
numbers.pop(1)        # Remove by index
del numbers[0]        # Delete by index
numbers.clear()       # Remove everything
```

### Searching and counting

```python
numbers.index(20)       # Index of first occurrence
numbers.count(20)       # Number of occurrences
20 in numbers           # Membership check
```

### Sorting and reversing

```python
numbers.sort()                    # Ascending, modifies original
numbers.sort(reverse=True)        # Descending
numbers.reverse()                 # Reverse original

sorted(numbers)                   # Returns new sorted list
sorted(numbers, reverse=True)
```

### Useful built-ins

```python
len(numbers)
sum(numbers)
min(numbers)
max(numbers)
```

### List copying

```python
new_list = numbers.copy()
new_list = numbers[:]
```

### List comprehension

```python
squares = [x**2 for x in numbers]

evens = [x for x in numbers if x % 2 == 0]

labels = ["Even" if x % 2 == 0 else "Odd" for x in numbers]
```

**Important differences:**

- `append()` adds one element.
- `extend()` adds elements from an iterable.
- `remove()` removes by value.
- `pop()` removes by index and returns the removed element.
- `sort()` modifies the original list.
- `sorted()` creates a new sorted list.

---

## 7. Tuples

Tuples are ordered and immutable. Duplicates are allowed.

```python
data = (10, 20, 30, 20)
```

### Operations

```python
data[0]
data[-1]
data[1:3]
len(data)

data.count(20)
data.index(30)
```

### Single-element tuple

```python
single = (10,)
```

### Tuple unpacking

```python
name, age, course = ("Yash", 21, "CSE")
```

### Tuple concatenation

```python
a = (1, 2)
b = (3, 4)

result = a + b
```

**Remember:** You cannot directly add, remove or modify tuple elements.

---

## 8. Dictionaries

Dictionaries store key-value pairs. They are mutable and preserve insertion order.

```python
student = {
    "name": "Yash",
    "age": 21,
    "course": "CSE",
    "marks": 90
}
```

### Access values

```python
student["name"]
student.get("name")
student.get("email", "Not available")
```

### Add and update

```python
student["city"] = "Amravati"
student["marks"] = 95

student.update({"age": 22, "course": "IT"})
```

### Remove elements

```python
student.pop("age")
student.popitem()       # Removes last inserted pair
del student["name"]
student.clear()
```

### Dictionary methods

```python
student.keys()       # All keys
student.values()     # All values
student.items()      # Key-value pairs
student.copy()       # Shallow copy
```

### Dictionary iteration

```python
for key in student:
    print(key)

for value in student.values():
    print(value)

for key, value in student.items():
    print(key, value)
```

### Nested dictionary

```python
students = {
    "student1": {"name": "Yash", "marks": 90},
    "student2": {"name": "Rahul", "marks": 85}
}

students["student1"]["marks"]
students["student2"]["name"]
```

### Dictionary comprehension

```python
numbers = [1, 2, 3, 4]

squares = {x: x**2 for x in numbers}

evens = {x: x**2 for x in numbers if x % 2 == 0}
```

**Remember:** Dictionary keys must be unique and hashable. Assigning an existing key replaces its value.

---

## 9. Sets

Sets are mutable collections of unique, hashable elements. They do not support indexing.

```python
numbers = {10, 20, 30, 20}
empty_set = set()
```

### Add and remove

```python
numbers.add(40)
numbers.update([50, 60])

numbers.remove(20)     # KeyError if absent
numbers.discard(100)   # No error if absent
numbers.pop()          # Removes arbitrary element
numbers.clear()
```

### Set operations

```python
A = {1, 2, 3, 4}
B = {3, 4, 5, 6}

A | B     # Union
A & B     # Intersection
A - B     # Difference
A ^ B     # Symmetric difference
```

### Set methods

```python
A.union(B)
A.intersection(B)
A.difference(B)
A.symmetric_difference(B)

A.issubset(B)
A.issuperset(B)
A.isdisjoint(B)
```

### Set comprehension

```python
squares = {x**2 for x in range(1, 6)}
```

**Remember:** `{}` creates an empty dictionary, not an empty set.

---

## 10. Functions

### Basic function

```python
def greet():
    print("Hello")

greet()
```

### Parameters and return

```python
def add(a, b):
    return a + b

result = add(10, 20)
```

### Default arguments

```python
def greet(name="Student"):
    print(f"Hello {name}")

greet()
greet("Yash")
```

### Positional and keyword arguments

```python
def student(name, age):
    print(name, age)

student("Yash", 21)
student(age=21, name="Yash")
```

### Variable-length arguments

```python
def example(*args):
    print(args)       # Tuple

def example2(**kwargs):
    print(kwargs)     # Dictionary
```

### Argument unpacking

```python
numbers = [10, 20, 30]
add(*numbers)

details = {"name": "Yash", "age": 21}
student(**details)
```

### Lambda

```python
square = lambda x: x**2
```

### map and filter

```python
numbers = [1, 2, 3, 4, 5]

squares = list(map(lambda x: x**2, numbers))

evens = list(filter(lambda x: x % 2 == 0, numbers))
```

### Local and global scope

```python
x = 10

def update():
    global x
    x = 20
```

Prefer parameters and return values over unnecessary global variables.

---

## 11. Useful Built-in Functions

| Function       | Purpose                       |
| -------------- | ----------------------------- |
| `print()`      | Display output                |
| `input()`      | Take input                    |
| `len()`        | Length                        |
| `type()`       | Data type                     |
| `isinstance()` | Type checking                 |
| `range()`      | Generate integer sequence     |
| `enumerate()`  | Index and value               |
| `zip()`        | Combine iterables             |
| `sorted()`     | Sort                          |
| `reversed()`   | Reverse iterator              |
| `sum()`        | Sum                           |
| `min()`        | Minimum                       |
| `max()`        | Maximum                       |
| `abs()`        | Absolute value                |
| `round()`      | Round number                  |
| `any()`        | True if any element is true   |
| `all()`        | True if all elements are true |
| `map()`        | Transform elements            |
| `filter()`     | Select elements               |
| `list()`       | Convert to list               |
| `tuple()`      | Convert to tuple              |
| `set()`        | Convert to set                |
| `dict()`       | Create dictionary             |

---

## 12. Exception Handling

```python
try:
    number = int(input("Enter number: "))
    result = 100 / number

except ValueError:
    print("Enter a valid integer")

except ZeroDivisionError:
    print("Cannot divide by zero")

else:
    print(result)

finally:
    print("Execution completed")
```

Useful keywords:

- `try` — code that may fail.
- `except` — handles an exception.
- `else` — runs if no exception occurs.
- `finally` — runs whether an exception occurred or not.
- `raise` — manually raises an exception.

---

## 13. File Handling

```python
# Write
with open("data.txt", "w") as file:
    file.write("Hello Python")

# Read
with open("data.txt", "r") as file:
    content = file.read()

# Append
with open("data.txt", "a") as file:
    file.write("\nNew content")
```

| Mode | Purpose                           |
| ---- | --------------------------------- |
| `r`  | Read                              |
| `w`  | Write; overwrite existing content |
| `a`  | Append                            |
| `x`  | Create new file                   |
| `rb` | Read binary                       |
| `wb` | Write binary                      |

Using `with` automatically handles closing the file.

## 13.1 JSON Handling and Object Serialization

Python provides the built-in `json` module to convert Python data into JSON and vice versa.

### Import

```python
import json
```

### Python and JSON data mapping

| Python       | JSON         |
| ------------ | ------------ |
| dict         | object       |
| list         | array        |
| str          | string       |
| int / float  | number       |
| True / False | true / false |
| None         | null         |

### Important JSON functions

| Function       | Purpose                              | Input / Output  |
| -------------- | ------------------------------------ | --------------- |
| `json.dumps()` | Convert Python data into JSON string | Python → String |
| `json.loads()` | Convert JSON string into Python data | String → Python |
| `json.dump()`  | Write Python data into a JSON file   | Python → File   |
| `json.load()`  | Read JSON data from a file           | File → Python   |

### String serialization and deserialization

```python
student = {
    "student_id": 101,
    "name": "Yash",
    "marks": 95
}

# Python dictionary → JSON string
student_json = json.dumps(student, indent=4)

# JSON string → Python dictionary
student_data = json.loads(student_json)
```

### File serialization and deserialization

```python
# Save JSON data
with open("students.json", "w") as file:
    json.dump(student, file, indent=4)

# Load JSON data
with open("students.json", "r") as file:
    student_data = json.load(file)
```

### Custom object serialization

JSON cannot directly serialize custom Python class instances. Convert objects into dictionaries first.

```python
class Student:
    def __init__(self, student_id, name, marks):
        self.student_id = student_id
        self.name = name
        self.marks = marks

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
```

### Handling JSON errors

```python
try:
    with open("students.json", "r") as file:
        students = json.load(file)

except FileNotFoundError:
    print("JSON file not found.")

except json.JSONDecodeError:
    print("JSON file contains invalid data.")
```

**Important concepts:**

- Serialization: Python object/data → JSON-compatible data.
- Deserialization: JSON data → Python data/object.
- `indent=4` makes JSON files easier to read.
- `json.load()` returns standard Python structures, not custom class objects.
- `JSONDecodeError` occurs when JSON content cannot be parsed.
- `FileNotFoundError` occurs when the requested file does not exist.
- Use `with open()` to ensure files are properly closed.

---

## 14. Object-Oriented Programming (Quick Reference)

### Class and object

```python
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def display(self):
        print(self.name, self.age)

student1 = Student("Yash", 21)
student1.display()
```

### Important OOP concepts

- Class — blueprint.
- Object — instance of a class.
- Constructor — `__init__()`.
- `self` — current instance.
- Inheritance — reuse parent class functionality.
- Polymorphism — same interface, different implementations.
- Encapsulation — organize and control access to data.
- Abstraction — expose essential behaviour while hiding implementation details.

### Abstraction, Inheritance and Polymorphism in Python

```python
from abc import ABC, abstractmethod

class Payment(ABC):

    @abstractmethod
    def pay(self, amount):
        pass


class UPIPayment(Payment):

    def pay(self, amount):
        return f"Paid {amount} using UPI"


class CardPayment(Payment):

    def pay(self, amount):
        return f"Paid {amount} using Credit Card"


payments = [UPIPayment(), CardPayment()]

for payment in payments:
    print(payment.pay(1500))
```

**Concepts demonstrated:**

- **Abstraction:** `Payment` defines the required `pay()` method without specifying its implementation.
- **Inheritance:** `UPIPayment` and `CardPayment` inherit from `Payment`.
- **Method Overriding:** Both subclasses provide their own implementation of `pay()`.
- **Polymorphism:** The same method call produces different results depending on the object.

**Important:** These are separate OOP concepts that can work together in one implementation.

### Magic / Dunder Methods

Magic methods customize how objects behave with built-in operations.

| Method       | Purpose                                                     |
| ------------ | ----------------------------------------------------------- |
| `__init__()` | Initialize an object                                        |
| `__str__()`  | User-friendly representation; used by `str()` and `print()` |
| `__repr__()` | Developer-friendly representation; used by `repr()`         |
| `__len__()`  | Customize `len()`                                           |
| `__add__()`  | Customize `+`                                               |
| `__eq__()`   | Customize `==`                                              |

```python
class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return Money(self.amount + other.amount)

    def __eq__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return self.amount == other.amount

    def __str__(self):
        return str(self.amount)
```

### Operator Overloading

Operator overloading allows custom classes to define the behaviour of operators using magic methods.

| Operator | Method      |
| -------- | ----------- |
| `+`      | `__add__()` |
| `-`      | `__sub__()` |
| `==`     | `__eq__()`  |
| `<`      | `__lt__()`  |
| `>`      | `__gt__()`  |

### Composition

Composition means creating an object of one class inside another class. It represents a HAS-A relationship.

```python
class Engine:
    def start(self):
        print("Engine started")

class Car:
    def __init__(self):
        self.engine = Engine()

    def start_car(self):
        self.engine.start()
```

- Inheritance: IS-A relationship.
- Composition: HAS-A relationship.

### Dependency Injection

Dependency Injection means providing an object's dependency from outside, usually through its constructor.

```python
class Computer:
    def __init__(self, processor):
        self.processor = processor
```

It improves flexibility, reusability and testability.

---

## 15. Common Python Mistakes

| Mistake                                                | Correct approach                                     |
| ------------------------------------------------------ | ---------------------------------------------------- |
| `=` for comparison                                     | Use `==`                                             |
| `list = []` as variable                                | Prefer another name; avoid shadowing built-ins       |
| `sum = 0`                                              | Prefer `total = 0`                                   |
| `numbers.append([1,2])` when wanting separate elements | Use `extend([1,2])`                                  |
| `numbers.sort()` assigned to variable                  | Use `sorted(numbers)`                                |
| `my_set = {}` for empty set                            | Use `set()`                                          |
| `tuple = (10)`                                         | Use `(10,)` for one-element tuple                    |
| `dict["missing"]`                                      | Use `dict.get("missing")` if missing key is possible |
| Modifying tuple element                                | Create a new tuple                                   |
| Using `is` for ordinary value comparison               | Use `==`                                             |

---

## 16. Quick Complexity Reference

Typical average-case time complexity for common operations:

| Data structure | Operation                  | Complexity     |
| -------------- | -------------------------- | -------------- |
| List           | Index access               | O(1)           |
| List           | Append                     | O(1) amortized |
| List           | Search                     | O(n)           |
| List           | Insert/delete at beginning | O(n)           |
| Tuple          | Index access               | O(1)           |
| Dictionary     | Key lookup                 | O(1) average   |
| Dictionary     | Insert/update              | O(1) average   |
| Set            | Membership                 | O(1) average   |

---

## 17. Modules and Packages

A **module** is a Python file (`.py`) containing reusable code. A **package** organizes related modules in a directory; a package can contain subpackages.

### Example structure

```text
project/
├── main.py
└── calculations/
    ├── __init__.py
    ├── arithmetic.py
    └── statistics.py
```

### Import styles

```python
from calculations.arithmetic import add
add(10, 20)

import calculations.arithmetic as arithmetic
arithmetic.add(10, 20)
```

### Package-level imports with `__init__.py`

```python
# calculations/__init__.py
from .arithmetic import add, subtract
from .statistics import calculate_average
```

```python
# main.py
from calculations import add, calculate_average
```

- `__init__.py` can initialize a regular package and expose selected names.
- Modern Python also supports namespace packages without `__init__.py`.
- `from calculations.arithmetic import add` is an absolute import from the project import root.
- `from .arithmetic import add` is a relative import from the current package.
- `.` means the current package; `..` means the parent package.
- Relative imports are normally used within packages. Run the application from its package/project context rather than executing an internal module directly.

---

## 18. Iterators and Generators

### Iterable vs iterator

- **Iterable:** An object that can provide an iterator, such as a list, tuple, string or dictionary.
- **Iterator:** An object that produces values one at a time and maintains its current state.
- `iter(iterable)` obtains an iterator.
- `next(iterator)` requests the next value.
- An exhausted iterator raises `StopIteration`.

```python
numbers = [10, 20, 30]

iterator = iter(numbers)

print(next(iterator))  # 10
print(next(iterator))  # 20
```

Dictionary iteration returns keys by default:

```python
students = {"A": 80, "B": 90}
iterator = iter(students)
print(next(iterator))  # A
```

### Iterator protocol

An iterator implements `__iter__()` and `__next__()`.

```python
class EvenNumberIterator:
    def __init__(self, limit):
        self.limit = limit
        self.current = 2

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= self.limit:
            value = self.current
            self.current += 2
            return value
        raise StopIteration
```

```python
for number in EvenNumberIterator(10):
    print(number)  # 2, 4, 6, 8, 10
```

- `__iter__()` returns an iterator. In this example, `self` is returned because the object is already an iterator.
- `__next__()` returns the next value and updates the object's state.
- A `for` loop obtains an iterator and repeatedly requests values until `StopIteration` ends the loop.

### Generator functions and `yield`

A function containing `yield` is a generator function. Calling it creates a generator object; its body starts executing when values are requested.

```python
def countdown(start):
    current = start
    while current >= 1:
        yield current
        current -= 1

for number in countdown(5):
    print(number)  # 5, 4, 3, 2, 1
```

- `yield` produces a value and pauses execution.
- The next request resumes execution after the previous `yield`.
- Local variables and execution state are preserved between requests.
- When the function finishes, the generator raises `StopIteration` automatically.

### Generator expressions

```python
numbers = range(1, 51)

# List comprehension: builds a list
squares_list = [x ** 2 for x in numbers if x % 3 == 0]

# Generator expression: produces values on demand
squares_gen = (x ** 2 for x in numbers if x % 3 == 0)

print(next(squares_gen))  # 9
print(next(squares_gen))  # 36
```

General syntax:

```python
(expression for item in iterable if condition)
```

### List comprehension vs generator expression

| List comprehension                           | Generator expression                                            |
| -------------------------------------------- | --------------------------------------------------------------- |
| Uses `[]`                                    | Uses `()`                                                       |
| Evaluates and stores all results immediately | Produces results on demand                                      |
| Supports indexing and repeated traversal     | No direct indexing; generally single-pass                       |
| Useful when the full collection is needed    | Useful for lazy processing and reducing intermediate memory use |

Generators are not always better: choose a list when you need indexing, repeated traversal or all results stored for reuse.

---

## 19. AI/ML Python Learning — Upcoming Reference Topics

These will be added as I learn them:

- NumPy: arrays, dimensions, indexing, slicing, reshaping, broadcasting, mathematical operations.
- Pandas: Series, DataFrames, selection, filtering, missing values, grouping, merging and CSV operations.
- Matplotlib: plots and visualization.
- Scikit-learn: preprocessing, train/test split, model training, prediction and evaluation.
- NLP: tokenization, text preprocessing, TF-IDF and embeddings.
- Deep Learning: tensors, neural networks, optimizers and training.
- Hugging Face: tokenizers, pretrained models and fine-tuning.

---
