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
- [x] `*args` and `**kwargs`
- [x] Lambda functions
- [x] `map()` and `filter()`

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

### 8. Pandas — Data Manipulation and Analysis (Completed)

- [x] Pandas purpose and import convention (`import pandas as pd`)
- [x] Series and DataFrame fundamentals; creating them from Python data
- [x] Default row indexes, custom row labels and column labels
- [x] Inspecting DataFrames with `head()`, `tail()`, `shape`, `columns`, `index`, `dtypes`, `info()` and `describe()`
- [x] Selecting columns, rows and cells; understanding Series vs DataFrame results
- [x] Label-based and positional selection with `loc[]` and `iloc[]`
- [x] Boolean filtering, combined conditions (`&`, `|`, `~`) and membership filtering with `isin()`
- [x] Adding, updating and deleting columns; conditional updates with `loc[]`
- [x] Sorting with `sort_values()`, including multiple columns and sort directions
- [x] Detecting and counting missing values with `isnull()` / `isnull().sum()`
- [x] Removing rows with `dropna()`, including `how="all"` and `subset=[...]`
- [x] Filling missing numerical and categorical values with `fillna()`
- [x] Descriptive statistics with `describe()` and `describe(include="all")`
- [x] Grouping with `groupby()` and aggregation using `mean()`, `max()`, `min()`, `count()` and `agg()`
- [x] Counting group rows with `size()` and comparing it with non-missing-value counts from `count()`
- [x] Including missing group keys with `groupby(..., dropna=False)`
- [x] Setting and restoring indexes with `set_index()` and `reset_index()`
- [x] Renaming columns and index labels with `rename()`
- [x] Mapping Series values with `map()` and a dictionary
- [x] Applying custom functions with `apply()`
- [x] Creating group-level features aligned to original rows with `groupby().transform()`
- [x] Combining DataFrames with `concat()`, `merge()` and `join()`
- [x] Detecting and removing duplicates with `duplicated()` and `drop_duplicates()`
- [x] Cleaning and searching text with `.str` operations such as `strip()`, `title()`, `lower()`, `contains()` and `startswith()`
- [x] Understanding why normalization should happen before duplicate detection when normalized text defines equality
- [x] Reading and writing CSV files with `read_csv()` and `to_csv()`
- [x] Loading selected CSV columns with `usecols` and setting an index with `index_col`
- [x] Reading and writing Excel files with `read_excel()` and `to_excel()`
- [x] Writing and reading multiple Excel worksheets with `ExcelWriter` and `sheet_name`
- [x] Reading and writing JSON records with `read_json()` and `to_json()`
- [x] End-to-end dataset cleaning, grouping, analysis and CSV export

### 9. Matplotlib — Data Visualization (In Progress)

- [x] Installing Matplotlib and importing `matplotlib.pyplot` as `plt`
- [x] Understanding Figure and Axes objects
- [x] Creating Figure/Axes objects with `plt.subplots()`
- [x] Setting Figure dimensions with `figsize` (inches) and understanding its relationship with DPI
- [x] Creating line plots with `ax.plot()`
- [x] Customizing line plots with color, linestyle, linewidth, markers, marker size and labels
- [x] Adding titles, axis labels, grid lines and legends
- [x] Understanding `tight_layout()` and `show()`
- [x] Creating scatter plots with `ax.scatter()`
- [x] Customizing scatter markers with `s`, `color`, `marker`, `alpha`, `edgecolors` and `linewidths`
- [x] Understanding the difference between `markersize` (points) and scatter `s` (points squared)
- [x] Interpreting positive relationships and identifying local deviations in a scatter plot
- [x] Creating vertical bar charts with `ax.bar()`
- [x] Creating horizontal bar charts with `ax.barh()`
- [x] Customizing bars with `color`, `width` / `height`, `edgecolor`, `linewidth`, `alpha` and `label`
- [x] Choosing grid direction for vertical and horizontal bar charts with `axis="x"` and `axis="y"`
- [x] Understanding histograms with `ax.hist()` and selecting the number of bins
- [x] Interpreting bin intervals, bin edges, frequency counts and total frequency
- [x] Understanding `density`, `range` and the values returned by `ax.hist()` (`counts`, `bin_edges`, `patches`)
- [x] Creating box plots with `ax.boxplot()`
- [x] Understanding Q1, median (Q2), Q3, IQR, fences, whiskers and potential outliers
- [x] Customizing box plots with `patch_artist`, `boxprops`, `showmeans`, `showfliers`, `whis` and `widths`
- [ ] Comparing multiple box plots and interpreting differences between groups
- [ ] Further chart customization, annotations and multiple Axes

## Upcoming Learning

- Continue Matplotlib: compare multiple box plots, practise further chart customization and work with multiple Axes
- Seaborn and statistical visualization
- Exploratory Data Analysis (EDA) and statistics for Machine Learning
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
