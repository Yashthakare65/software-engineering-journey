# Pandas Cheatsheet

**Quick Reference — Fundamentals and DataFrame Operations**

A practical reference for the Pandas concepts covered so far. Keep Pandas-specific material separate from the core Python language cheatsheet.

---

## 1. Import Pandas

```python
import pandas as pd
```

`pd` is the conventional alias for Pandas.

---

## 2. Core Data Structures

### Series — one-dimensional

A Series stores values with an associated index.

```python
marks = pd.Series([85, 92, 76])
print(marks)

# Custom index labels
marks = pd.Series(
    [85, 92, 76],
    index=["Rahul", "Priya", "Amit"]
)
print(marks["Priya"])  # 92
```

### DataFrame — two-dimensional

A DataFrame is a table with labeled rows and columns.

```python
data = {
    "Name": ["Rahul", "Priya", "Amit"],
    "Age": [21, 20, 22],
    "Marks": [85, 92, 76]
}

df = pd.DataFrame(data)
print(df)
```

Dictionary keys become column labels; list values become column data. Without an explicit index, Pandas creates a default integer index.

---

## 3. Index and Labels

- **Row index:** labels identifying rows.
- **Column labels:** column names.
- Default row labels are usually `0, 1, 2, ...`.

```python
df = pd.DataFrame(
    {"Name": ["Rahul", "Priya"], "Marks": [85, 92]},
    index=["S101", "S102"]
)

df.index       # Row labels
df.columns     # Column labels

# Replace row labels
df.index = ["Student-1", "Student-2"]
```

---

## 4. Inspecting a DataFrame

```python
df.head()        # First 5 rows
df.head(3)       # First 3 rows
df.tail()        # Last 5 rows
df.shape         # (number_of_rows, number_of_columns)
df.columns       # Column labels
df.index         # Row labels
df.dtypes        # Data type of each column
df.info()        # Structure, data types and non-null counts
df.describe()    # Descriptive statistics for numeric columns by default
```

**Remember:** `info()` prints its report and returns `None`. Use `df.info()`, not `print(df.info())`.

---

## 5. Selecting Columns

```python
df["Name"]              # One column -> Series
df[["Name"]]            # One column -> DataFrame
df[["Name", "Marks"]]  # Multiple columns -> DataFrame
```

Double brackets pass a list of column labels, so the result remains a DataFrame.

---

## 6. Selecting Rows and Cells: loc vs iloc

### loc — label-based selection

General pattern: `df.loc[row_label, column_label]`

```python
df.loc[2]                         # Row with index label 2
df.loc[2, "Name"]                 # One cell
df.loc[2, ["Name", "Marks"]]      # Selected columns from one row
df.loc[1:3]                       # Labels 1 through 3 (end included)
```

### iloc — integer-position-based selection

General pattern: `df.iloc[row_position, column_position]`

```python
df.iloc[2]             # Third row
df.iloc[2, 1]          # Third row, second column
df.iloc[2, [0, 2]]     # Third row, first and third columns
df.iloc[1:4]           # Positions 1, 2 and 3 (end excluded)
```

| Method   | Uses              | Slice endpoint |
| -------- | ----------------- | -------------- |
| `loc[]`  | Row/column labels | Included       |
| `iloc[]` | Integer positions | Excluded       |

With a default index, label `2` and position `2` may refer to the same row, but the selection rules differ.

---

## 7. Conditional Filtering

A comparison creates a Boolean Series:

```python
df["Marks"] > 80
```

Use it to filter rows:

```python
df[df["Marks"] > 80]
df[df["Marks"] >= 85]
df[df["City"] == "Amravati"]
df[df["Age"] >= 21]
```

### Combine conditions

```python
# AND
df[(df["Age"] >= 21) & (df["Marks"] > 80)]

# OR
df[(df["Marks"] < 80) | (df["City"] == "Mumbai")]

# NOT
df[~(df["Marks"] >= 80)]
```

