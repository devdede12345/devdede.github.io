# B.7 Reductions、axes 与逐 row 计算

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-reductions-axes.html)。


<a id="appcomp-reductions-axes"></a>

本节帮助你读懂数组计算中的归约（reduction）、axis 以及逐元素的 scalar 函数。


```python
A = np.array([[1, 2, 3],
              [4, 5, 6]])

A.sum()
A.sum(axis=0)   # one sum per column
A.sum(axis=1)   # one sum per row
np.sum(A)
```


```python
S = np.array([[1.0, 2.0, 3.0],
              [2.0, 4.0, 1.0]])

S_shifted = S - np.max(S, axis=1, keepdims=True)
e = np.exp(S_shifted)
A = e / e.sum(axis=1, keepdims=True)
```

**axis 与归约。** 下面这些命令把全部 entry、每个 column 或每个 row 归并成一个值。

## 全部 entry

`A.sum()`

**读作**：所有 entry 之和。

**Shape/返回值**：一个 scalar。

**用途**：求总量。

## column 求和

`A.sum(axis=0)`

**读作**：每个 column 一个和。

**Shape/返回值**：一维数组。

**用途**：按 column 汇总。

## row 求和

`A.sum(axis=1)`

**读作**：每个 row 一个和。

**Shape/返回值**：一维数组。

**用途**：按 row 汇总。

## row 最大值

`np.max(S, axis=1, keepdims=True)`

**读作**：每个 row 的最大值，并保留被归约掉的那一维。

**Shape/返回值**：column 形状的数组。

**用途**：数值稳定的 softmax 类代码。

## 保留 shape 的 row 求和

`e.sum(axis=1, keepdims=True)`

**读作**：每个 row 的和，并保留被归约掉的那一维。

**Shape/返回值**：column 形状的数组。

**用途**：row normalization。

保留被归约的那一维，可以让结果与原数组对齐，从而逐 row 做减法或除法。这就是 softmax 类例子中使用 `keepdims=True` 的原因。

NumPy 还会把许多熟悉的 scalar 函数逐元素地作用到数组上。


```python
x = np.array([-1.0, 0.0, 1.0])

np.exp(x)       # entry-by-entry exponential
np.log(x + 2)   # entry-by-entry logarithm
np.sqrt(x + 1)  # entry-by-entry square root
np.tanh(x)      # entry-by-entry hyperbolic tangent
np.abs(x)       # entry-by-entry absolute value
np.sin(x)       # entry-by-entry sine
np.cos(x)       # entry-by-entry cosine
```

**逐元素函数。** 下面这些命令把同一个 scalar 函数作用到数组的每个 entry 上。

## 指数

`np.exp(x)`

**读作**：逐元素取指数。

**Shape/返回值**：一个数组。

**用途**：softmax。

## 对数

`np.log(x)`

**读作**：逐元素取对数。

**Shape/返回值**：一个数组。

**用途**：loss 与对数概率（log probabilities）。

## 平方根

`np.sqrt(x)`

**读作**：逐元素开平方。

**Shape/返回值**：一个数组。

**用途**：norm 与缩放因子。

## 双曲正切

`np.tanh(x)`

**读作**：逐元素取双曲正切。

**Shape/返回值**：一个数组。

**用途**：nonlinear 的 hidden layer。

## 绝对值

`np.abs(x)`

**读作**：逐元素取绝对值。

**Shape/返回值**：与 `x` shape 相同的数组。

**用途**：大小，以及与符号无关的方向一致性检查。

## 正弦与余弦

`np.sin(x)` 和 `np.cos(x)`

**读作**：逐元素取正弦和余弦，输入以弧度计。

**Shape/返回值**：与 `x` shape 相同的数组。

**用途**：在圆上采样点。

## 逐 coordinate 最大值

`np.maximum(z, 0)`

**读作**：把负的 entry 替换为 0。

**Shape/返回值**：与 `z` shape 相同。

**用途**：逐 coordinate 的 ReLU。

## 累积能量

```python
np.cumsum(s**2) / np.sum(s**2)
```

**读作**：singular value 平方（“能量”）的累积占比。

**输出**：一维数组。

**用途**：决定保留多少个 SVD 项。

这些命令不做 matrix multiplication，而是把同一个 scalar 函数作用到数组的每个 entry 上。

同样的思路也出现在 SVD 累积能量的计算中。


<a id="appcomp-check-axis"></a>

**练习 B.7.1：自我检查：axis**

对于一个 2 个 rows、3 个 columns 的数组 `A`，`A.sum(axis=0)` 有多少个 entry？`A.sum(axis=1)` 又有多少个？
