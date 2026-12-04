# B.2 NumPy arrays、vectors、matrices 与 shapes

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-arrays-shapes.html)。


<a id="appcomp-arrays-shapes"></a>

本节帮助你把 NumPy 数组读作 vector、matrix 或数据表，并预测它们的 shape。


```python
import numpy as np

u = np.array([3.0, 4.0])
A = np.array([[1.0, 2.0],
              [3.0, 4.0]])

u.shape
A.shape
```

这里 `u.shape` 是 `(2,)`，即长度为 2 的一维数组。`A.shape` 是 `(2, 2)`，即有 2 个 rows、2 个 columns 的二维数组。


```python
A = np.array([[1, 2],
              [3, 4]], dtype=float)
```

把整数或符号数据转换后用于数值 linear algebra 时，请使用 `dtype=float`。


```python
u = np.asarray([3, 4], dtype=float)
```

命令 `np.asarray` 把已有的类似数组的数据当作 NumPy 数组。在本书中，它只用来让简短的辅助函数既能接受列表，也能接受数组。


```python
v = np.asarray([1, 2, 3, 4], dtype=float).reshape(2, 2)
```

在 entry 总数相符时，方法 `.reshape(2, 2)` 改变 entry 排成 rows 和 columns 的方式。

## 一维数组

`np.array([3.0, 4.0])`

**读作**：类似 vector 的一维数组。

**Shape/返回值**：shape `(2,)`。

**用途**：计算中的 vector。

## matrix 数组


```python
np.array([[1.0, 2.0],
          [3.0, 4.0]])
```

**读作**：一个 matrix。

**Shape/返回值**：shape `(2, 2)`。

**用途**：linear map 与数据 matrix。

## shape 元组

`A.shape`

**读作**：`A` 各维的大小。

**Shape/返回值**：一个元组。

**用途**：检查 shape。

## 浮点 entry

`dtype=float`

**读作**：把 entry 存为浮点数值。

**Shape/返回值**：数值 entry。

**用途**：数值 linear algebra。

## 数组转换

`np.asarray(...)`

**读作**：把类似数组的输入转换为 NumPy 数组。

**Shape/返回值**：一个 NumPy 数组。

**用途**：辅助函数。

## 重塑

`.reshape(m, n)`

**读作**：把同样的 entry 排成新的 shape。

**Shape/返回值**：entry 个数相符时，shape 为 `(m, n)`。

**用途**：把一维的数值输出整理成 matrix 的 shape。

**注意：一维数组不是 column matrix**

数组 `np.array([3.0, 4.0])` 不是 $2\times 1$ matrix，而是长度为 2 的一维数组。当维数相符时，NumPy 仍然允许在 `A @ u` 这样的表达式中使用它。

