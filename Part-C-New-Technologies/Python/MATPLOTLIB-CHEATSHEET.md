# Matplotlib Cheatsheet

A practical quick reference for creating, customizing and interpreting Matplotlib visualizations. It covers Figure/Axes fundamentals, line plots, scatter plots, bar charts, histograms and box plots.

## 1. Installation and Import

Install Matplotlib:

```bash
pip install matplotlib
```

Import pyplot using its conventional alias:

```python
import matplotlib.pyplot as plt
```

`pyplot` provides a convenient interface for creating Figures, displaying plots and managing plotting state.

## 2. Figure and Axes

- **Figure (`fig`):** the complete canvas that contains one or more plots.
- **Axes (`ax`):** the actual plotting area containing the data, title, axis labels, ticks and grid.

Create a Figure and one Axes:

```python
fig, ax = plt.subplots()
```

### Figure size

```python
fig, ax = plt.subplots(figsize=(8, 4))
```

`figsize` accepts `(width, height)` in **inches**.

```python
fig, ax = plt.subplots(figsize=(10, 6))  # Wider than tall
fig, ax = plt.subplots(figsize=(6, 6))   # Square Figure
```

The pixel dimensions also depend on DPI (dots per inch):

```text
pixel width  = figure width in inches  × DPI
pixel height = figure height in inches × DPI
```

For example, an 8 × 4 inch Figure at 100 DPI corresponds to 800 × 400 pixels.

## 3. Basic Plotting Workflow

```python
fig, ax = plt.subplots(figsize=(8, 4))

# Create a plot using an Axes method
# Customize title, labels, grid and legend

plt.tight_layout()
plt.show()
```

- Use `plt.subplots()` to create the Figure and Axes.
- Use `ax` methods such as `plot()` and `scatter()` to create and customize the visualization.
- Use `plt.tight_layout()` to reduce overlap or clipping of plot elements.
- Use `plt.show()` to display the plot, especially in a normal Python script.

## 4. Line Plot — `ax.plot()`

A line plot displays data points and connects them with line segments. It is useful for showing changes or trends across an ordered sequence, such as time.

### Syntax

```python
ax.plot(x_values, y_values)
```

The X and Y sequences must contain corresponding values and normally have the same length.

```python
import matplotlib.pyplot as plt

days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
sales = [120, 150, 100, 180, 200]

fig, ax = plt.subplots(figsize=(8, 4))

ax.plot(
    days,
    sales,
    color="blue",
    linestyle="-",
    linewidth=2,
    marker="o",
    markersize=8,
    label="Weekly Sales"
)

ax.set_title("Weekly Sales Report")
ax.set_xlabel("Days")
ax.set_ylabel("Sales")
ax.grid(True, alpha=0.3)
ax.legend()

plt.tight_layout()
plt.show()
```

### Common `plot()` parameters

| Parameter         | Purpose                      | Example                 |
| ----------------- | ---------------------------- | ----------------------- |
| `color`           | Line color                   | `color="blue"`          |
| `linestyle`       | Line pattern                 | `linestyle="--"`        |
| `linewidth`       | Line thickness in points     | `linewidth=2`           |
| `marker`          | Data-point symbol            | `marker="o"`            |
| `markersize`      | Marker linear size in points | `markersize=8`          |
| `markerfacecolor` | Marker fill color            | `markerfacecolor="red"` |
| `label`           | Name displayed in the legend | `label="Sales"`         |

Common line styles:

| Value  | Appearance |
| ------ | ---------- |
| `"-"`  | Solid      |
| `"--"` | Dashed     |
| `":"`  | Dotted     |
| `"-."` | Dash-dot   |

Common marker symbols:

| Value | Shape    |
| ----- | -------- |
| `"o"` | Circle   |
| `"s"` | Square   |
| `"^"` | Triangle |
| `"D"` | Diamond  |
| `"*"` | Star     |
| `"x"` | Cross    |
| `"+"` | Plus     |

Use `linestyle="None"` when you want to display markers without connecting lines.

## 5. Scatter Plot — `ax.scatter()`

A scatter plot displays individual observations as points without connecting them by lines. It is useful for exploring the relationship between two numerical variables.

### Syntax

```python
ax.scatter(x_values, y_values)
```

Each X value is paired with the Y value at the same position.

