# B.5 Dot products、norms、distances 与 cosine similarity

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-dot-norm-cosim.html)。


<a id="appcomp-dot-norm-cosim"></a>

本节帮助你读懂计算 dot product、长度、距离以及按方向进行比较的简短 NumPy 表达式。


```python
u = np.array([3.0, 4.0])
v = np.array([4.0, 3.0])

dot = u @ v
norm_u = np.linalg.norm(u)
distance = np.linalg.norm(u - v)
cosine = (u @ v) / (np.linalg.norm(u) * np.linalg.norm(v))
```

## dot product

`u @ v`

**读作**：dot product $u\cdot v$。

**Shape/返回值**：一个 scalar。

**用途**：方向一致程度或打分。

## norm

`np.linalg.norm(u)`

**读作**：norm $\|u\|$。

**Shape/返回值**：一个 scalar。

**用途**：长度。

## 逐 row 的 norm

`np.linalg.norm(X, axis=1)`

**读作**：`X` 的每个 row 各一个 norm。

**Shape/返回值**：一维数组，每个 row 对应一个 entry。

**用途**：逐 row 计算 cosine similarity，例如文档排名的 score。

## 欧氏距离

`np.linalg.norm(u - v)`

**读作**：$u$ 与 $v$ 之间的欧氏距离。

**Shape/返回值**：一个 scalar。

**用途**：vector 之间的距离。

## cosine similarity

`(u @ v) / (...)`

**读作**：cosine similarity $\frac{u\cdot v}{\|u\|\|v\|}$。

**Shape/返回值**：一个 scalar。

**用途**：按方向进行比较。

**注意：cosine similarity 不是距离**

cosine similarity 比较的是 normalization 之后的方向，它和欧氏距离不同。

