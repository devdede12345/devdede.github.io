# B.1 如何阅读计算代码

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-reading-code.html)。


<a id="appcomp-reading-code"></a>

在本课程中，代码通常用来表达数学思想，而不是教授软件工程。


- **把 import 读作准备工作。** `import numpy as np`、`import sympy as sp` 和 `import matplotlib.pyplot as plt` 这类命令让一个库可以用简短的名字调用；它们没有数学输出。

- **把注释读作批注。** 以 `#` 开头的行会被 Python 忽略，只是为了帮助读者理解。

- **把显示命令读作输出方式的选择。** 许多 notebook 单元格的最后一行会被自动显示，而 `print(...)` 则显式地显示一个值。

- **把断言读作合理性检查。** `assert A.shape == (2, 3)` 这类命令检查某个条件是否为真。

- **把查询 shape 读作检查维数。** `A.shape` 这类命令返回一个元组，描述数组或 matrix 各维的大小。

- **显示设置只影响显示。** `np.set_printoptions(...)` 这类命令改变数组的打印方式，而不改变底层的数值。


```python
import numpy as np

A = np.array([[1, 2, 3],
              [4, 5, 6]])

print(A.shape)
assert A.shape == (2, 3)
```


```python
np.set_printoptions(precision=3, suppress=True)
```

命令 `np.set_printoptions(precision=3, suppress=True)` 只改变数组的显示方式，不改变底层的数值。

**注意：将代码解读为数学符号**

在 lab 中，把代码读作压缩过的数学记号。关键问题通常是：它表示什么对象、执行什么运算、输出意味着什么。

**下面大多数小节都采用相同的结构。**先给出一小段代码，展示 lab 中用到的计算类型；然后用阅读指南把代码写法翻译成数学含义（**读作**）、预期的输出或 shape（**Shape/返回值**），以及这种写法在哪里使用（**用途**）。如果某个命令有常见陷阱，会附上一条简短的**注意**。

