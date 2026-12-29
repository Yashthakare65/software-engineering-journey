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

```python
# Include numerical and categorical column summaries
df.describe(include="all")

# Summarize one specific column
df["Marks"].describe()
```

For numerical columns, `describe()` includes count, mean, standard deviation, minimum, quartiles and maximum. For categorical columns, `include="all"` can show count, unique values, most frequent value (`top`) and its frequency (`freq`).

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

```python
# Remove rows only when all values in the row are missing
df.dropna(how="all")

# Check only the specified column for missing values
df.dropna(subset=["Marks"])

# Remove rows missing either required field
df.dropna(subset=["Comment", "Label"])
```

- `how="any"` is the default: drop a row if any checked value is missing.
- `how="all"`: drop a row only if all checked values are missing.
- `subset=[...]`: restrict the missing-value check to selected columns.
- Use `subset` when only certain fields are essential for the analysis. For example, marks analysis may require `Marks` but not `City`.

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

```python
# Include rows where the grouping column is missing
df.groupby("Platform", dropna=False)["Comment"].count()
```

By default, `groupby()` excludes rows whose group key is missing (`NaN`). Use `dropna=False` to include a missing-value group in the result.

Remember:

- `groupby("Column")["Value"].count()` counts non-missing values in the selected Series for each group.
- `groupby("Column").size()` counts rows in each group, including rows where other columns contain missing values.
- `dropna=False` controls whether missing group keys are included.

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

## 14. Combining DataFrames

### concat() — concatenate DataFrames

`pd.concat()` combines DataFrames along rows or columns.

#### Vertical concatenation (`axis=0`)

```python
all_employees = pd.concat(
    [employees_1, employees_2],
    axis=0,
    ignore_index=True
)
```

- `axis=0` stacks DataFrames vertically (adds rows).
- `ignore_index=True` creates a new sequential index for the combined result.
- Without `ignore_index=True`, the original index labels are retained and may be duplicated.

#### Horizontal concatenation (`axis=1`)

```python
combined = pd.concat(
    [employee_names, employee_salaries],
    axis=1
)
```

- `axis=1` combines DataFrames side by side (adds columns).
- Rows are aligned using their index labels.
- If indexes do not match, missing values (`NaN`) can appear in the result.

### merge() — combine using common key columns

`pd.merge()` combines records using matching values in one or more key columns. It is similar to SQL JOIN.

```python
result = pd.merge(
    employees,
    departments,
    on="DepartmentID",
    how="inner"
)
```

The `on` parameter specifies the shared key column.

#### Types of merge

```python
# Keep only matching keys
pd.merge(employees, departments, on="DepartmentID", how="inner")

# Keep every row from the left DataFrame
pd.merge(employees, departments, on="DepartmentID", how="left")

# Keep every row from the right DataFrame
pd.merge(employees, departments, on="DepartmentID", how="right")

# Keep all keys from both DataFrames
pd.merge(employees, departments, on="DepartmentID", how="outer")
```

| `how` value | Behaviour                                  |
| ----------- | ------------------------------------------ |
| `"inner"`   | Keep only matching key values              |
| `"left"`    | Keep all left rows and matching right rows |
| `"right"`   | Keep all right rows and matching left rows |
| `"outer"`   | Keep all rows/keys from both DataFrames    |

Unmatched fields are represented by missing values (`NaN`).

When key columns have different names:

```python
pd.merge(
    employees,
    departments,
    left_on="DepartmentID",
    right_on="ID",
    how="inner"
)
```

### join() — combine primarily using indexes

`DataFrame.join()` is convenient when the DataFrames use matching index labels.

```python
employee_names = employee_names.set_index("EmployeeID")
employee_salaries = employee_salaries.set_index("EmployeeID")

employee_info = employee_names.join(employee_salaries)
```

- By default, `join()` performs a left join using the index.
- The `how` parameter can select `"left"`, `"right"`, `"inner"` or `"outer"`.

```python
employee_info = employee_names.join(
    employee_salaries,
    how="outer"
)
```

### concat() vs merge() vs join()

| Method     | Main purpose                    | Typical alignment              |
| ---------- | ------------------------------- | ------------------------------ |
| `concat()` | Stack or combine DataFrames     | Selected axis and index labels |
| `merge()`  | Combine related records         | Common key columns             |
| `join()`   | Combine DataFrames conveniently | Index labels by default        |

**Remember:** `merge()` is the closest equivalent to a relational SQL JOIN. `concat()` is for concatenating/alignment, not a substitute for a key-based relational join.

---

## 15. Duplicate Detection and Removal

Duplicate rows or repeated identifiers can occur in real-world datasets.

### Detect duplicate rows with duplicated()

```python
customers.duplicated()
```

Returns a Boolean Series. By default, the first occurrence is marked `False`; later duplicate occurrences are marked `True`.

```python
# Display completely duplicated rows
customers[customers.duplicated()]

# Count completely duplicated rows
customers.duplicated().sum()
```

### Detect duplicates using selected columns

```python
# Check duplicates using CustomerID only
customers.duplicated(subset=["CustomerID"])

# Check duplicates using a combination of columns
customers.duplicated(subset=["Name", "City"])
```

