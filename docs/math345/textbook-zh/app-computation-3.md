# B.3 Indexing 与 slicing

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-indexing-slicing.html)。


<a id="appcomp-indexing-slicing"></a>

本节帮助你把 Python 的索引与切片理解为：从 vector 或 matrix 中取出 entry、row、column 或子块。


```python
x = np.array([10, 20, 30, 40])

x[0]      # first entry
x[1]      # second entry
x[-1]     # last entry
x[:2]     # first two entries
x[2:]     # entries from index 2 onward
x[::-1]   # reversed order
```


```python
A = np.array([[1, 2, 3],
              [4, 5, 6]])

A[0, 1]    # row 0, column 1
A[0, :]    # first row
A[:, 0]    # first column
A[:, 1]    # second column
A[:, :2]   # all rows, first two columns
```

取前 $k$ 个 principal directions 用的也是同样的切片写法：


```python
V_k = V[:, :k]
T_k = Z @ V_k
Zhat_k = T_k @ V_k.T
```

## 第一个 entry

`x[0]`

**读作**：`x` 的第一个 entry。

**Shape/返回值**：一个 scalar。

**用途**：索引。

## 最后一个 entry

`x[-1]`

**读作**：`x` 的最后一个 entry。

**Shape/返回值**：一个 scalar。

**用途**：索引。

## 提取 column

`A[:, 0]`

**读作**：`A` 的第一个 column。

**Shape/返回值**：一维数组。

**用途**：提取 column。

## 前几个 columns

`A[:, :k]`

**读作**：所有 rows，前 `k` 个 columns。

**Shape/返回值**：一个数组块。

**用途**：principal directions、basis columns，以及前几个 singular vectors 组成的块。

## 前几个 singular values

`s[:k]`

**读作**：前 `k` 个 singular values。

**Shape/返回值**：一维数组。

**用途**：最大的几个 singular values。

## 前几个 rows

`Vt[:k, :]`

**读作**：前 `k` 个 rows，所有 columns。

**Shape/返回值**：一个数组块。

**用途**：以 row 形式存储的前几个 right singular directions。

## 逆序

`[::-1]`

**读作**：把顺序反过来。

**Shape/返回值**：重新排序后的数组。

**用途**：排名。

Boolean mask 索引会选出 Boolean 数组中为 true 的 entry。在可选的 attention notebook 中，`S_masked[mask] = -1e9` 只修改 `mask` 为 true 的那些 entry。


<a id="act-appcomp-slicing-check"></a>

**活动 B.3.1：自我检查：切片**

```python
A = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])
```


1. `A[:, 0]` 是什么？

2. `A[:2, :]` 是什么？

3. `A[:, :2]` 是什么？

4. 每个结果的 shape 是什么？

