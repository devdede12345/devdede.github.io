# B.13 Boolean masks、复制与 attention 辅助函数

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-attention-helpers.html)。


<a id="appcomp-attention-helpers"></a>

这一节是可选内容，帮助你读懂可选 attention 材料中处理数组的代码。


```python
S = np.array([[1.0, 2.0, 3.0],
              [4.0, 5.0, 6.0],
              [7.0, 8.0, 9.0]])

mask = np.triu(np.ones_like(S), k=1).astype(bool)

S_masked = S.copy()
S_masked[mask] = -1e9
```


```python
def softmax_rows(S):
    S_shifted = S - np.max(S, axis=1, keepdims=True)
    e = np.exp(S_shifted)
    return e / e.sum(axis=1, keepdims=True)
```


```python
grad_W = np.outer(g, h)
```

## 同形全 1

`np.ones_like(S)`

**读作**：与 `S` shape 相同、entry 全为 1 的数组。

**Shape/返回值**：一个数组。

**用途**：构造 mask。

## 上三角

`np.triu(..., k=1)`

**读作**：对角线以上的 entry。

**Shape/返回值**：一个数组。

**用途**：causal mask。

## Boolean 转换

`.astype(bool)`

**读作**：转换为 `True`/`False`。

**Shape/返回值**：Boolean 数组。

**用途**：mask 索引。

## 独立副本

`S.copy()`

**读作**：生成一个独立的副本。

**Shape/返回值**：一个数组。

**用途**：安全地修改数据。

## mask 赋值

`S_masked[mask] = -1e9`

**读作**：修改选中的 entry。

**Shape/返回值**：修改后的数组。

**用途**：被 mask 的 attention score。

## row 最大值

`np.max(S, axis=1, keepdims=True)`

**读作**：每个 row 的最大值。

**Shape/返回值**：column 形状的数组。

**用途**：数值稳定的 softmax。

## 指数

`np.exp(S_shifted)`

**读作**：逐元素取指数。

**Shape/返回值**：一个数组。

**用途**：softmax。

## row normalization

`e / e.sum(axis=1, keepdims=True)`

**读作**：row normalization。

**Shape/返回值**：每个 row 之和为 1 的数组。

**用途**：attention weight。

## outer product

`np.outer(g, h)`

**读作**：outer product。

**Shape/返回值**：一个 matrix。

**用途**：rank 为 1 的更新。

**注意：很大的负 mask 值只是一个数值占位**

在可选的 attention 代码中，`-1e9` 是用数值来代替“非常大的负 score”。
