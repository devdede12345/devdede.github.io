# B.12 Lab 中常用的 Python 写法

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-python-patterns.html)。


<a id="appcomp-python-patterns"></a>

本节帮助你读懂 lab 中用来支撑重复数学计算的一些 Python 小写法。


```python
def cosim(u, v):
    return (u @ v) / (np.linalg.norm(u) * np.linalg.norm(v))
```


```python
losses = []

for k in range(num_steps):
    losses.append(float(x @ x))
    x = x - alpha * grad_f(x)
```


```python
results = {alpha: run_gd(alpha) for alpha in [0.05, 0.2, 1.05]}
```

## 辅助函数

`def cosim(u, v):`

**读作**：定义一个辅助函数。

**Shape/返回值**：一个函数。

**用途**：重复计算。

## 函数的输出

`return ...`

**读作**：函数的输出。

**Shape/返回值**：一个值。

**用途**：辅助函数。

## 空列表

`losses = []`

**读作**：一个空列表。

**Shape/返回值**：一个列表。

**用途**：记录数值。

## 重复循环

`for k in range(num_steps):`

**读作**：重复执行缩进的命令。

**Shape/返回值**：重复执行的命令。

**用途**：迭代算法。

## 追加数值

`losses.append(...)`

**读作**：添加一个记录值。

**Shape/返回值**：修改后的列表。

**用途**：训练或下降过程的历史记录。

## 普通数字

`float(...)`

**读作**：转换为普通数字。

**Shape/返回值**：一个 scalar。

**用途**：输出更整洁。

## 字典推导式

`{alpha: run_gd(alpha) for ...}`

**读作**：通过重复计算构建一个字典。

**Shape/返回值**：一个字典。

**用途**：比较不同的 learning rate。

## 列表推导式

`[f(x) for x in values]`

**读作**：对每一项应用同一个表达式，构建一个列表。

**Shape/返回值**：一个列表。

**用途**：简洁地重复计算。

例如，`[A[:, j] for j in pivots]` 把选中的 SymPy columns 收集到一个列表中。完整的例子以及等价的 `for`/`append` 循环，见 [SymPy 符号计算](app-computation-11.md#appcomp-sympy)。

lab 中还会用到 `zip`、`dict`、`len`、`round`、`print` 和 `assert`。这些都是普通的 Python 写法，课程的重点仍然是计算的数学含义。
