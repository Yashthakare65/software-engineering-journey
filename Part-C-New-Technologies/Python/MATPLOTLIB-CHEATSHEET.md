# Matplotlib Cheatsheet

A practical quick reference for creating and customizing Matplotlib visualizations. This sheet currently covers the fundamentals, line plots and scatter plots studied so far. Add bar charts, histograms, box plots and further topics after studying them.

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

| Parameter | Purpose | Example |
| --- | --- | --- |
| `color` | Line color | `color="blue"` |
| `linestyle` | Line pattern | `linestyle="--"` |
| `linewidth` | Line thickness in points | `linewidth=2` |
| `marker` | Data-point symbol | `marker="o"` |
| `markersize` | Marker linear size in points | `markersize=8` |
| `markerfacecolor` | Marker fill color | `markerfacecolor="red"` |
| `label` | Name displayed in the legend | `label="Sales"` |

Common line styles:

| Value | Appearance |
| --- | --- |
| `"-"` | Solid |
| `"--"` | Dashed |
| `":"` | Dotted |
| `"-."` | Dash-dot |

Common marker symbols:

| Value | Shape |
| --- | --- |
| `"o"` | Circle |
| `"s"` | Square |
| `"^"` | Triangle |
| `"D"` | Diamond |
| `"*"` | Star |
| `"x"` | Cross |
| `"+"` | Plus |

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

| Parameter | Purpose | Example |
| --- | --- | --- |
| `s` | Marker area in points squared (pt²) | `s=100` |
| `color` | Marker fill color | `color="blue"` |
| `marker` | Marker shape | `marker="o"` |
| `alpha` | Marker opacity/transparency | `alpha=0.7` |
| `edgecolors` | Marker border color | `edgecolors="black"` |
| `linewidths` | Marker border thickness | `linewidths=1` |
| `label` | Name displayed in the legend | `label="Students"` |

You can provide an array of `s` values to give different observations different marker areas. This is useful for bubble-style scatter plots. In practice, scale the values to sensible marker sizes rather than passing large raw measurements directly.

## 6. `markersize` vs Scatter `s`

These parameters both affect marker size, but they use different measurements.

| Parameter | Used with | Measurement |
| --- | --- | --- |
| `markersize` | `ax.plot()` | Linear marker size in points (pt) |
| `s` | `ax.scatter()` | Marker area in points squared (pt²) |

For comparable circular markers, a useful visual approximation is:

```text
s ≈ markersize ** 2
```

Examples of approximate matching sizes:

| `ax.plot()` | `ax.scatter()` |
| --- | --- |
| `markersize=5` | `s=25` |
| `markersize=10` | `s=100` |
| `markersize=15` | `s=225` |
| `markersize=20` | `s=400` |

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

| Chart | Main purpose | Example |
| --- | --- | --- |
| Line plot | Show trends or changes across an ordered sequence | Daily temperature |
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

**Coverage status:** Figure/Axes fundamentals, line plots and scatter plots completed. Bar charts, histograms, box plots, Seaborn and further customization will be added after those topics are studied.
