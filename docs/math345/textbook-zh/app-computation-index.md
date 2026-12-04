# 附录 B：NumPy 与 SymPy 计算速查

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/app-computation-quick-reference.html)。


<a id="app-computation-quick-reference"></a>

本附录解释“应用与计算”小节以及配套 notebook 中使用的计算记号。它假定你熟悉基本的 Python 变量、算术、函数和循环，但不要求你之前接触过 NumPy 数组、数组切片、matrix product、数值 linear algebra 或 SymPy 符号 matrix。

**目标不是教会全部 Python**，而是帮助你把简短的计算片段读作数学记号。

**查阅指引**

**数组、shape 与切片**：代码导入库、创建数组、检查 shape，或选取 rows 和 columns 时，参阅 [如何阅读计算代码](app-computation-1.md#appcomp-reading-code)、[NumPy 数组、vectors、matrices 与 shapes](app-computation-2.md#appcomp-arrays-shapes) 和 [索引与切片](app-computation-3.md#appcomp-indexing-slicing)。


**乘积与 vector 比较**：代码使用 `*`、`@`、norm、距离、cosine similarity 或排名时，参阅 [逐元素运算与 linear algebra 运算](app-computation-4.md#appcomp-elementwise-vs-linear-algebra)、[dot product、norm、距离与 cosine similarity](app-computation-5.md#appcomp-dot-norm-cosim) 和 [排序与排名](app-computation-6.md#appcomp-sorting-rankings)。


**逐 row 计算与构造函数**：代码使用 axis、求和、最大值、design matrix 或常用数组时，参阅 [归约、axis 与逐 row 计算](app-computation-7.md#appcomp-reductions-axes) 和 [构造常用数组与 design matrix](app-computation-8.md#appcomp-array-constructors)。


**数值检查**：代码检查近似相等、residual orthogonality 或舍入后的输出时，参阅 [数值检查与舍入误差](app-computation-9.md#appcomp-numerical-checks)。


**linear algebra 命令**：rank、determinant、解方程、least squares、矩阵分解、eigenvalue 命令和 outer product，参阅 [NumPy linear algebra 命令](app-computation-10.md#appcomp-numpy-linalg)。


**符号计算**：精确算术、SymPy matrix、row reduction、null space、partial derivative、gradient、Hessian、Jacobian、代入以及转换为 NumPy，参阅 [SymPy 符号计算](app-computation-11.md#appcomp-sympy)。


**Python 小技巧**：辅助函数、循环、推导式和断言，参阅 [Lab 中常用的 Python 写法](app-computation-12.md#appcomp-python-patterns)。


**可选代码**：可选的 attention mask 和绘图，参阅 [Boolean masks、复制与 attention 辅助函数](app-computation-13.md#appcomp-attention-helpers) 和 [可选：绘图](app-computation-14.md#appcomp-plotting)。


## 本章目录

- [B.1 如何阅读计算代码](app-computation-1.md)
- [B.2 NumPy arrays、vectors、matrices 与 shapes](app-computation-2.md)
- [B.3 Indexing 与 slicing](app-computation-3.md)
- [B.4 逐元素运算与 linear algebra 运算](app-computation-4.md)
- [B.5 Dot products、norms、distances 与 cosine similarity](app-computation-5.md)
- [B.6 排序与排名](app-computation-6.md)
- [B.7 Reductions、axes 与逐 row 计算](app-computation-7.md)
- [B.8 构造常用 arrays 与 design matrices](app-computation-8.md)
- [B.9 数值检查与 roundoff](app-computation-9.md)
- [B.10 NumPy linear algebra 命令](app-computation-10.md)
- [B.11 SymPy 符号计算](app-computation-11.md)
- [B.12 Lab 中常用的 Python 写法](app-computation-12.md)
- [B.13 Boolean masks、复制与 attention 辅助函数](app-computation-13.md)
- [B.14 可选：绘图](app-computation-14.md)
- [B.15 命令速查表](app-computation-15.md)

