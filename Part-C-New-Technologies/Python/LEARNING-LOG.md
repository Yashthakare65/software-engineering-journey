# Python Learning — Learning Log

A chronological record of Python learning sessions, practical exercises, code reviews, challenges and achievements.

## December 2026

### Initial Learning — December 11–12, 2026

**Date status:** Confirmed historical dates.

- Established the Python learning roadmap for AI/ML preparation.
- Started Python fundamentals.
- Completed a beginner Python programming video.
- Practiced variables, data types, input/output and type conversion.
- Completed initial programming exercises.
- Reviewed understanding of basic Python syntax.

### Python Fundamentals and Data Structures

**Date status:** Historical topics reconstructed; individual session dates unavailable.

Topics studied:

- Variables, operators and conditional statements.
- For and while loops.
- Lists, list methods and slicing.
- Nested lists and list comprehensions.
- Tuples and immutability.
- Dictionaries, nested dictionaries and dictionary comprehensions.
- Sets and mathematical set operations.
- Set comprehensions.

Practical work:

- Student records using nested lists.
- List manipulation and filtering.
- Nested dictionary student management exercises.
- Set operations for comparing technologies.

### Python Functions

**Date status:** Historical topics reconstructed; individual session dates unavailable.

Topics studied:

- Function definition and calling.
- Parameters, arguments and return values.
- Local and global scope.
- Default and keyword arguments.
- Variable-length arguments using \*args and \*\*kwargs.
- Lambda functions.
- map() and filter().

Practical work:

- Student average calculator.
- Even/odd checker.
- Bill calculator.
- Power calculator.
- Product calculator using \*args.
- Profile display using \*\*kwargs.
- List transformation and filtering using lambda.

### Python Documentation

**Date status:** December 19, 2026.

- Prepared Python Developer Cheat Sheet.
- Organized quick-reference material for Python syntax, data structures, functions and common operations.
- Planned separate Python progress and learning-log documentation.

### Python Object-Oriented Programming — December 19, 2026

**Date status:** Confirmed session date.

Topics studied:

1. Classes and objects.
2. Constructors using `__init__()`.
3. Instance variables and class variables.
4. Instance methods, class methods and static methods.
5. Inheritance and constructor chaining using `super()`.
6. Method overriding.
7. Runtime polymorphism.
8. Duck typing.
9. Encapsulation:
   - Public, protected and private-style attributes.
   - Name mangling.
   - `@property` and property setters.
10. Abstraction:
    - Abstract Base Classes (`ABC`).
    - `@abstractmethod`.
    - Implementing abstract methods in subclasses.

Practical exercises:

- BankAccount class with deposit and withdrawal operations.
- Employee Management example using inheritance and polymorphism.
- Payment System using abstract classes and method overriding.

Additional concepts clarified:

- Difference between `print()` and `return`.
- Why functions without explicit return statements return `None`.
- How Python properties work with getters and setters.

Key learning outcome:

- Understood the implementation of major OOP principles in Python and their differences from Java.
- Successfully implemented inheritance, polymorphism, encapsulation and abstraction examples.

OOP remains in progress. Magic methods, operator overloading and composition are still pending.

## Upcoming Sessions

- Python OOP: Magic / Dunder Methods.
- Operator overloading and composition.
- Python Mini Project: Student Management System.
- Exception handling and file handling.
- NumPy and Pandas.

## 2026-12-20 — Python OOP: Magic Methods, Operator Overloading and Composition

### Work Completed

1. Learned Python magic/dunder methods:
   - `__str__()` — user-friendly object representation.
   - `__repr__()` — developer-friendly object representation.
   - `__len__()` — customizes the behaviour of `len()` for objects.

2. Practiced magic methods by implementing a `Product` class with name, price and quantity attributes.

3. Learned operator overloading:
   - `__add__()` — customize the `+` operator.
   - `__eq__()` — customize the `==` operator.
   - Understood how Python internally invokes these methods.

