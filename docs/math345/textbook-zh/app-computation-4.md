# B.4 逐元素运算与 linear algebra 运算

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-elementwise-vs-linear-algebra.html)。


<a id="appcomp-elementwise-vs-linear-algebra"></a>

本节帮助你区分逐元素运算和 linear algebra 运算。


```python
u = np.array([1.0, 2.0])
v = np.array([3.0, 4.0])

u + v
2 * u
u * v      # entry-by-entry product
u**2       # entry-by-entry square
u @ v      # dot product
```


```python
A = np.array([[1.0, 2.0],
              [3.0, 4.0]])

A @ u      # matrix-vector product
A.T        # transpose
A.T @ u
```


| 代码模式 | 读作 |
|---|---|
| `u * v` | 逐元素乘积 |
| `u @ v` | dot product |
| `A @ u` | matrix-vector product |
| `A @ B` | matrix product |

## vector 算术

`u + v`, `2 * u`, `u**2`

**读作**：vector 的和、scalar 倍数以及逐元素平方。

**Shape/返回值**：shape 相同的 vector。

**用途**：vector 算术与逐 coordinate 运算。

## transpose

`A.T`

**读作**：`A` 的 transpose。

**Shape/返回值**：rows 和 columns 互换后的 matrix。

**用途**：residual 检查与改变 shape。

## quadratic form

`h @ H @ h`

**读作**：scalar $\mathbf h^T H\mathbf h$。

**Shape/返回值**：一个 scalar。

**用途**：Hessian 的 quadratic form，以及 Taylor polynomial 的二次部分。

**注意**：NumPy 从左到右计算这个表达式；当 `h` 是一维数组时，它读作 $\mathbf h^T H\mathbf h$。

## 采样的多项式 features

`xs**2`, `xs**3`, `xx*yy`

**读作**：采样 coordinate 数组的逐元素幂或乘积。

**Shape/返回值**：与采样输入数组 shape 相同的数组。

**用途**：design matrix 中的多项式 feature column。

**注意：逐元素乘法不是 matrix multiplication**

符号 `*` 表示逐元素乘法。符号 `@` 表示 dot product、matrix-vector product 或 matrix-matrix product。

第 1 单元使用了 `u @ v`、`K @ q`、`alpha @ V` 和 `Y = A @ X`。这些都是 linear algebra 运算，而不是逐元素乘法。


<a id="appcomp-check-star-at"></a>

**练习 B.4.1：自我检查：`*` 与 `@`**

设 `u = np.array([1, 2])`，`v = np.array([3, 4])`。`u * v` 和 `u @ v` 中，哪个计算的是 dot product？另一个计算的是什么？

