# Python Learning — Progress Tracker

## Learning Objective

Build strong Python programming skills for practical software development, data analysis, AI/ML, NLP and the SafeSpeak AI final-year project.

## Completed Topics

### 1. Python Fundamentals

- [x] Variables and data types
- [x] Input and output
- [x] Type conversion
- [x] Operators
- [x] Conditional statements
- [x] For and while loops
- [x] Break and continue

### 2. Python Data Structures

- [x] Lists and list operations
- [x] List methods and slicing
- [x] Nested lists
- [x] List comprehensions
- [x] Tuples and tuple operations
- [x] Dictionaries and dictionary operations
- [x] Nested dictionaries
- [x] Dictionary comprehensions
- [x] Sets and set operations
- [x] Set comprehensions

### 3. Python Functions

- [x] Function definition and calling
- [x] Parameters and arguments
- [x] Return values
- [x] Local and global scope
- [x] Default and keyword arguments
- [x] \*args and \*\*kwargs
- [x] Lambda functions
- [x] map() and filter()

### 4. Python Object-Oriented Programming

**Completed concepts:**

- [x] Classes and objects
- [x] Constructors (`__init__`)
- [x] Instance variables and class variables
- [x] Instance methods, class methods and static methods
- [x] Inheritance
- [x] `super()` and constructor chaining
- [x] Method overriding
- [x] Runtime polymorphism
- [x] Duck typing
- [x] Encapsulation
- [x] Public, protected and private-style attributes
- [x] Name mangling
- [x] Properties (`@property`)
- [x] Property setters
- [x] Abstraction using ABC
- [x] Abstract methods (`@abstractmethod`)
- [x] Magic / Dunder methods (`__str__`, `__repr__`, `__len__`)
- [x] Operator overloading (`__add__`, `__eq__`)
- [x] Composition (HAS-A relationship)
- [x] Dependency Injection — passing dependent objects through constructors
- [x] Practical OOP implementation — Student Management System
- [x] Python Mini Project — Student Management System
- [x] Exception Handling
- [x] File Handling

### 5. Python Modules and Packages

- [x] Modules and importing reusable code
- [x] Import styles: `import`, `from ... import` and aliases
- [x] Packages and subpackages
- [x] `__init__.py` and exposing package-level imports
- [x] Absolute and relative imports

### 6. Iterators and Generators

- [x] Iterable vs iterator
- [x] `iter()` and `next()`
- [x] Iterator protocol: `__iter__()` and `__next__()`
- [x] Custom iterator implementation
- [x] `StopIteration` and how `for` loops consume iterators
- [x] Generator functions and `yield`
- [x] Generator execution, pausing and resuming
- [x] Generator expressions and lazy evaluation

### 7. NumPy

- [x] NumPy fundamentals and importing with `import numpy as np`
- [x] Creating arrays using `np.array()`, `np.zeros()` and `np.ones()`
- [x] Array generation using `np.arange()` and `np.linspace()`
- [x] Array data types and `dtype`
- [x] Array dimensions and shapes using `ndim` and `shape`
- [x] 1D and 2D array indexing and slicing
- [x] Reshaping arrays using `reshape()` and inferred dimensions with `-1`
- [x] Vectorized arithmetic operations
- [x] Broadcasting between compatible array shapes
- [x] Aggregation using `sum()`, `mean()`, `max()`, `min()` and `std()`
- [x] Axis-based aggregation (`axis=0` and `axis=1`)
- [x] Data type conversion using `astype()`
- [x] Array copies and views
- [x] Shared memory using `np.shares_memory()`
- [x] Boolean masking and filtering
- [x] Conditional operations using `np.where()`

## In Progress

### 8. Pandas — Data Manipulation and Analysis (In Progress)

- [x] Pandas purpose and import convention (`import pandas as pd`)
- [x] Series and DataFrame fundamentals
- [x] Creating Series and DataFrames from Python data
- [x] Default row indexes, custom row labels and column labels
- [x] Inspecting DataFrames with `head()`, `tail()`, `shape`, `columns`, `index`, `dtypes` and `info()`
- [x] Selecting one or multiple columns; understanding Series vs DataFrame results
- [x] Label-based and positional selection with `loc[]` and `iloc[]`
- [x] Boolean filtering using comparison conditions
- [x] Combining filters with `&` and `|`, and membership filtering with `isin()` and `~`
- [x] Adding, updating and deleting DataFrame columns
- [x] Conditional cell updates using `loc[]`
- [x] Sorting with `sort_values()`, including multiple sort columns and sort directions
- [x] Detecting and counting missing values with `isnull()` and `isnull().sum()`
- [x] Filling missing numerical and categorical values with `fillna()`
- [x] Grouping records with `groupby()` and aggregating with `mean()`, `max()`, `count()` and `agg()`
- [x] Counting rows in groups with `groupby().size()`
- [x] Setting a column as the index with `set_index()`
- [x] Restoring the index with `reset_index()`
- [x] Renaming columns and index labels with `rename()`
- [x] Mapping Series values with `map()` and a dictionary
- [x] Applying a custom function to Series values with `apply()`
- [x] Creating group-level features aligned to original rows with `groupby().transform()`
- [x] Combining DataFrames with `concat()`, `merge()` and `join()`
- [x] Detecting and removing duplicates with `duplicated()` and `drop_duplicates()`
- [x] Cleaning and searching text with `.str` operations such as `strip()`, `title()`, `lower()`, `contains()` and `startswith()`
- [x] Reading and writing CSV files with `read_csv()` and `to_csv()`
- [x] Loading selected CSV columns with `usecols` and setting an index with `index_col`
- [x] Reading and writing Excel files with `read_excel()` and `to_excel()`
- [x] Writing and reading multiple Excel worksheets with `ExcelWriter` and `sheet_name`
- [x] Reading and writing JSON records with `read_json()` and `to_json()`
- [ ] Practise removing rows with `dropna()`
- [ ] Practise descriptive statistics with `describe()`
- [ ] Complete an end-to-end dataset cleaning and analysis exercise

## Upcoming Learning

- Complete Pandas: practise `dropna()` and `describe()`, then complete a practical dataset-cleaning and analysis exercise
- Data Analysis and Visualization
- Statistics for Machine Learning
- Scikit-learn
- Machine Learning Algorithms
- NLP
- ANN and LSTM
- Transformers and BERT
- Hugging Face
- FastAPI integration

## Practical Projects

| Project                   | Status    |
| ------------------------- | --------- |
| Student Management System | Completed |

### Student Management System — Completed

- [x] Implemented Student and StudentManager classes.
- [x] Applied encapsulation and property validation.
- [x] Implemented CRUD operations.
- [x] Implemented class average and topper calculations.
- [x] Implemented object serialization and deserialization.
- [x] Integrated JSON-based data persistence.
- [x] Tested application restart and repeated loading.
- [x] Handle corrupted JSON files (`JSONDecodeError`).

## Documentation Note

Initial progress reconstructed from previous Python learning conversations. Exact dates are retained only where historically confirmed. Future sessions will be documented chronologically.