4. Implemented a `Money` class supporting addition and equality comparison.

5. Learned composition and the HAS-A relationship.

6. Implemented a `Computer` class containing a `Processor` object.

7. Learned Dependency Injection by passing a Processor object through the Computer constructor instead of creating it internally.

### Concepts Learned

- Magic methods / dunder methods.
- `__str__()` versus `__repr__()`.
- Customizing `len()` using `__len__()`.
- Operator overloading.
- `__add__()` and `__eq__()`.
- Type checking using `isinstance()`.
- `NotImplemented` in unsupported operator comparisons.
- Composition and HAS-A relationships.
- Inheritance (IS-A) versus composition (HAS-A).
- Dependency Injection

### Practical Exercises

- Product class with `__str__()`, `__repr__()` and `__len__()`.
- Money class with `__add__()` and `__eq__()`.
- Computer and Processor classes using composition.

### Next Session

Build a practical Python OOP project combining the concepts learned so far.

## 2026-12-21 — Python File Handling, JSON and Student Management System

### Work Completed

1. Learned JSON fundamentals and Python's `json` module.
2. Practiced JSON serialization and deserialization.
3. Learned the differences between:
   - `json.dumps()` and `json.loads()`
   - `json.dump()` and `json.load()`
4. Practiced file handling using `open()` and context managers (`with`).
5. Learned file modes: `r`, `w`, `a` and `x`.
6. Practiced handling `FileNotFoundError`.
7. Learned how to convert custom Python objects into dictionaries and reconstruct objects from dictionaries.

### Student Management System — Practical Implementation

1. Implemented `to_dict()` in the Student class.
2. Implemented `from_dict()` using `@classmethod`.
3. Implemented `save_students()` in StudentManager.
4. Implemented `load_students()` in StudentManager.
5. Integrated automatic data loading at application startup.
6. Integrated saving after successful student modifications and before application exit.

### Testing Completed

- Successfully saved and restored multiple student records.
- Tested loading through multiple StudentManager instances.
- Verified repeated loading does not create duplicate records.
- Tested adding, updating and deleting students across application restarts.
- Tested duplicate IDs, invalid marks, missing student IDs and missing JSON files.
- All seven persistence-related application test cases passed.

### Important Concepts Learned

- JSON stores standard data structures, not custom Python objects directly.
- Serialization converts Python objects into JSON-compatible data.
- Deserialization reconstructs Python objects from loaded dictionaries.
- `self.students = []` resets the existing in-memory collection before loading saved records.
- Python objects exist in RAM, while JSON files provide persistent disk storage.
- `FileNotFoundError` and `JSONDecodeError` represent different file-loading problems.

### Next Session

- Python Modules and Packages — imports, creating modules, package structure and `__init__.py`.
- Iterators and Iterables — `iter()`, `next()` and the iterator protocol.
- Generators — `yield`, generator functions and generator expressions.
- Practical Python implementation using modules and packages.
- Introduction to NumPy — arrays, dimensions and basic operations.

## 2026-12-22 — Python Modules, Packages, Iterators and Generators

### Modules and Packages

- Learned what Python modules are and how to import reusable functions from separate `.py` files.
- Practiced import styles including `import module`, `from module import name` and aliases.
- Learned how packages organize related modules into directories, and how subpackages organize larger projects.
- Understood the role of `__init__.py` in regular packages and how it can expose functions for convenient package-level imports.
- Compared absolute imports with relative imports, including the meaning of `.` for the current package.
- Discussed how a root application module can import functionality from nested packages using the full package path or re-exported names.

### Iterators and Iterables

