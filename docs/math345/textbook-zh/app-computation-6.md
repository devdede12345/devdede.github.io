# B.6 排序与排名

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-sorting-rankings.html)。


<a id="appcomp-sorting-rankings"></a>

本节帮助你把排序命令理解为：查询位置，以及给出排名。


```python
scores = np.array([0.2, 0.9, 0.5])
doc_names = np.array(["D0", "D1", "D2"])

np.argsort(scores)        # indices from smallest score to largest
np.argsort(scores)[::-1]  # indices from largest score to smallest
np.argmax(scores)         # index of the largest score

ranking = doc_names[np.argsort(scores)[::-1]]
```

## 排序后的位置

`np.argsort(scores)`

**读作**：按 score 从小到大排列的索引。

**Shape/返回值**：索引数组。

**用途**：排序。

## 最大值的位置

`np.argmax(scores)`

**读作**：`scores` 中最大 entry 的索引。

**Shape/返回值**：一个整数索引。

**用途**：定位采样中的最大值。

**注意**：它返回的是位置，而不是最大值本身。如果有多个 entry 同时取到最大值，NumPy 返回其中第一个位置。

## 逆序排名

`np.argsort(scores)[::-1]`

**读作**：按 score 从大到小排列的索引。

**Shape/返回值**：索引数组。

**用途**：排名。

## 重新排序的名称

`doc_names[...]`

**读作**：按索引选取或重新排列名称。

**Shape/返回值**：重新排序后的数组。

**用途**：文档排名。

**注意：排序后的位置不等于排序后的 score**

`np.argsort(scores)` 返回的是位置，而不是排好序的 score。