Use `&` for AND, `|` for OR and `~` for NOT with Boolean Series. Put each condition inside parentheses; do not use Python's scalar `and` / `or` with whole Series.

### Membership with isin()

```python
df[df["City"].isin(["Amravati", "Nagpur"])]
df[~df["City"].isin(["Amravati", "Nagpur"])]  # Exclude those cities
```

---

## 8. Adding, Updating and Removing Columns

### Add a column

```python
df["Result"] = "Pass"
df["Passed"] = df["Marks"] >= 40
```

### Add a column using a condition

```python
df["Result"] = df["Marks"].apply(
    lambda marks: "Pass" if marks >= 40 else "Fail"
)
```

### Update an entire column

```python
df["Marks"] = df["Marks"] + 5
```

### Conditional cell update with loc

```python
# Set marks below 80 to 80
df.loc[df["Marks"] < 80, "Marks"] = 80
```

How it works:

1. `df["Marks"] < 80` creates a True/False condition for every row.
2. `loc[condition, "Marks"]` selects the Marks cells in matching rows.
3. `= 80` assigns 80 to those selected cells.

Update by a meaningful condition rather than assuming a fixed row position:

```python
df.loc[df["Name"] == "Amit", "Marks"] = 95
```

### Remove a column

```python
df.drop(columns=["Age"])                    # Returns a new DataFrame
df.drop(columns=["Age"], inplace=True)      # Modifies df
```

---

## 9. Sorting DataFrames

```python
df.sort_values(by="Marks")  # Ascending by default

df.sort_values(
    by="Marks",
    ascending=False
)

df.sort_values(
    by=["City", "Marks"],
    ascending=[True, False]
)

# Store the sorted result separately
sorted_df = df.sort_values(by="Marks", ascending=False)

# Modify the original
df.sort_values(by="Marks", ascending=False, inplace=True)
```

By default, `sort_values()` returns a new DataFrame. The original is unchanged unless you assign the result or use `inplace=True`.

### Reset the row index

```python
df.reset_index(drop=True, inplace=True)
```

`drop=True` discards the old index rather than adding it as a column. Index management methods will be covered in a later session.

---

## 10. Missing Values

Pandas commonly represents missing numerical values with `NaN`.

### Detect and count

```python
df.isnull()           # True where values are missing
df.isnull().sum()     # Missing-value count per column
df.notnull()          # True where values are present
```

### Remove missing values

```python
df.dropna()               # Drop rows containing at least one missing value
df.dropna(axis=1)         # Drop columns containing missing values
cleaned_df = df.dropna()  # Keep original df unchanged
```

### Fill missing values

```python
df.fillna(0)  # Return a DataFrame with missing values replaced by 0

df["Marks"] = df["Marks"].fillna(df["Marks"].mean())
df["City"] = df["City"].fillna("Unknown")
```

Choose a fill strategy based on what the missing value means. Replacing every missing value with zero is not always appropriate.

---

## 11. Grouping and Aggregation

`groupby()` groups rows that share a value in a column, allowing calculations within each group.

```python
df.groupby("City")["Marks"].mean()  # Average marks by city
df.groupby("City")["Marks"].max()   # Maximum marks by city
df.groupby("City")["Name"].count()  # Non-missing names per city
df.groupby("City").size()           # Number of rows per city

df.groupby("City")["Marks"].agg(["mean", "max", "min", "count"])
```

### Common aggregations

| Method       | Purpose                                   |
| ------------ | ----------------------------------------- |
| `mean()`     | Average                                   |
| `sum()`      | Total                                     |
| `min()`      | Minimum                                   |
| `max()`      | Maximum                                   |
| `count()`    | Non-missing values in the selected Series |
| `size()`     | Number of rows in each group              |
| `agg([...])` | Multiple aggregations                     |

---

## 12. Index Management

### Set a column as the index

```python
# Make EmployeeID the row index
employees = employees.set_index("EmployeeID")

# Retrieve a row using its index label
employees.loc[103]
employees.loc[103, "Salary"]
```