- Distinguished iterables (such as lists, tuples and dictionaries) from iterator objects.
- Learned how `iter()` obtains an iterator and how `next()` requests its next value.
- Studied the iterator protocol through `__iter__()` and `__next__()`.
- Implemented a custom `EvenNumberIterator` that yields even numbers up to a limit.
- Traced how a `for` loop obtains an iterator, repeatedly calls `next()` and stops when `StopIteration` is raised.
- Clarified why a custom iterator's `__iter__()` commonly returns `self`: the object itself already implements the iterator protocol.

### Generators

- Learned how generator functions use `yield` to produce values one at a time.
- Traced generator creation, first execution, pausing at `yield`, resuming on the next request and completion.
- Implemented a countdown generator.
- Learned generator expressions and compared them with list comprehensions.
- Understood lazy evaluation and why generators can avoid storing all transformed results at once.
- Practiced reasoning about generator state and successive `next()` calls.

### Practical Work and Key Takeaways

- Created a separate operations module and imported its functions into a main file.
- Worked through package and subpackage import examples, including package-level re-exports.
- Implemented and reviewed a custom iterator and generator examples.
- Key distinction: an iterable can provide an iterator; an iterator produces the next item; a generator is a convenient kind of iterator.
- A generator expression is written with parentheses, while a list comprehension uses square brackets.
- Generators are generally consumed in one pass; create a new generator when another traversal is needed.

### Next Session

- NumPy — arrays, dimensions, indexing, slicing and basic operations.

## 2026-12-23 — NumPy Fundamentals and Array Operations

### Work Completed

- Learned NumPy's purpose as a Python numerical-computing library and imported it with `import numpy as np`.
- Created arrays using `np.array()`, `np.zeros()`, `np.ones()`, `np.arange()` and `np.linspace()`.
- Studied `ndim`, `shape`, `dtype`, 1D/2D indexing and slicing.
- Reshaped arrays using `reshape()` and inferred a dimension using `-1`.
- Practiced vectorized arithmetic, broadcasting and aggregation.
- Practiced row-wise and column-wise calculations using `axis`.
- Converted data types using `astype()`.
- Compared copies and views and checked shared memory using `np.shares_memory()`.
- Practiced Boolean masks, filtering, combined conditions and `np.where()`.

### Practical Work

- Implemented student-mark analysis using 1D and 2D arrays.
- Created and reshaped numerical arrays.
- Applied vectorized addition and broadcasting.
- Calculated overall, row-wise and column-wise means.
- Practiced type conversion, copy/view behaviour and Boolean filtering.

### Review Notes

- Confirmed that modifying a view changes the original array because they share underlying data.
- Subsequent filtering uses the current array values after a view mutation.

### Next Session

- Begin Pandas: Series, DataFrames and basic data handling.
- Keep library-specific quick references in separate files under `Libraries/`, rather than expanding the core Python cheatsheet.

## 2026-12-25 — Pandas Fundamentals and DataFrame Operations

### Work Completed

- Introduced Pandas as a Python library for data manipulation and analysis; used the conventional import alias `import pandas as pd`.
- Learned the two main Pandas data structures: Series (one-dimensional) and DataFrame (two-dimensional).
- Created Series and DataFrames from Python lists and dictionaries.
- Learned default row indexes, custom row labels and column labels.
- Inspected DataFrames using `head()`, `tail()`, `shape`, `columns`, `index`, `dtypes` and `info()`; `describe()` was introduced for statistical summaries.
- Selected individual and multiple columns and distinguished a Series from a one-column DataFrame.
- Practised row and cell selection using label-based `loc[]` and positional `iloc[]`.
- Learned Boolean filtering using comparison conditions, combined conditions with `&` and `|`, and membership filtering with `isin()` and `~`.
- Added columns, updated values, performed conditional updates with `loc[]`, and removed columns with `drop()`.
- Sorted DataFrames with `sort_values()`, including multiple sort keys and sort directions.
- Detected missing values with `isnull()` and counted them with `isnull().sum()`.
- Filled missing numerical values using a column mean and filled missing categorical values with a label using `fillna()`.
- Grouped rows with `groupby()` and calculated statistics using `mean()`, `max()`, `count()` and `agg()`.