```python
import matplotlib.pyplot as plt

study_hours = [1, 2, 3, 4, 5, 6, 7, 8]
exam_marks = [35, 42, 55, 48, 78, 85, 75, 92]

fig, ax = plt.subplots(figsize=(9, 5))

ax.scatter(
    study_hours,
    exam_marks,
    s=100,
    color="blue",
    marker="o",
    alpha=0.7,
    edgecolors="black",
    linewidths=1,
    label="Students"
)

ax.set_title("Study Hours vs Exam Marks")
ax.set_xlabel("Study Hours")
ax.set_ylabel("Exam Marks")
ax.grid(True, alpha=0.3)
ax.legend()

plt.tight_layout()
plt.show()
```

### Common `scatter()` parameters

| Parameter    | Purpose                             | Example              |
| ------------ | ----------------------------------- | -------------------- |
| `s`          | Marker area in points squared (pt²) | `s=100`              |
| `color`      | Marker fill color                   | `color="blue"`       |
| `marker`     | Marker shape                        | `marker="o"`         |
| `alpha`      | Marker opacity/transparency         | `alpha=0.7`          |
| `edgecolors` | Marker border color                 | `edgecolors="black"` |
| `linewidths` | Marker border thickness             | `linewidths=1`       |
| `label`      | Name displayed in the legend        | `label="Students"`   |

You can provide an array of `s` values to give different observations different marker areas. This is useful for bubble-style scatter plots. In practice, scale the values to sensible marker sizes rather than passing large raw measurements directly.

## 6. `markersize` vs Scatter `s`

These parameters both affect marker size, but they use different measurements.

| Parameter    | Used with      | Measurement                         |
| ------------ | -------------- | ----------------------------------- |
| `markersize` | `ax.plot()`    | Linear marker size in points (pt)   |
| `s`          | `ax.scatter()` | Marker area in points squared (pt²) |

For comparable circular markers, a useful visual approximation is:

```text
s ≈ markersize ** 2
```

Examples of approximate matching sizes:

| `ax.plot()`     | `ax.scatter()` |
| --------------- | -------------- |
| `markersize=5`  | `s=25`         |
| `markersize=10` | `s=100`        |
| `markersize=15` | `s=225`        |
| `markersize=20` | `s=400`        |

This is an approximation for comparable marker shapes, not a universal conversion for all marker styles. Doubling `markersize` approximately doubles marker diameter; quadrupling scatter `s` approximately doubles the diameter of a circular marker.

## 7. Titles, Axis Labels and Text Size

```python
ax.set_title("Weekly Sales Report")
ax.set_xlabel("Days")
ax.set_ylabel("Sales")
```

Set font sizes with `fontsize`:

```python
ax.set_title("Weekly Sales Report", fontsize=16)
ax.set_xlabel("Days", fontsize=12)
ax.set_ylabel("Sales", fontsize=12)
```

## 8. Grid Lines

```python
ax.grid(True)
ax.grid(False)
```

Control grid transparency with `alpha`:

```python
ax.grid(True, alpha=0.3)
```

- `alpha=0`: fully transparent.
- `alpha=0.3`: lightly visible.
- `alpha=0.5`: more visible.
- `alpha=1`: fully opaque.

Control the grid direction with `axis`:

```python
ax.grid(True, axis="x")     # Vertical grid lines
ax.grid(True, axis="y")     # Horizontal grid lines
ax.grid(True, axis="both")  # Both directions
```

You can also style grid lines:

```python
ax.grid(True, alpha=0.3, linestyle="--")
```

## 9. Legends

Assign a label to a plotted series and call `legend()` to display it:

```python
ax.plot(x, y, label="Sales")
ax.legend()
```

The `label` argument alone does not display a legend; `ax.legend()` does that.

Multiple series can each have their own label:

```python
ax.plot(days, sales, label="Sales")
ax.plot(days, expenses, label="Expenses")
ax.legend()
```

## 10. Display and Layout

```python
plt.tight_layout()
plt.show()
```

- `tight_layout()` adjusts spacing to help prevent titles and labels from overlapping or being clipped.
- `show()` displays the completed Figure.

## 11. Line Plot vs Scatter Plot

| Chart        | Main purpose                                          | Example                   |
| ------------ | ----------------------------------------------------- | ------------------------- |
| Line plot    | Show trends or changes across an ordered sequence     | Daily temperature         |
| Scatter plot | Explore relationships between two numerical variables | Study hours vs exam marks |

- `ax.plot(x, y)` connects the points by default.
- `ax.scatter(x, y)` displays individual points without connecting them.

## 12. Interpreting Scatter Plots

Common patterns:

- **Positive relationship:** Y tends to increase as X increases.
- **Negative relationship:** Y tends to decrease as X increases.
- **No clear relationship:** no obvious pattern is visible.
- **Clusters:** groups of observations appear close together.
- **Unusual observations:** points that deviate from the general pattern and may need investigation.

