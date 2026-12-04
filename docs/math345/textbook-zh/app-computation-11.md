# B.11 SymPy 符号计算

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-sympy.html)。


<a id="appcomp-sympy"></a>

本节帮助你读懂 SymPy 命令：精确的符号公式、matrix、partial derivative、gradient、Hessian、Jacobian、代入以及 null space。第 3 单元的活动用这些工具比较局部预测与实际变化，并对一个 scalar 预测误差求导。

**SymPy 用于精确的符号表达式**，而 NumPy 用于数值数组和数值 linear algebra。


<a id="appcomp-sympy-rref-indexing"></a>

## row reduction 与 entry 索引

在 `sp.Matrix` 中使用整数 entry，可以做精确算术。赋值语句 `R, pivots = M.rref()` 把两个结果拆开：化简后的 matrix，以及 pivot column 索引组成的元组。row 和 column 的索引都从零开始。表达式 `R[i, j]` 取出第 `i` 个 row、第 `j` 个 column 处的 scalar entry。


```python
import sympy as sp

M = sp.Matrix([
    [1, 1, -2, 4],
    [2, 3, -3, 9],
])
R, pivots = M.rref()
z = -1
solution = [R[0, 3] - R[0, 2]*z,
            R[1, 3] - R[1, 2]*z,
            z]
solution
```