### Practical Work

- Built and inspected a student DataFrame from a dictionary.
- Selected columns, rows and individual cells.
- Filtered students by marks, city and combined conditions.
- Added a result column, adjusted marks, updated a selected student's marks and removed a column.
- Practised sorting by marks and city, including multi-column sorting.
- Created a dataset with missing values, inspected missing-value counts and filled numerical and categorical fields.
- Grouped student records by city and calculated average marks, maximum marks, student counts and multiple aggregations.

### Review Notes

- `loc[]` selects using row and column labels; `iloc[]` selects using integer positions.
- A Boolean Series can select rows; `loc[condition, column]` identifies the exact cells to update.
- `sort_values()` returns a new DataFrame unless its result is assigned or `inplace=True` is used.
- `info()` prints structural information and returns `None`; it should not normally be wrapped in `print()`.
- `groupby()` forms groups for aggregation; `.size()` counts rows, while `.count()` counts non-missing values in the selected column. `.size()` was introduced as a more direct row-count option.
- Duplicate keys cannot be retained in a Python dictionary; a later occurrence replaces the earlier value.

### Pending Practice

- Practise removing rows with `dropna()`.
- Practise statistical summaries with `describe()`.

### Next Session

- Continue Pandas with index management, including `set_index()`, `reset_index()` and `rename()`.
- Study `apply()`, `map()` and `transform()` in more depth.
- Learn to combine DataFrames, handle duplicates, use string operations, and read/write CSV, Excel and JSON data.
- Complete a practical dataset-cleaning and analysis exercise.

---

## 2026-12-27 — Pandas Index Management and Data Transformations

### Work Completed

- Practised index management using `set_index()`, `reset_index()` and `rename()`.
- Set an employee ID column as the DataFrame index and retrieved a record using `loc[]`.
- Renamed DataFrame columns and selected index labels.
- Learned the difference between restoring an index as a column and discarding the old index with `reset_index(drop=True)`.
- Learned how `map()` transforms Series values using a dictionary or function.
- Used `apply()` with a custom function to calculate an employee bonus.
- Learned how `transform()` works with `groupby()` and preserves the original number and order of rows.
- Compared `groupby().mean()` (one result per group) with `groupby().transform("mean")` (a group-level result aligned to every original row).

### Practical Work

- Created an employee DataFrame and set `EmployeeID` as its index.
- Retrieved employee 103 using `loc[]`.
- Renamed `Name` and `Salary` columns and changed selected index labels.
- Reset the index to restore `EmployeeID` as a regular column.
- Used `map()` to convert department codes into descriptive department names.
- Used `apply()` to calculate a 10% bonus for each employee.
- Used `groupby("Department")["Salary"].transform("mean")` to add each employee's department-average salary.

### Important Concepts and Review Notes

- `set_index()` uses an existing column as the row index; by default it returns a new DataFrame.
- `reset_index()` restores the old index as a column; `reset_index(drop=True)` discards the old index.
- `rename(columns={...})` renames columns, while `rename(index={...})` renames index labels.
- `map()` is useful for mapping individual Series values. Dictionary keys that do not match a value produce missing results.
- `apply()` can run a custom function on Series values; DataFrame `apply()` can operate along rows or columns.
- `groupby().agg()` / `groupby().mean()` reduce each group to summary results, while `groupby().transform()` returns results aligned with the original rows.

### Next Session

- Continue Pandas with combining DataFrames using `concat()`, `merge()` and `join()`.
- Learn duplicate detection/removal and string operations.
- Learn reading and writing CSV, Excel and JSON files.
- Complete an end-to-end dataset cleaning and analysis exercise.

---

## 2026-12-28 — Pandas Combining, Data Cleaning and File Handling

### Work Completed

#### Combining DataFrames

