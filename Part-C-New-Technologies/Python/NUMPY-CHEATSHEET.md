# NumPy Cheat Sheet

**Quick Reference | Python Numerical Computing**

NumPy is a third-party Python library for numerical computing. Its core data structure is the multidimensional `ndarray`.

## 1. Import NumPy

```python
import numpy as np
```

## 2. Creating Arrays

```python
arr = np.array([10, 20, 30])
matrix = np.array([[1, 2, 3], [4, 5, 6]])

np.zeros(5)
np.zeros((2, 3))
np.ones((2, 3))
np.arange(1, 11)         # Stop is excluded
np.arange(2, 11, 2)      # Start, stop, step
np.linspace(0, 10, 5)    # 5 evenly spaced values
```

## 3. Array Properties

```python
arr.ndim       # Number of dimensions
arr.shape      # Shape, e.g. (2, 3)
arr.size       # Total number of elements
arr.dtype      # Element data type
```

- `(4,)`: 1D array with 4 elements.
- `(2, 3)`: 2 rows and 3 columns.
- `(2, 2, 2)`: 2 matrices, each with 2 rows and 2 columns.

## 4. Data Types and Conversion

```python
arr = np.array([10, 20, 30], dtype=np.float32)
arr.dtype

float_arr = arr.astype(np.float64)
int_arr = float_arr.astype(np.int32)
```

Common types: `np.int32`, `np.int64`, `np.float32`, `np.float64`, `np.bool_`.

`astype()` returns a converted array; it does not modify the original. Converting floats to integers truncates the fractional part. NumPy generally promotes mixed numeric values to a common dtype.

## 5. Indexing and Slicing

```python
arr = np.array([10, 20, 30, 40, 50])
arr[0]       # First element
arr[-1]      # Last element
arr[1:4]     # Index 1 through 3
arr[::2]     # Every second element

matrix = np.array([[10, 20, 30], [40, 50, 60], [70, 80, 90]])
matrix[1, 2]   # Row 1, column 2 -> 60
matrix[0, :]   # First row
matrix[:, 1]   # Second column
```

Prefer `matrix[row, column]` for direct NumPy multidimensional indexing.

## 6. Reshaping

```python
arr = np.arange(1, 13)
matrix = arr.reshape(3, 4)
matrix2 = arr.reshape(2, 6)
matrix3 = arr.reshape(3, -1)  # Infer missing dimension
```

The total number of elements must remain unchanged. Only one dimension can be inferred with `-1`.

## 7. Vectorized Operations

```python
arr = np.array([10, 20, 30])
arr + 5
arr - 2
arr * 3
arr / 2
arr ** 2

a = np.array([10, 20, 30])
b = np.array([1, 2, 3])
a + b
a * b
```

Operations are applied element-wise without writing an explicit Python loop.

## 8. Broadcasting

```python
matrix = np.array([[10, 20, 30], [40, 50, 60]])
bonus = np.array([1, 2, 3])
matrix + bonus
```

Compare dimensions from right to left. Dimensions are compatible when they are equal or one of them is `1`. Missing leading dimensions are treated as `1`. Scalars can also broadcast across arrays.

## 9. Aggregation

```python
arr = np.array([78, 85, 92, 67, 88, 95])
np.sum(arr)
np.mean(arr)
np.max(arr)
np.min(arr)
np.std(arr)
```

### Aggregation Along an Axis

```python
marks = np.array([[78, 85, 92], [67, 88, 95], [90, 76, 84]])
np.mean(marks, axis=0)  # One mean per column
np.mean(marks, axis=1)  # One mean per row
np.sum(marks, axis=0)
np.sum(marks, axis=1)
```

For a 2D array, `axis=0` aggregates down rows, leaving one result per column. `axis=1` aggregates across columns, leaving one result per row.

## 10. Copy vs View

```python
arr = np.array([10, 20, 30, 40])
copied = arr.copy()
viewed = arr.view()

copied[0] = 999  # Does not change arr
viewed[1] = 888  # Also changes arr

np.shares_memory(arr, viewed)  # True
np.shares_memory(arr, copied)  # False
```

- `copy()` creates independent data.
- `view()` creates a new array object sharing underlying data.
- Basic slicing generally returns a view.
- Advanced indexing (integer-array or Boolean indexing) generally returns a copy.

## 11. Boolean Masking and Filtering

```python
marks = np.array([45, 78, 92, 33, 85, 60])
mask = marks > 70
marks[marks > 70]  # [78, 92, 85]
```

Combined conditions require parentheses:

```python
marks[(marks >= 40) & (marks <= 80)]  # AND
marks[(marks < 40) | (marks > 90)]    # OR
marks[~(marks >= 40)]                 # NOT
```

Use `&`, `|` and `~` for element-wise Boolean operations, not Python's `and`, `or` and `not`.

## 12. Conditional Selection with np.where()

```python
marks = np.array([45, 78, 32, 90, 25, 60])
status = np.where(marks >= 40, "Pass", "Fail")
updated = np.where(marks < 40, marks + 5, marks)
```

Syntax: `np.where(condition, value_if_true, value_if_false)`. If 40 is a passing mark, use `marks >= 40`.

## 13. Common Reminders

| Need                               | Use                           |
| ---------------------------------- | ----------------------------- |
| Create an array                    | `np.array()`                  |
| Generate a stepped range           | `np.arange()`                 |
| Generate evenly spaced values      | `np.linspace()`               |
| Inspect dimensions / shape / dtype | `.ndim` / `.shape` / `.dtype` |
| Convert dtype                      | `.astype()`                   |
| Reshape                            | `.reshape()`                  |
| Aggregate                          | `np.sum()`, `np.mean()`       |
| Filter by condition                | Boolean mask                  |
| Conditional values                 | `np.where()`                  |
| Independent data                   | `.copy()`                     |
| Shared underlying data             | `.view()`                     |

---

**Scope note:** This sheet records NumPy concepts covered so far. Add sorting, concatenation, splitting, random number generation and linear algebra when studied.