这里 `pivots` 是 `(0, 1)`，化简后的方程是 $x-3z=3$ 和 $y+z=1$。因此 `solution` 是 Python 列表 `[0, 2, -1]`。例如，`R[0, 3]` 是第一个 row 的右端项 $3$。第四个 column 是增广 column，而不是第四个变量。这里的 `*` 只是普通的数字相乘。关于如何读 row reduction 的输出，见 [读懂代码中的 row reduction（U2-LO1、U2-LO2）](2-2.md#act-u2-reading-row-reduction-code)；关于 entry 索引，见 [在 SymPy 中选取原 matrix 的 pivot columns（U2-LO3、U2-LO4）](2-4.md#act-u2-sympy-pivot-column-list)。


<a id="appcomp-sympy-column-lists"></a>

## column 切片与列表推导式

对 SymPy matrix 来说，`A[:, j]` 取出第 `j` 个 column 的所有 rows，得到一个 column matrix。冒号表示“沿这个方向的全部 entry”。相反，`A[j, :]` 取出的是一个 row。列表推导式（list comprehension）对一组对象中的每一项计算一个表达式，并把结果收集到一个 Python 列表中。


```python
import sympy as sp

A = sp.Matrix([
    [2, 4, 0],
    [1, 2, 1],
    [3, 6, 2],
])
R, pivots = A.rref()
columns = [A[:, j] for j in pivots]
columns
```

把最后一行赋值读作：“对每个 pivot 索引 `j`，取出 `A` 的第 `j` 个 column。”这里 `pivots` 是 `(0, 2)`，所以列表包含 `A` 的第一个和第三个 columns，它们构成 $\operatorname{col}(A)$ 的一个 basis。在 Python 中直接使用这些索引，不要改动；加一只是为了报告数学上的 column 编号。要从原来的 `A` 中选取 columns，因为 row operation 可能改变 column space。见 [在 SymPy 中选取原 matrix 的 pivot columns（U2-LO3、U2-LO4）](2-4.md#act-u2-sympy-pivot-column-list)。

等价的循环写法是：从一个空列表开始，用 `append` 逐个添加 column：


```python
columns = []
for j in pivots:
    columns.append(A[:, j])
```


<a id="appcomp-sympy-products-lists"></a>

## null space 列表与 matrix-vector product

`A.nullspace()` 返回一个 Python 列表，其中是 null space 的一个 basis，每个 vector 都存为 SymPy column matrix。`basis[0]` 从非空列表中取出第一个 vector；`len(basis)` 统计 vector 个数，也就是 nullity。零 subspace 的 basis 列表是空列表 `[]`，这时不存在 `basis[0]`。


```python
import sympy as sp

A = sp.Matrix([
    [1, 0, 2],
    [0, 1, -1],
    [2, 1, 3],
])
basis = A.nullspace()
z = basis[0]
A * z
```

这里 `basis` 包含一个 vector，`z` 是 column `sp.Matrix([-2, 1, 1])`，`A * z` 是 $3\times1$ 的零 column。把一个平铺的列表传给 `sp.Matrix`，会得到一个 column matrix。两个数之间的 `*` 是普通乘法；一个数与一个 matrix 之间的 `*` 会缩放每个 entry；两个 SymPy matrix 之间的 `*` 表示 matrix multiplication。而对 NumPy 数组，matrix multiplication 用 `@`，`*` 表示逐元素乘法。`A * basis` 会报错：由 vector 组成的列表本身并不是 column matrix。

`z.shape` 给出 `(3, 1)`，即（rows, columns）。`z.T` 把这个 column 转置成 $1\times3$ 的 row。因此乘积 `z.T * A` 是一个 row，即使 `A * z` 为零，它也不一定为零。`sp.ones(3, 1)` 创建由三个 1 组成的 SymPy column；它一般与 `basis[0]` 是不同的 vector。在 [使用 SymPy 的 null space vector（U2-LO3、U2-LO4、U2-LO6）](2-4.md#act-u2-sympy-nullspace-list-product) 中练习这些区别。


<a id="appcomp-sympy-partials-hessian"></a>

## 一阶与二阶 partial derivative、gradient 与 Hessian

`sp.diff(f, x)` 对 `x` 求导，同时把其他符号视为常数。对 `x` 求两次导数用 `sp.diff(f, x, 2)`。在 `sp.diff(f, x, y)` 中，SymPy 先对 `x` 求导，再对 `y` 求导；这就是 $f_{xy}=(f_x)_y=\partial_y(\partial_x f)$。交换变量顺序，`sp.diff(f, y, x)` 计算 $f_{yx}=(f_y)_x=\partial_x(\partial_y f)$。对下面这个多项式，两个 mixed partial derivative 相等。


```python
import sympy as sp

x, y = sp.symbols("x y")
f = 3*x**2*y + 2*x - 3*y
fx, fy = sp.diff(f, x), sp.diff(f, y)
fxx = sp.diff(f, x, 2)
fxy = sp.diff(f, x, y)
fyx = sp.diff(f, y, x)
grad_f = sp.Matrix([fx, fy])
H = sp.hessian(f, (x, y))
Jf = sp.Matrix([f]).jacobian([x, y])
point = {x: 1, y: 2}

grad_f.subs(point), H.subs(point), Jf.shape
```

输出依次是 column $(14,0)$、matrix $\begin{bmatrix}12&6\\6&0\end{bmatrix}$ 和 `(1, 2)`。这里 `fxx` 是 `6*y`，两个 mixed partial derivative 都是 `6*x`。gradient 是 $2\times1$ 的 column，scalar function 的 Jacobian 是 $1\times2$ 的 row，Hessian 是 $2\times2$ 的。命令 `grad_f.jacobian([x, y])` 给出 Hessian：它的 $(i,j)$ entry 是把 $f_{x_i}$ 对 $x_j$ 求导，得到 $f_{x_i x_j}$。见 [在 SymPy 中读出一阶 partial derivative（U3-LO3）](3-3.md#act-u3-sympy-first-partials)、[在 SymPy 中读出重复与混合的 derivative（U3-LO3）](3-3.md#act-u3-sympy-second-partials) 和 [在 SymPy 中检查 gradient 的 Jacobian（U3-LO3）](3-3.md#act-u3-sympy-jacobian-of-gradient)。

**先对符号公式求导，再代入点。** 例如，`sp.diff(f, x).subs(point)` 是 `14`，而 `sp.diff(f.subs(point), x)` 是 `0`：后者是对常数 `2` 求导，因此丢失了 `f` 的局部变化。


<a id="appcomp-sympy-exact-local-model"></a>

## 精确分数与局部预测

`sp.Rational(1, 10)` 存储精确分数 $1/10$。像 `0.1` 这样的小数是浮点近似值。检查代数推导时，请保留精确的 SymPy 值；需要数值数组时再转换为 NumPy。


```python
import sympy as sp

x, y = sp.symbols("x y")
F = sp.Matrix([x + y**2, y])
J = F.jacobian([x, y])
a = sp.Matrix([0, sp.Rational(1, 2)])
h = sp.Matrix([sp.Rational(1, 10), -sp.Rational(1, 10)])
point = {x: a[0], y: a[1]}
Fa = F.subs(point)
Ja = J.subs(point)
predicted = Fa + Ja*h
actual = F.subs({x: a[0] + h[0], y: a[1] + h[1]})

predicted, actual, actual - predicted
```

三个 columns 分别是 $(1/4,2/5)$、$(13/50,2/5)$ 和 $(1/100,0)$。`Ja*h` 是预测的变化量；再加上 `Fa` 就得到预测的输出。这里的差是精确的，因为所有输入都是精确值。见 [在 SymPy 中读出局部 linear 预测（U3-LO5）](3-4.md#act-u3-sympy-local-linear-prediction)。对 `Ja` 使用 `Ja.rref()` 或 `Ja.nullspace()`，就是把第 2 单元的命令用在 derivative matrix 上；null space 中的方向给出零的一阶变化，但实际的 nonlinear 变化不一定为零。


<a id="appcomp-sympy-loss-chain-step"></a>

## scalar loss、chain rule 检查与下降步

使用 column 形式的 residual $R=X\mathbf w-\mathbf y$。乘积 `R.T * R` 是 $1\times1$ 的 matrix；用索引 `[0]` 取出其中的 scalar entry 后再求导。这个例子使用总平方误差，没有对观测值取平均。


```python
import sympy as sp

w1, w2 = sp.symbols("w1 w2")
X = sp.Matrix([[1, 0], [0, 1], [1, 1]])
y_data = sp.Matrix([1, 2, 2])
w = sp.Matrix([w1, w2])
R = X*w - y_data
loss = (R.T*R)[0]
grad_loss = sp.Matrix([sp.diff(loss, w1), sp.diff(loss, w2)])
Jloss = sp.Matrix([loss]).jacobian([w1, w2])
chain_row = 2*R.T*X
check = sp.simplify(Jloss - chain_row)
point = {w1: 1, w2: 1}
g0 = grad_loss.subs(point)
w_next = sp.Matrix([1, 1]) - sp.Rational(1, 10)*g0
next_point = {w1: w_next[0], w2: w_next[1]}

check, w_next, loss.subs(next_point), grad_loss.subs(next_point)
```

输出依次是 $1\times2$ 的零 row、column $(1,6/5)$、scalar $17/25$，以及新的 gradient $(2/5,-6/5)$。零 row 验证了 chain rule 公式 $J_{\mathcal L}=2R^TX$。`sp.simplify` 尝试化简一个表达式（或 matrix 的每个 entry）；结果为零就证明定义它的那个差为零。但化简后不为零，本身并不能证明两个表达式不同。如果比较单项式之和更方便，可以用 `sp.expand(loss)` 展开多项式。

把各 component 的公式代入外层 function，就得到 composition，如 [在 SymPy 中检查 chain rule（U3-LO6）](3-5.md#act-u3-sympy-chain-rule-check) 所示。对 composition 求导，并与 chain rule 的 matrix product 比较；比较时，外层 derivative 要在内层的输出处取值。做下降步时，先求一次符号 gradient，再在每个新的点上代入求值；不要每一步都重复使用 `g0`。步长过大时 loss 可能反而增加。见 [通过预测对 loss 求导（U3-LO6）](3-5.md#act-u3-prediction-loss-chain-rule)、[从符号 gradient 到下降步（U3-LO9）](3-6.md#act-u3-sympy-gradient-descent-step) 和 [用一步改进模型的预测（U3-LO8、U3-LO9）](3-6.md#act-u3-prediction-loss-descent)。


```python
import sympy as sp
import numpy as np

x, y = sp.symbols("x y")

F = sp.Matrix([
    x**2 * y,
    x * sp.exp(y)
])

J = F.jacobian([x, y])
J_at_a = J.subs({x: 1.0, y: 0.0})
J_at_a = np.array(J_at_a, dtype=float)
sp.diff(x**3 + x*y, x)
```


```python
B = sp.Matrix([[1, 2, 3],
               [2, 4, 6],
               [0, 1, 1]])

B.rref()
B.nullspace()
sp.eye(3)

A = [[1, 2, 3],
     [2, 4, 6],
     [0, 1, 1]]
sp.Matrix(A).nullspace()
```

## 符号

`sp.symbols("x y")`

**读作**：创建符号变量。

**Shape/返回值**：符号。

**用途**：符号公式。

## 符号 matrix

`sp.Matrix([...])`

**读作**：符号 vector 或 matrix。

**Shape/返回值**：一个 SymPy Matrix。

**用途**：精确的 linear algebra。

## Jacobian

`F.jacobian([x, y])`

**读作**：把每个输出 component 依次对给定顺序的变量求导。

**Shape/返回值**：一个 SymPy Matrix。

**用途**：local linearization。

## 符号 derivative

`sp.diff(f, x)`

**读作**：对符号表达式关于 `x` 求导。

**Shape/返回值**：一个符号表达式。

**用途**：一阶 partial derivative；用 `sp.diff(f, x, 2)` 求重复的 partial derivative；用 `sp.diff(f, y, x)` 求 mixed partial derivative。

## 代入

`J.subs({...})`

**读作**：代入数值。

**Shape/返回值**：符号表达式或数值表达式。

**用途**：在某一点处求值。

## 转换为 NumPy

`np.array(J_at_a, dtype=float)`

**读作**：转换为 NumPy 数组。

**Shape/返回值**：一个 NumPy 数组。

**用途**：数值 matrix multiplication。

## reduced row echelon form

`M.rref()`

**读作**：精确计算 reduced row echelon form。

**输出**：一个二元组 `(R, pivots)`。

**用途**：pivot columns、free variables 与解集。

**注意**：pivot 索引从零开始；0 表示第一个 column。

## null space

`M.nullspace()`

**读作**：返回 null space 的一个 basis。

**Shape/返回值**：由 SymPy column vector 组成的列表。

**用途**：精确的 null space 方向。

## 符号 identity matrix

`sp.eye(n)`

**读作**：SymPy 中的 $n\times n$ identity matrix。

**Shape/返回值**：一个 SymPy Matrix。

**用途**：精确的 matrix 示例。

要从精确的 SymPy 计算切换到数值 NumPy 计算，请用 `np.array(..., dtype=float)` 转换，并用 NumPy 的 `@` 运算符做 matrix multiplication。精确的 SymPy matrix 相乘不需要这一步转换。