- Learned vertical and horizontal concatenation using `pd.concat()` and the `axis` parameter.
- Used `ignore_index=True` to generate a fresh index after vertical concatenation.
- Learned to combine related DataFrames using `pd.merge()` and a common key with the `on` parameter.
- Compared inner and left joins and observed how unmatched records are handled.
- Learned index-based DataFrame combination using `DataFrame.join()` and understood its default left-join behaviour.
- Compared the purposes of `concat()`, `merge()` and `join()`.

#### Duplicate Handling

- Detected duplicate rows using `duplicated()`.
- Counted duplicate rows with `duplicated().sum()`.
- Checked duplicates using selected key columns through `subset`.
- Removed duplicates using `drop_duplicates()`.
- Compared `keep="first"`, `keep="last"` and `keep=False`.
- Discussed why a unique identifier such as `CustomerID` is often the right key for detecting duplicate customer records, while checking all columns can miss repeated identities with conflicting details.

#### String Operations

- Used the Pandas `.str` accessor to process string values across a Series.
- Practised `strip()`, `lower()`, `upper()`, `title()`, `contains()` and `startswith()`.
- Combined string matching with DataFrame filtering.
- Discussed careful text normalization for NLP: whitespace and case can be normalized, but punctuation, emojis and other signals should not be removed without considering the task.

#### Reading and Writing Files

- Exported DataFrames to CSV using `to_csv()` and `index=False`.
- Loaded CSV files using `read_csv()` and inspected the results with `head()`, `shape` and `dtypes`.
- Loaded selected CSV columns using `usecols` and selected an index column using `index_col`.
- Applied a 10% salary increase and exported the updated dataset to a separate CSV file.
- Read and wrote Excel files using `read_excel()` and `to_excel()`.
- Loaded selected Excel columns with `usecols`.
- Wrote multiple DataFrames to separate worksheets in one workbook using `pd.ExcelWriter()` and read worksheets back using `sheet_name`.
- Read and wrote JSON data using `read_json()` and `to_json()` with `orient="records"` and `indent=4`.
- Compared the shapes of the original and reloaded DataFrames and discussed `DataFrame.equals()` for stronger equality validation.

### Practical Work

- Vertically concatenated employee DataFrames using `pd.concat(..., axis=0, ignore_index=True)`.
- Performed inner and left joins between employee and department DataFrames using `pd.merge()`.
- Joined employee-name and salary DataFrames using their shared `EmployeeID` index.
- Detected complete duplicate rows and duplicate customer IDs, then removed duplicates using different `keep` options.
- Cleaned names and city strings, searched names using `.str.contains()` and filtered names using `.str.startswith()`.
- Created, exported, reloaded and inspected employee data in CSV format.
- Increased employee salaries by 10% and saved the transformed records to a new CSV file.
- Created an Excel workbook with separate `Employees` and `Department` worksheets and loaded both worksheets back into DataFrames.
- Exported employee records to JSON, loaded them back into a DataFrame and compared the resulting shape.

### Important Concepts and Review Notes

- `concat()` combines DataFrames along rows (`axis=0`) or columns (`axis=1`); concatenation aligns data by index labels.
- `ignore_index=True` creates a new sequential index for the concatenated result.
- `merge()` combines records using matching key columns; `how` controls `inner`, `left`, `right` or `outer` join behaviour.
- `join()` is convenient for combining DataFrames by index and uses a left join by default.
- `duplicated(subset=[...])` checks duplicates using selected columns; `drop_duplicates()` removes duplicates according to the same selection.
- `keep="last"` retains the last occurrence; `keep=False` removes every row belonging to a duplicated key/group.
- `.str` methods perform vectorized string operations on Series values.
- `index=False` prevents the DataFrame index from being written as an extra column in CSV or Excel exports.
- `usecols` selects input columns; `index_col` selects the column to use as the loaded DataFrame index.
- `ExcelWriter` writes multiple DataFrames to different worksheets in one workbook.
- `orient="records"` represents JSON as an array of row objects.
- Matching DataFrame shapes do not guarantee matching contents; `DataFrame.equals()` checks values, labels and corresponding data types.
- For a 10% salary increase, multiplying by `1.10` calculates the new total salary; multiplying by `0.10` calculates only the increase amount. Vectorized arithmetic is preferable for straightforward numerical column operations.