### Remove duplicates with drop_duplicates()

```python
# Remove completely duplicated rows
cleaned_customers = customers.drop_duplicates()

# Remove duplicate CustomerID values, keeping the first record
cleaned_customers = customers.drop_duplicates(
    subset=["CustomerID"],
    keep="first"
)
```

### Control which occurrence is retained

| `keep` value | Behaviour                                    |
| ------------ | -------------------------------------------- |
| `"first"`    | Keep the first occurrence (default)          |
| `"last"`     | Keep the last occurrence                     |
| `False`      | Remove every occurrence of duplicated values |

```python
# Keep the last record for each CustomerID
customers.drop_duplicates(
    subset=["CustomerID"],
    keep="last"
)

# Remove every row whose CustomerID is duplicated
customers.drop_duplicates(
    subset=["CustomerID"],
    keep=False
)
```

**Important data-quality note:** If an identifier such as `CustomerID` is meant to be unique, check duplicates using that key. However, do not automatically delete conflicting records without investigation. They may contain updated or inconsistent information that needs reconciliation.

**Cleaning order matters:** If records should be considered duplicates after text normalization, normalize the comparison fields before calling `duplicated()` or `drop_duplicates()`. For example, `"  You are stupid! "` and `"You are stupid!"` are different strings before trimming whitespace, but become identical after `.str.strip()`. Case normalization can reveal additional matches too. Decide which fields define a duplicate for the dataset; do not remove records automatically when repeated observations may be legitimate.

Example:

```python
# Normalize fields used to identify duplicate comments
comments["Comment"] = (
    comments["Comment"].str.strip().str.lower()
)
comments["Label"] = comments["Label"].str.strip().str.lower()

# Then detect and remove duplicates using the chosen key fields
comments.duplicated(subset=["Comment", "Label"]).sum()

comments = comments.drop_duplicates(
    subset=["Comment", "Label"],
    keep="first"
)
```

---

## 16. String Operations with .str

The `.str` accessor applies string operations to values across a Pandas Series.

Example:

```python
users = pd.DataFrame({
    "Name": [" yash ", "PRIYA", "Amit ", " sneha "],
    "City": ["amravati", "NAGPUR", "pune", "MUMBAI"]
})
```

### Change letter case

```python
users["Name"].str.lower()       # Lowercase
users["Name"].str.upper()       # Uppercase
users["Name"].str.title()       # Title Case
users["Name"].str.capitalize()  # First character uppercase
```

### Remove whitespace

```python
users["Name"] = users["Name"].str.strip()   # Both ends
users["Name"].str.lstrip()                  # Leading whitespace
users["Name"].str.rstrip()                  # Trailing whitespace
```

### Replace text

```python
users["City"] = users["City"].str.replace(
    "amravati",
    "Amravati",
    case=False
)
```

### Search within strings

```python
# Boolean Series: does each name contain "ya"?
users["Name"].str.contains("ya", case=False)

# Filter complete rows whose names contain "ya"
users[users["Name"].str.contains("ya", case=False)]
```

### Check the beginning or end of strings

```python
users["Name"].str.startswith("S")
users["Name"].str.endswith("a")
```

Filter matching rows:

```python
users[users["Name"].str.startswith("S")]
```

### String length

```python
users["Name"].str.len()
```

**NLP reminder:** Normalizing whitespace and case can be useful, but do not automatically remove punctuation, emojis, repeated characters or other text signals from toxicity-detection data. Their usefulness depends on the task and model.

---

## 17. Reading and Writing Files

Pandas can load data from files into DataFrames and export DataFrames back to files.

### CSV files

CSV (Comma-Separated Values) is a plain-text format commonly used for tabular datasets.

#### Read and write

```python
df = pd.read_csv("employees.csv")

df.to_csv("employees_output.csv", index=False)
```

`index=False` prevents the DataFrame row index from being written as an extra column.

#### Useful read_csv() parameters

```python
# Load only selected columns
df = pd.read_csv(
    "employees.csv",
    usecols=["Name", "Salary"]
)

# Use a column as the DataFrame index
df = pd.read_csv(
    "employees.csv",
    index_col="EmployeeID"
)

# Read a limited number of rows
df = pd.read_csv("employees.csv", nrows=10)

# Use a different delimiter
df = pd.read_csv("employees.csv", sep=";")

# Treat selected markers as missing values
df = pd.read_csv(
    "employees.csv",
    na_values=["Unknown", "NA", "-"]
)
```

### Excel files

For `.xlsx` files, Pandas commonly uses the `openpyxl` engine.

Install it when needed:

```bash
pip install openpyxl
```

#### Read and write Excel

```python
df = pd.read_excel("employees.xlsx")

# Read a specific worksheet
df = pd.read_excel(
    "company.xlsx",
    sheet_name="Employees"
)

# Read selected columns
df = pd.read_excel(
    "employees.xlsx",
    usecols=["Name", "Salary"]
)

# Export a DataFrame
df.to_excel(
    "employees_output.xlsx",
    sheet_name="Employees",
    index=False
)
```

#### Write multiple DataFrames to one workbook