A point that does not follow a general trend is not automatically a statistical outlier. Investigate its context and the size and structure of the dataset before deciding.

### Brief correlation connection

For two numerical Pandas Series, Pearson correlation can be calculated with:

```python
correlation = df["StudyHours"].corr(df["ExamMarks"])
```

A correlation value ranges from `-1` to `+1`:

- Near `+1`: strong positive linear association.
- Near `-1`: strong negative linear association.
- Near `0`: little or no linear association.

Correlation does not prove causation. This is an introductory reminder; statistical analysis will be studied separately.

## 13. Quick Reminders

- `fig, ax = plt.subplots()` creates a Figure and an Axes.
- `figsize=(width, height)` is measured in inches.
- Pixel dimensions depend on DPI.
- `ax.plot()` creates line plots; `ax.scatter()` creates scatter plots.
- `label` names a series; `ax.legend()` displays the legend.
- `alpha` controls opacity: 0 is transparent and 1 is opaque.
- `markersize` is measured in points; scatter `s` is measured in points squared.
- `plt.tight_layout()` helps adjust spacing; `plt.show()` displays the visualization.

---

## 14. Bar Charts — `ax.bar()` and `ax.barh()`

Bar charts compare numerical values across distinct categories.

### Vertical bar chart — `ax.bar()`

```python
languages = ["Python", "Java", "JavaScript", "C++", "C"]
students = [45, 30, 55, 20, 25]

fig, ax = plt.subplots(figsize=(9, 5))

ax.bar(
    languages,
    students,
    color="skyblue",
    width=0.6,
    edgecolor="black",
    linewidth=1,
    alpha=0.8,
    label="Number of Students"
)

ax.set_title("Students Learning Programming Languages")
ax.set_xlabel("Programming Languages")
ax.set_ylabel("Number of Students")
ax.grid(True, axis="y", alpha=0.3)
ax.set_axisbelow(True)
ax.legend()

plt.tight_layout()
plt.show()
```

- First argument (`x`): category positions or category labels.
- Second argument (`height`): numerical values that determine bar heights.
- The category and value sequences need corresponding entries.

### Common `bar()` parameters

| Parameter   | Purpose                             | Example             |
| ----------- | ----------------------------------- | ------------------- |
| `color`     | Bar fill color                      | `color="skyblue"`   |
| `width`     | Bar thickness along the X direction | `width=0.6`         |
| `edgecolor` | Bar border color                    | `edgecolor="black"` |
| `linewidth` | Bar border thickness                | `linewidth=1`       |
| `alpha`     | Bar opacity/transparency            | `alpha=0.8`         |
| `label`     | Name displayed in the legend        | `label="Students"`  |

For the default categorical X positions, the default bar width is `0.8`. `width` changes bar thickness; it does not change the numerical bar height.

### Horizontal bar chart — `ax.barh()`

```python
fig, ax = plt.subplots(figsize=(9, 5))

ax.barh(
    languages,
    students,
    height=0.6,
    color="skyblue",
    edgecolor="black",
    linewidth=1,
    alpha=0.8,
    label="Number of Students"
)

ax.set_title("Students Learning Programming Languages")
ax.set_xlabel("Number of Students")
ax.set_ylabel("Programming Languages")
ax.grid(True, axis="x", alpha=0.3)
ax.set_axisbelow(True)
ax.legend()

plt.tight_layout()
plt.show()
```

- First argument (`y`): category positions or category labels along the Y-axis.
- Second argument (`width`): numerical values that determine how far the bars extend horizontally.
- `height` controls the thickness of horizontal bars.

### `bar()` vs `barh()`

| Method              | Numerical dimension  | Bar thickness |
| ------------------- | -------------------- | ------------- |
| `ax.bar(x, height)` | `height` (vertical)  | `width`       |
| `ax.barh(y, width)` | `width` (horizontal) | `height`      |

### Choosing the grid direction

```python
ax.grid(True, axis="y", alpha=0.3)  # Horizontal grid lines for vertical bars
ax.grid(True, axis="x", alpha=0.3)  # Vertical grid lines for horizontal bars
ax.set_axisbelow(True)              # Put grid behind plotted bars
```

Use `barh()` when horizontal category labels are long or a horizontal layout is easier to read.

## 15. Histograms — `ax.hist()`

A histogram shows the distribution of numerical observations by grouping values into intervals called **bins**. The height of each bar represents the frequency by default.

### Basic syntax and example