### Next Session

- Practise removing missing rows with `dropna()` and descriptive statistics with `describe()`.
- Complete an end-to-end Pandas dataset-cleaning and analysis exercise, combining inspection, missing-value handling, duplicate removal, string cleanup, transformations, analysis and export.
- Review the Pandas topics before moving to data visualization.

---

# 2026-12-29 — Pandas Foundation Completion and Matplotlib Introduction

## Pandas — Foundation Completion

### Topics Completed

- Practised removing missing records with `dropna()`.
- Compared `dropna(how="all")` with `dropna(subset=[...])`:
  - `how="all"` removes rows only when all values in the row are missing.
  - `subset=[...]` limits the missing-value check to the specified essential columns.
- Used `describe()` for numerical descriptive statistics, including count, mean, standard deviation, minimum, quartiles and maximum.
- Used `describe(include="all")` to include categorical summaries such as count, unique values, most frequent value (`top`) and its frequency (`freq`).
- Compared `groupby().count()` and `groupby().size()`:
  - `count()` counts non-missing values in the selected column.
  - `size()` counts rows in each group.
- Used `groupby(..., dropna=False)` to retain missing values as a group instead of excluding them from the grouped result.

### Practical Work — Toxic Comment Dataset Cleaning

Completed an end-to-end cleaning and analysis exercise using a dataset with `CommentID`, `Comment`, `Label` and `Platform` fields.

1. Inspected the dataset shape, data types, missing-value counts and descriptive summaries.
2. Removed records missing essential `Comment` or `Label` values using `dropna(subset=["Comment", "Label"])`.
3. Normalized the `Comment` and `Label` text using whitespace trimming and lowercase conversion before duplicate detection.
4. Normalized `Platform` text while preserving missing platform values.
5. Removed duplicate comment/label combinations using `drop_duplicates(subset=["Comment", "Label"], keep="first")`.
6. Analysed the label and platform distributions, including the missing platform group with `dropna=False`.
7. Exported the cleaned dataset to `cleaned_comments.csv` using `index=False`.

### Verified Results

- Label distribution: `non-toxic = 3`, `toxic = 3`.
- Platform distribution: `reddit = 1`, `youtube = 4`, missing platform = `1`.
- Confirmed that duplicate detection should happen after normalization when normalized text defines equality.

### Data Quality Reminder

Do not automatically treat every repeated comment as invalid in a real ML dataset. Repeated observations may be legitimate. Choose duplicate keys according to the dataset's meaning, and investigate records before removing them. Avoid removing punctuation, emojis or repeated characters without considering whether they carry useful toxicity signals.

## Matplotlib — Fundamentals and First Visualizations

### Setup and Core Structure

- Installed Matplotlib and imported `matplotlib.pyplot` using `import matplotlib.pyplot as plt`.
- Learned the difference between a Figure (the complete canvas) and an Axes (the plotting area).
- Created them with `fig, ax = plt.subplots(figsize=(...))`.
- Learned that `figsize=(width, height)` is measured in inches; the corresponding pixel dimensions also depend on DPI.
- Used the object-oriented Axes methods to build and customize plots.

### Line Plots

- Created line plots with `ax.plot(x_values, y_values)` and understood how corresponding X and Y values form points that are connected by lines.
- Practised `color`, `linestyle`, `linewidth`, `marker`, `markersize`, `markerfacecolor` and `label`.
- Reviewed common marker styles such as circle (`"o"`), square (`"s"`), triangle (`"^"`), diamond (`"D"`), star (`"*"`) and cross (`"x"`).
- Added graph titles and axis labels using `set_title()`, `set_xlabel()` and `set_ylabel()`.
- Added grid lines with `grid()` and controlled transparency using `alpha`.
- Displayed labels with `legend()`, adjusted spacing with `tight_layout()` and rendered plots with `show()`.
- Implemented and reviewed a complete weekly study-hours line plot.

