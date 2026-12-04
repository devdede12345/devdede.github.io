# B.10 NumPy linear algebra 命令

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-numpy-linalg.html)。


<a id="appcomp-numpy-linalg"></a>

当代码调用常见的 NumPy linear algebra 命令时，参阅本节：rank、determinant、解方程、least squares、eigenvalues、QR 或 SVD。

**基本计算。** 下面这些命令为常见的 linear algebra 任务返回一个量或一个解。

## norm

`np.linalg.norm(x)`

**读作**：norm $\|x\|$。

**Shape/返回值**：一个 scalar。

**用途**：长度、距离与 residual。

## 数值 rank

`np.linalg.matrix_rank(A)`

**读作**：$A$ 的数值 rank。

**Shape/返回值**：一个整数。

**用途**：独立方向的个数。

## determinant

`np.linalg.det(A)`

**读作**：square matrix $A$ 的 determinant。

**Shape/返回值**：一个 scalar。

**用途**：invertibility 检查。

## 解 linear system

`np.linalg.solve(A, b)`

**读作**：数值求解 $Ax=b$。

**Shape/返回值**：一个 vector 或 matrix。

**用途**：full rank 的 square system。

## least-squares coefficients

```python
np.linalg.lstsq(A, b, rcond=None)[0]
```

**读作**：least-squares coefficient vector。

**Shape/返回值**：一个 vector。

**用途**：回归、projection 与采样多项式逼近。

**eigenvalue 命令。** 下面这些命令从 square matrix 或 symmetric matrix 中求出 eigenvalues 与 eigenvectors。

## 一般的 eigenvalues

`np.linalg.eig(H)`

**读作**：square matrix 的 eigenvalues 与 eigenvectors。

**Shape/返回值**：一对结果：eigenvalue 数组和 eigenvector matrix。

**用途**：一般的 eigenvalue 计算。

**注意**：对实 symmetric matrix，用 `eigvalsh` 或 `eigh` 通常更合适，结果也更干净。

## symmetric matrix 的 eigenvalues

`np.linalg.eigvalsh(H)`

**读作**：symmetric matrix 的 eigenvalues。

**Shape/返回值**：由实 eigenvalues 组成的一维数组。

**用途**：Hessian 分类与 symmetric quadratic form。

## symmetric matrix 的 eigenvectors

`np.linalg.eigh(B)`

**读作**：symmetric matrix 的 eigenvalues 与 orthonormal eigenvectors。

**Shape/返回值**：一对结果：eigenvalue 数组和 eigenvector matrix。

**用途**：symmetric quadratic form、covariance matrix 与 $A^TA$。

**注意**：eigenvalues 按升序返回。

## outer product

`np.outer(g, h)`

**读作**：outer product $\mathbf{g}\mathbf{h}^T$。

**Shape/返回值**：当 `g` 长度为 `m`、`h` 长度为 `d` 时，shape 为 `(m, d)`。

**用途**：PCA 重构与 rank 为 1 的 matrix。

**注意**：要与 `g @ h` 区分：当两个输入是长度相同的一维数组时，`g @ h` 计算的是 dot product。

**矩阵分解。** 下面这些命令把 matrix 拆成若干部分，便于解释或重构（reconstruction）。

## QR factorization

`np.linalg.qr(A)`

**读作**：QR factorization。

**Shape/返回值**：`Q` 和 `R`。

**用途**：least-squares 检查。

## 紧凑 SVD

`np.linalg.svd(A, full_matrices=False)`

**读作**：紧凑（compact）singular value decomposition。

**Shape/返回值**：`U`、`s` 和 `Vt`。

**用途**：matrix 拉伸、PCA、rank 与 singular vector 恒等式。

## 完整 SVD

`np.linalg.svd(A, full_matrices=True)`

**读作**：完整（full）singular value decomposition。

**Shape/返回值**：`U`、`s` 和 `Vt`；`U` 的 columns 与 `Vt` 的 rows 给出完整的 orthonormal bases。

**用途**：four fundamental subspaces，尤其是 left null space。

**注意**：`s` 的长度为 $\min(m,n)$。


```python
result = np.linalg.lstsq(A, b, rcond=None)
xhat = result[0]
```

命令 `np.linalg.lstsq` 返回多项信息，coefficient vector 是第一项，所以书中常写 `[0]`。


```python
U, s, Vt = np.linalg.svd(Z, full_matrices=False)
V = Vt.T
T = Z @ V
covariance_eigenvalues = s**2 / len(Z)
```

- `V` 把 principal directions 存为 columns。
- `T` 存储 principal scores，

    $$
    T=ZV=U\Sigma.
    $$

- `s**2 / len(Z)` 给出 covariance eigenvalues。
- `full_matrices=False` 返回紧凑的数组，便于做 PCA 和重构。


<a id="appcomp-check-lstsq"></a>

**练习 B.10.1：自我检查：least squares 的输出**

在用 `np.linalg.lstsq` 定义 `xhat` 的那一行中，`xhat` 表示什么？为什么要用 `[0]`？如果 residual 与 `A` 的各个 column orthogonal，那么什么量应该接近零？


<a id="appcomp-check-svd-slices"></a>

**练习 B.10.2：自我检查：PCA 与 SVD**

如果 `V = Vt.T`、`T = Z @ V`，那么 `V` 的 columns 表示什么？matrix `T` 存储什么？为什么 covariance eigenvalues 等于 `s**2 / len(Z)`？