`set_index()` returns a new DataFrame by default. Assign the result or use `inplace=True` to modify the existing DataFrame.

### Reset the index

```python
# Restore the old index as a regular column
employees = employees.reset_index()

# Reset the index and discard old index values
employees = employees.reset_index(drop=True)
```

### Rename columns and index labels

```python
employees = employees.rename(columns={
    "Name": "EmployeeName",
    "Salary": "MonthlySalary"
})

employees = employees.rename(index={
    101: "EMP101",
    102: "EMP102"
})
```

- `rename(columns={...})` renames column labels.
- `rename(index={...})` renames row index labels.
- `rename()` returns a new DataFrame by default.

---

## 13. map(), apply() and transform()

### map() — map individual Series values

Use a dictionary to replace or translate values in a Series:

```python
department_names = {
    "IT": "Information Technology",
    "HR": "Human Resources",
    "Finance": "Finance Department"
}

employees["DepartmentName"] = employees["Department"].map(
    department_names
)
```

A function can also be used:

```python
employees["NameLength"] = employees["Name"].map(len)
```

**Note:** When a dictionary is used, values without a matching key become missing values (`NaN`).

### apply() — apply a custom function

For a Series:

```python
# Calculate a 10% bonus
employees["Bonus"] = employees["Salary"].apply(
    lambda salary: salary * 0.10
)
```

A named function works too:

```python
def calculate_bonus(salary):
    return salary * 0.10

employees["Bonus"] = employees["Salary"].apply(calculate_bonus)
```

For a DataFrame, `apply()` can work along columns or rows:

```python
employees[["Salary"]].apply(lambda column: column.max(), axis=0)
```

- `axis=0`: apply the function to each column.
- `axis=1`: apply the function to each row.

### transform() — return a result aligned with the original rows

A common use is adding a group-level statistic to every row in that group:

```python
employees["DepartmentAverage"] = (
    employees.groupby("Department")["Salary"].transform("mean")
)
```

This places the department's average salary beside every employee in that department.

### groupby().mean() vs groupby().transform("mean")

```python
# One result for each department
employees.groupby("Department")["Salary"].mean()

# One result aligned with each original employee row
employees.groupby("Department")["Salary"].transform("mean")
```

| Operation                     | Result shape                                      |
| ----------------------------- | ------------------------------------------------- |
| `groupby().mean()`            | One result per group                              |
| `groupby().transform("mean")` | Same number of rows as the original selected data |

**Remember:**

- `map()` is designed for mapping values in a Series.
- `apply()` applies a function to Series values or DataFrame rows/columns.
- `transform()` produces transformed results aligned to the original index, making it useful for adding group-level features without reducing the dataset.

---

## 14. Common Pandas Reminders

- `df["Name"]` returns a Series; `df[["Name"]]` returns a DataFrame.
- `loc[]` uses labels; `iloc[]` uses integer positions.
- `loc[]` slicing includes the ending label; `iloc[]` slicing excludes the ending position.
- Use `&`, `|` and `~` for Boolean Series operations, with parentheses around each condition.
- `info()` prints information and returns `None`.
- `sort_values()` returns a new DataFrame unless assigned or used with `inplace=True`.
- `drop()` also returns a new DataFrame by default.
- `.size()` counts rows; `.count()` counts non-missing values.
- `groupby()` creates groups for analysis; an aggregation such as `mean()` or `agg()` computes the result.

---

## 15. Remaining Pandas Topics

Not covered yet — add notes as these topics are learned:

- Removing missing rows with `dropna()` in a practical exercise.
- Descriptive statistics with `describe()`.
- Combining DataFrames: `concat()`, `merge()` and `join()`.
- Duplicate detection and removal: `duplicated()` and `drop_duplicates()`.
- String operations using `.str`.
- Reading and writing CSV, Excel and JSON files.
- Practical end-to-end dataset cleaning and analysis.