### Scatter Plots

- Learned that `ax.scatter(x_values, y_values)` displays individual observations as points instead of connecting them with lines.
- Practised the scatter parameters `s`, `color`, `marker`, `alpha`, `edgecolors`, `linewidths` and `label`.
- Clarified the marker-size distinction:
  - `markersize` in `ax.plot()` is a linear size measured in points.
  - `s` in `ax.scatter()` is marker area measured in points squared.
  - For comparable circular markers, `s` is approximately the square of the desired marker size; this is a practical approximation rather than a universal conversion for every marker style.
- Learned to interpret scatter plots for positive or negative relationships, weak/no obvious linear relationship, clusters and unusual observations.
- Briefly connected scatter plots with correlation analysis and noted that correlation does not establish causation.
- Implemented and reviewed a scatter plot comparing study hours with exam marks.

### Scatter Plot Interpretation Exercise

Using the supplied study-hours and exam-marks data, identified an overall positive relationship while noticing that the marks at 4 study hours and 7 study hours were lower than the preceding observations. These were treated as local deviations to investigate, not automatically as statistical outliers.

## Review Notes

- `plt` provides the pyplot interface; `ax` is the Axes object used to configure the actual plot.
- `label` assigns a name to a plotted series; `legend()` is needed to display it.
- `alpha=0` is fully transparent and `alpha=1` is fully opaque.
- `ax.grid(True, axis="y")` can make vertical-bar comparisons easier by showing horizontal reference lines; bar charts will be covered in a later session.
- Correlation describes association, not causation.

## Next Session

- Continue Matplotlib with vertical and horizontal bar charts (`bar()` and `barh()`).
- Then cover histograms, box plots and further visualization concepts before moving to Seaborn.

---

# 2026-12-31 — Matplotlib: Bar Charts, Histograms and Box Plots

## Work Completed

### Vertical and Horizontal Bar Charts

- Learned that bar charts compare numerical values across distinct categories.
- Created vertical bar charts using `ax.bar(categories, values)`.
- Created horizontal bar charts using `ax.barh(categories, values)`.
- Practised the parameters `color`, `width`, `height`, `edgecolor`, `linewidth`, `alpha` and `label`.
- Clarified the difference between numerical size and bar thickness:
  - For `ax.bar()`, `height` represents the numerical value and `width` controls bar thickness.
  - For `ax.barh()`, `width` represents the numerical value and `height` controls bar thickness.
- Used `ax.grid(True, axis="y")` for horizontal reference lines in vertical bar charts and `axis="x"` for vertical reference lines in horizontal bar charts.
- Used `ax.set_axisbelow(True)` to keep grid lines behind the bars.

### Bar Chart Practical — Programming Language Counts

Used the categories `Python`, `Java`, `JavaScript`, `C++` and `C`, with student counts `[45, 30, 55, 20, 25]`.

- Implemented and reviewed both vertical and horizontal bar charts.
- Identified JavaScript as the highest category (55 students) and C++ as the lowest (20 students).
- Calculated that JavaScript had 25 more students than Java.
- Calculated the total represented count as 175.

### Histograms

- Learned that a histogram groups numerical observations into intervals called bins and displays the frequency in each interval.
- Created histograms using `ax.hist(data, bins=...)`.
- Studied `bins`, `color`, `edgecolor`, `alpha`, `density`, `range` and `label`.
- Distinguished raw frequency (`density=False`, the default) from probability density (`density=True`); for a density histogram, the total bar area is approximately 1, not the sum of bar heights.
- Learned that increasing the bin count creates narrower intervals and usually reveals more detail, while the underlying observations remain unchanged.
- Learned that `ax.hist()` returns `counts`, `bin_edges` and `patches`, which can be used to inspect the numerical histogram rather than estimating values from the picture.
- Practised reading a histogram by identifying the variable, axis meaning, bin intervals, bar frequencies, highest/lowest bins and total frequency.