```python
marks = [
    35, 42, 45, 48, 51,
    55, 58, 62, 65, 67,
    70, 72, 74, 76, 78,
    81, 84, 87, 90, 95
]

fig, ax = plt.subplots(figsize=(9, 5))

ax.hist(
    marks,
    bins=7,
    color="skyblue",
    edgecolor="black",
    alpha=0.8,
    label="Student Marks"
)

ax.set_title("Distribution of Student Marks")
ax.set_xlabel("Marks")
ax.set_ylabel("Frequency")
ax.grid(True, axis="y", alpha=0.3)
ax.set_axisbelow(True)
ax.legend()

plt.tight_layout()
plt.show()
```

### Important `hist()` parameters

| Parameter   | Purpose                                              | Example                 |
| ----------- | ---------------------------------------------------- | ----------------------- |
| `bins`      | Number of intervals, or explicit bin edges           | `bins=7`                |
| `color`     | Bar fill color                                       | `color="skyblue"`       |
| `edgecolor` | Bin boundary color                                   | `edgecolor="black"`     |
| `alpha`     | Bar opacity/transparency                             | `alpha=0.8`             |
| `density`   | Normalize so total histogram area is approximately 1 | `density=True`          |
| `range`     | Restrict the histogram interval                      | `range=(40, 90)`        |
| `label`     | Name displayed in the legend                         | `label="Student Marks"` |

### Understanding bins

- A bin is an interval that collects numerical observations within its boundaries.
- `bins=7` asks Matplotlib to create seven bins across the selected range.
- With an integer bin count, Matplotlib normally divides the selected data range into equal-width intervals.
- More bins create narrower intervals and can reveal more detail; too many bins can make a distribution look noisy. Too few can hide patterns.
- The X-axis tick labels are not necessarily the exact bin boundaries. Inspect `bin_edges` when exact boundaries matter.
- Histogram bars normally touch because adjacent bins represent adjacent numerical intervals.

### Frequency vs density

```python
ax.hist(marks, bins=7, density=False)  # Default: frequency/counts
ax.hist(marks, bins=7, density=True)   # Probability density
```

- With `density=False`, the Y-axis shows the number of observations in each bin.
- With `density=True`, the histogram is normalized so the total **area** of its bars is approximately 1. The bar heights are density values, not bin probabilities or raw counts.
- With a density histogram, the probability represented by a bin corresponds to its area (height × bin width).

### Restricting the range

```python
ax.hist(marks, bins=7, range=(40, 90))
```

`range` sets the interval included in the histogram. Observations outside the selected range do not contribute to its bins.

### Inspect histogram values programmatically

`ax.hist()` returns three objects: counts, bin edges and the bar patches.

```python
counts, bin_edges, patches = ax.hist(marks, bins=7)

print("Frequencies:", counts)
print("Bin boundaries:", bin_edges)
print("Total frequency:", counts.sum())
```

For a count-based histogram (`density=False`) covering the full data range, the sum of frequencies equals the number of observations:

```python
len(marks) == counts.sum()
```

If `range` excludes some observations, the histogram total will only include values within that range. With `density=True`, do not add the bar heights to find the observation count.

### Reading a histogram

1. Read the X-axis to identify the numerical variable and bin intervals.
2. Read the Y-axis to determine whether it shows frequency or density.
3. Find the tallest and shortest bins to identify where observations are most and least concentrated.
4. Examine the overall shape for symmetry, skewness, multiple peaks or gaps.
5. Use `counts` and `bin_edges` when exact values are needed.

Common distribution descriptions include approximately symmetric/bell-shaped, right-skewed, left-skewed and bimodal (two prominent peaks). A histogram's appearance alone does not establish the cause of a pattern or prove that the data follows a theoretical distribution.

## 16. Box Plots — `ax.boxplot()`

A box plot (box-and-whisker plot) summarizes numerical data using quartiles, a median, whiskers and potential outliers. It is useful for understanding spread and comparing distributions.

### Basic syntax and example

```python
marks = [40, 45, 50, 55, 60, 65, 70,
         75, 80, 85, 90, 95, 150]

fig, ax = plt.subplots(figsize=(8, 5))

ax.boxplot(
    marks,
    patch_artist=True,
    boxprops={"facecolor": "skyblue"},
    showmeans=True,
    showfliers=True,
    whis=1.5,
    widths=0.5
)

ax.set_title("Distribution of Student Marks")
ax.set_ylabel("Marks")
ax.grid(True, axis="y", alpha=0.3)
ax.set_axisbelow(True)

plt.tight_layout()
plt.show()
```

### Five-number summary and box components

