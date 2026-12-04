# B.9 数值检查与 roundoff

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-numerical-checks.html)。


<a id="appcomp-numerical-checks"></a>

本节帮助你读懂数值检查：判断计算出的量是否足够接近，从而可以据此下结论。


```python
np.isclose(0.1 + 0.2, 0.3)
np.allclose(A @ x, b)
np.round(x, 3)
```


```python
xhat = np.linalg.lstsq(A, b, rcond=None)[0]
r = b - A @ xhat
np.allclose(A.T @ r, 0)
```

## scalar 近似相等

`np.isclose(a, b)`

**读作**：两个 scalar 近似相等。

**输出**：Boolean 值。

**用途**：scalar 检查。

## 数组近似相等

`np.allclose(x, y)`

**读作**：两个数组近似相等。

**输出**：Boolean 值。

**用途**：vector 与 matrix 检查。

## 舍入显示

`np.round(x, 3)`

**读作**：舍入后再显示。

**输出**：数字或数组。

**用途**：可读的输出。

## 拟合值

`A @ c`

**读作**：在采样输入处计算拟合模型的值。

**Shape/返回值**：由拟合值组成的 vector。

**用途**：采样多项式的 least-squares 拟合。

## 梯形近似

`np.trapezoid(values, grid)`

**读作**：由采样值近似积分。

**输出**：一个 scalar。

**用途**：多项式的 inner product，以及比较 residual 的大小。

## residual vector

`y - A @ c`

**读作**：观测值或采样值减去拟合值。

**Shape/返回值**：由 residuals 组成的 vector。

**用途**：residual 检查，例如 `A.T @ r`。

## 检查解

`np.allclose(A @ x, b)`

**读作**：检查近似解。

**输出**：Boolean 值。

**用途**：数值求解 linear system。

## residual orthogonality

`np.allclose(A.T @ r, 0)`

**读作**：检查 residual orthogonality。

**输出**：Boolean 值。

**用途**：least squares。

- 数值 linear algebra 可能产生 `1e-15` 这样的极小数字。
- 把它读作“接近零”通常就是正确的数值解读。
- `A.T @ r` 检查的是 residual orthogonality，而不是检查 `r` 本身是否为零。

**注意：数值检查不是符号证明**

舍入或 `allclose` 检查可以支持数值上的解读，但它们不是符号证明。