### Histogram Practical — Student Marks Distribution

Used 20 marks:

```python
marks = [
    35, 42, 45, 48, 51,
    55, 58, 62, 65, 67,
    70, 72, 74, 76, 78,
    81, 84, 87, 90, 95
]
```

With `bins=7`, the observed frequency counts were `[2, 3, 2, 3, 4, 3, 3]`, adding up to 20 observations. The approximate bin edges were 35, 43.57, 52.14, 60.71, 69.29, 77.86, 86.43 and 95.

- Identified the fifth bin (approximately 69.29–77.86) as the bin with the highest frequency (4).
- Identified the first and third bins as the lowest-frequency bins (2 observations each).
- Clarified that X-axis tick labels are not necessarily the actual bin boundaries.
- Clarified that the total frequency equals the number of observations when using the default count-based histogram over the full data range.
- Discussed why a histogram should not be called normal merely because some bins have equal heights; distribution shape must be assessed as a whole.

### Box Plots

- Learned that a box plot (box-and-whisker plot) summarizes numerical data using quartiles, a median, whiskers and potential outliers.
- Studied Q1 (25th percentile), median/Q2 (50th percentile), Q3 (75th percentile) and the middle 50% represented by the box.
- Learned the interquartile range formula: `IQR = Q3 - Q1`.
- Learned the 1.5 × IQR fences:
  - Lower fence = `Q1 - 1.5 * IQR`
  - Upper fence = `Q3 + 1.5 * IQR`
- Clarified that fences are cutoff values, while whisker endpoints are the most extreme actual observations within the fences. Potential outliers are displayed beyond the whiskers; they should be investigated, not automatically deleted.
- Created box plots using `ax.boxplot()` and studied `patch_artist`, `boxprops`, `showmeans`, `showfliers`, `whis` and `widths`.
- Clarified that `showfliers=False` hides outlier markers in the visualization but does not remove observations from the original dataset.
- Compared mean and median and discussed how an extreme high observation can pull the mean upward.

### Box Plot Practical — Student Marks

Used the dataset:

```python
marks = [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 150]
```

Using NumPy's default percentile calculation for this example:

- Q1 = 55
- Median = 70
- Q3 = 85
- IQR = 30
- Lower fence = 10
- Upper fence = 130
- Lower whisker endpoint = 40
- Upper whisker endpoint = 95
- Potential outlier = 150
- Mean = approximately 73.85, which is above the median.

## Review Notes

- A bar chart compares distinct categories; a histogram shows the distribution of numerical observations grouped into bins.
- In vertical bar charts, numerical values are represented by bar height; in horizontal bar charts, numerical values are represented by bar width.
- For a histogram, inspect `counts` and `bin_edges` when exact frequency and interval boundaries matter.
- A histogram's total frequency is not calculated by summing the bar heights when using `density=True`; density bars are normalized by area.
- Box plot fences are not the same as whisker endpoints.
- A point flagged by the 1.5 × IQR rule is a potential outlier, not automatically a bad record.
- `ax.set_title(...)` must be called as a method; do not overwrite `ax.set_title` with a string.

## Next Session

- Compare multiple box plots to understand differences between groups.
- Continue with additional Matplotlib customization and multiple Axes.
- Then move to Seaborn and statistical visualization.

---

## Documentation Policy

- Record meaningful learning sessions.
- Include topics, implementations, challenges and improvements.
- Use actual session dates for future entries.
- Do not invent dates for reconstructed historical work.
- Keep this log focused on Python learning.