- **Minimum and maximum:** the lowest and highest observed values in the dataset. In a box plot with outliers, these are not necessarily the whisker endpoints.
- **Q1 (25th percentile):** the first quartile.
- **Median / Q2 (50th percentile):** the middle value.
- **Q3 (75th percentile):** the third quartile.
- **Box:** extends from Q1 to Q3 and contains the middle 50% of observations.
- **Median line:** the line inside the box marks Q2.
- **Whiskers:** extend to the most extreme actual observations within the selected whisker limits.
- **Fliers:** observations plotted separately beyond the whiskers; these are potential outliers to investigate.

### Interquartile range (IQR)

```text
IQR = Q3 - Q1
```

IQR measures the spread of the middle 50% of the observations and is relatively resistant to extreme values.

### The 1.5 × IQR rule

```text
Lower fence = Q1 - 1.5 * IQR
Upper fence = Q3 + 1.5 * IQR
```

Values below the lower fence or above the upper fence are flagged as potential outliers by this rule.

**Fences are not whisker endpoints.** Whiskers end at the most extreme actual observations that still fall within the fences. A flagged point is not automatically an incorrect record; investigate its context before deciding what to do.

### Box plot parameters

| Parameter      | Purpose                                         | Example                             |
| -------------- | ----------------------------------------------- | ----------------------------------- |
| `patch_artist` | Allows the box patch to be filled               | `patch_artist=True`                 |
| `boxprops`     | Styles the box, including its fill              | `boxprops={"facecolor": "skyblue"}` |
| `showmeans`    | Displays the arithmetic mean marker             | `showmeans=True`                    |
| `showfliers`   | Displays observations beyond the whiskers       | `showfliers=True`                   |
| `whis`         | Controls the whisker rule; default is 1.5 × IQR | `whis=1.5`                          |
| `widths`       | Controls the visual width of the box            | `widths=0.5`                        |

`showfliers=False` hides the flier markers from the visualization; it does not delete or alter observations in the source data. `widths` affects appearance, not quartiles or IQR.

### Calculate quartiles and IQR with NumPy

```python
import numpy as np

q1 = np.percentile(marks, 25)
median = np.percentile(marks, 50)
q3 = np.percentile(marks, 75)
iqr = q3 - q1
mean = np.mean(marks)

lower_fence = q1 - 1.5 * iqr
upper_fence = q3 + 1.5 * iqr

print("Q1:", q1)
print("Median:", median)
print("Q3:", q3)
print("IQR:", iqr)
print("Mean:", mean)
print("Lower fence:", lower_fence)
print("Upper fence:", upper_fence)
```

For this example (using NumPy's default percentile method):

| Statistic              |               Value |
| ---------------------- | ------------------: |
| Q1                     |                  55 |
| Median                 |                  70 |
| Q3                     |                  85 |
| IQR                    |                  30 |
| Mean                   | Approximately 73.85 |
| Lower fence            |                  10 |
| Upper fence            |                 130 |
| Lower whisker endpoint |                  40 |
| Upper whisker endpoint |                  95 |
| Potential outlier      |                 150 |

Quartile calculations can differ slightly for some datasets depending on the percentile method. Record or specify the method when exact reproducibility matters.

### Mean vs median

- The median is the 50th percentile and is the central line in the box.
- The mean is the arithmetic average and can be affected by extreme values.
- A mean above the median can occur when high observations pull the average upward; interpret this alongside the overall distribution rather than using it as a standalone diagnosis of skewness.

### Multiple box plots

Multiple box plots can be used to compare distributions across groups (for example, marks from different classes). Comparing group medians, IQRs, whisker lengths and potential fliers can reveal differences in central tendency and spread. This topic is next to be practised; the current examples cover a single dataset.

## 17. Choosing a Visualization

| Visualization                   | Main purpose                                                       | Typical data                                 |
| ------------------------------- | ------------------------------------------------------------------ | -------------------------------------------- |
| Line plot (`ax.plot`)           | Show changes or trends across an ordered sequence                  | Time or ordered observations                 |
| Scatter plot (`ax.scatter`)     | Explore relationships between two numerical variables              | Paired numerical observations                |
| Bar chart (`ax.bar`, `ax.barh`) | Compare values across categories                                   | Categories with numerical summaries          |
| Histogram (`ax.hist`)           | Understand a numerical distribution                                | Raw numerical observations grouped into bins |
| Box plot (`ax.boxplot`)         | Summarize spread, quartiles and potential outliers; compare groups | One or more numerical samples                |

A bar chart compares distinct categories; a histogram groups numeric observations into adjacent intervals. Choose the chart based on the question and the type of data.

---

**Coverage status:** Figure/Axes fundamentals, line plots, scatter plots, vertical/horizontal bar charts, histograms and single-sample box plots completed. Comparing multiple box plots, additional customization, multiple Axes and Seaborn remain upcoming.