```python
with pd.ExcelWriter("company.xlsx") as writer:
    employees.to_excel(
        writer,
        sheet_name="Employees",
        index=False
    )

    departments.to_excel(
        writer,
        sheet_name="Departments",
        index=False
    )
```

The `with` block ensures the writer is closed and the workbook is saved after writing.

### JSON files

JSON (JavaScript Object Notation) can represent structured records and nested data.

#### Read and write JSON

```python
df = pd.read_json(
    "employees.json",
    orient="records"
)

df.to_json(
    "employees_output.json",
    orient="records",
    indent=4
)
```

With `orient="records"`, each DataFrame row becomes a JSON object in an array.

Example:

```json
[
  { "Name": "Rahul", "Salary": 45000 },
  { "Name": "Priya", "Salary": 38000 }
]
```

### Format comparison

| Format | Read              | Write           | Typical use                     |
| ------ | ----------------- | --------------- | ------------------------------- |
| CSV    | `pd.read_csv()`   | `df.to_csv()`   | Tabular datasets and ML data    |
| Excel  | `pd.read_excel()` | `df.to_excel()` | Workbooks and reports           |
| JSON   | `pd.read_json()`  | `df.to_json()`  | Structured records and API data |

### Validate a file round trip

```python
# Compare dimensions
print(original_df.shape)
print(loaded_df.shape)

# Compare values, labels and corresponding data types
print(original_df.equals(loaded_df))
```

Matching shapes alone do not guarantee identical data.

---

## 18. Common Pandas Reminders

- `df["Name"]` returns a Series; `df[["Name"]]` returns a DataFrame.
- `loc[]` uses labels; `iloc[]` uses integer positions.
- `loc[]` slicing includes the ending label; `iloc[]` slicing excludes the ending position.
- Use `&`, `|` and `~` for Boolean Series operations, with parentheses around each condition.
- `info()` prints information and returns `None`.
- `sort_values()` returns a new DataFrame unless assigned or used with `inplace=True`.
- `drop()` also returns a new DataFrame by default.
- `.size()` counts rows; `.count()` counts non-missing values.
- `groupby()` creates groups for analysis; an aggregation such as `mean()` or `agg()` computes the result.
- `concat()` combines DataFrames along rows (`axis=0`) or columns (`axis=1`).
- `merge()` combines DataFrames using common keys; `how` controls the join type.
- `join()` combines DataFrames using index labels by default.
- Use `duplicated(subset=[...])` to check duplicates based on selected columns.
- `drop_duplicates(keep="last")` keeps the last occurrence; `keep=False` removes all occurrences of duplicated values.
- Use `.str` for vectorized string operations on a Series.
- `to_csv()` and `to_excel()` include the index by default; use `index=False` to exclude it.
- `usecols` selects columns while reading; `index_col` sets the index while reading.
- `ExcelWriter` allows multiple DataFrames to be saved in separate worksheets.
- `orient="records"` represents DataFrame rows as JSON objects.
- Matching DataFrame shapes do not guarantee identical data; use `DataFrame.equals()` for comparison.

---

## 19. Pandas Foundation Status

Core Pandas foundation completed:

- Series and DataFrames.
- Inspection, indexing, selection and filtering.
- Updating, sorting and index management.
- Missing-value detection, filling and row removal.
- Grouping, aggregation and transformations.
- Combining DataFrames.
- Duplicate detection and removal.
- String operations and text normalization.
- CSV, Excel and JSON file handling.
- Practical dataset cleaning, analysis and export.

Continue adding advanced Pandas topics to this reference when they are studied.

---

## 20 — Practical Dataset Cleaning Workflow

```python
import pandas as pd

# 1. Load the dataset
df = pd.read_csv("comments.csv")

# 2. Inspect its structure and quality
print(df.shape)
print(df.dtypes)
print(df.isnull().sum())
print(df.describe(include="all"))

# 3. Remove records missing essential fields
df = df.dropna(subset=["Comment", "Label"])

# 4. Normalize text before checking text-based duplicates
df["Comment"] = df["Comment"].str.strip().str.lower()
df["Label"] = df["Label"].str.strip().str.lower()
df["Platform"] = df["Platform"].str.strip().str.lower()

# 5. Remove duplicates using the selected duplicate definition
df = df.drop_duplicates(
    subset=["Comment", "Label"],
    keep="first"
)

# 6. Analyse label and platform distributions
print(df.groupby("Label")["Comment"].count())
print(df.groupby("Platform", dropna=False)["Comment"].count())

# 7. Export the cleaned dataset
df.to_csv("cleaned_comments.csv", index=False)
```

**Workflow reminders:**

1. Inspect the data before modifying it.
2. Decide which columns are essential and handle missing values accordingly.
3. Normalize fields used for duplicate comparison before duplicate detection when normalization affects equality.
4. Choose duplicate keys based on the meaning of the dataset; repeated comments are not automatically invalid observations.
5. Analyse the cleaned data and verify the results.
6. Export the result without an unintended index column.

This is a general workflow, not a universal recipe. The cleaning sequence and duplicate policy should be chosen according to the dataset and ML task.

---
