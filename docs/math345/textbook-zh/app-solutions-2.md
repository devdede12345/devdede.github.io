# C.2 第2章：应用、几何与计算题解答

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/app-u2-applied-solutions.html)。


<a id="app-u2-applied-solutions"></a>

下面是第 2 单元末尾补充的应用与计算解读练习的解答提要。


<a id="sol-u2-applied-projection-forgotten-directions"></a>

## 代码中的 projection 与被遗忘的高度

matrix $P$ 保留前两个 coordinates，丢掉第三个：

$$
P
          \begin{bmatrix}
          x\\y\\z
          \end{bmatrix}
          =
          \begin{bmatrix}
          x\\y
          \end{bmatrix}.
$$

两个输入 $\mathbf{x}$ 与 $\mathbf{x}+6\mathbf{z}$ 的前两个 coordinates 相同，因此它们的输出相同。由于 $P\mathbf{z}=\mathbf{0}$，高度方向被遗忘了。rank 为 $2$，nullity 为 $1$，因此有两个输入方向被传递，一个输入方向被遗忘。


<a id="sol-u2-applied-reachable-outputs"></a>

## 由增广 rref 判断可达到的输出

对 $\mathbf{b}_1$，rref 为

$$
\left[
          \begin{array}{cc|c}
          1&0&1\\
          0&1&2\\
          0&0&0
          \end{array}
          \right],
$$

因此方程组是相容的，$\mathbf{x}=\begin{bmatrix}1\\2\end{bmatrix}$ 是一个解。

对 $\mathbf{b}_2$，rref 为

$$
\left[
          \begin{array}{cc|c}
          1&0&0\\
          0&1&0\\
          0&0&1
          \end{array}
          \right].
$$

最后一个 row 是 $[0\ 0\mid 1]$，意味着 $0=1$。因此 $\mathbf{b}_2$ 不可达到。竖线右侧出现 pivot 就表示方程组不相容。


<a id="sol-u2-applied-line-intersection-two-planes"></a>

## 由 rref 输出求交线

rref 给出

$$
x+\frac{5}{3}z=1,
          \qquad
          y-\frac{2}{3}z=0.
$$

令 $z=t$，则

$$
x=1-\frac{5}{3}t,
          \qquad
          y=\frac{2}{3}t.
$$


所以解集为

$$
\begin{bmatrix}
          x\\y\\z
          \end{bmatrix}
          =
          \begin{bmatrix}
          1\\0\\0
          \end{bmatrix}
          +
          t
          \begin{bmatrix}
          -5/3\\
          2/3\\
          1
          \end{bmatrix}.
$$

有一个 free parameter，所以解集是一条直线。几何上，它就是两个平面的交线。


<a id="sol-u2-applied-plane-through-three-points"></a>

## 用 null space 计算求过三点的平面

$M$ 的 rows 是平面内的位移 vector。$\operatorname{null}(M)$ 中的 vector 与这两个 rows 都垂直，因此它与平面垂直。输出给出

$$
\mathbf{n}
          =
          \begin{bmatrix}
          2\\-1\\1
          \end{bmatrix}.
$$


取 $P=(1,1,-2)$，平面方程为

$$
2(x-1)-(y-1)+(z+2)=0,
$$

即

$$
2x-y+z=-1.
$$


<a id="sol-u2-applied-null-space-basis-code"></a>

## 读懂代码中的 null space basis

vector

$$
\mathbf{z}
          =
          \begin{bmatrix}
          -1\\-1\\1
          \end{bmatrix}
$$

是一个输入方向。直接相乘得到 $A\mathbf{z}=\mathbf{0}$。如果 $A\mathbf{x}=\mathbf{y}$，则

$$
A(\mathbf{x}+t\mathbf{z})
          =
          A\mathbf{x}+tA\mathbf{z}
          =
          \mathbf{y}.
$$

因此不同的输入可以给出相同的输出。


<a id="sol-u2-applied-redundant-square-footage-features-code"></a>

## 代码中冗余的面积（平方英尺）features

对每个 row，方程

$$
X
          \begin{bmatrix}
          1\\1\\-1
          \end{bmatrix}
          =
          \mathbf{0}
$$

意味着

$$
\text{first-level area}+\text{second-level area}=\text{total area}
$$

rank 为 $2$，所以三个 feature columns 只包含两个独立方向。

两个 coefficient vector 相差一个 null space 方向：

$$
\mathbf{c}-\mathbf{c}_{\mathrm{alt}}
          =
          \begin{bmatrix}
          1\\1\\-1
          \end{bmatrix}.
$$

由于 $X\mathbf{z}=\mathbf{0}$，两个 coefficient vector 给出相同的预测。当 features 冗余时，单个 coefficient 的“重要性”并不能由预测 vector 唯一确定。


<a id="sol-u2-applied-difference-matrix-levels-changes"></a>

## 差分 matrix：水平与变化

乘积 $D\mathbf{x}$ 给出相邻项之差：

$$
5-2=3,
          \qquad
          9-5=4,
          \qquad
          10-9=1.
$$

给每个 entry 加上 $10$ 会改变水平，但不改变差分，因此前两个输出相同。由于

$$
D\mathbf{1}=\mathbf{0},
$$

常数方向被遗忘了。rank 为 $3$。由于 $D$ 有四个 columns，nullity 为 $1$。


<a id="sol-u2-applied-column-space-basis-debug"></a>

## 调试代码中的 column space basis

pivot 索引 `(0, 1)` 表示数学上的第 1、2 个 columns。row reduction 能找出 pivot 的位置，但 row operation 不会保留原来的 columns。$\operatorname{col}(A)$ 的 basis 必须取原 matrix $A$ 的 columns，而不是 $R$ 的 columns。

因此一个 basis 为

$$
\left\{
          \begin{bmatrix}
          1\\2\\0
          \end{bmatrix},
          \begin{bmatrix}
          2\\4\\1
          \end{bmatrix}
          \right\}.
$$


<a id="sol-u2-applied-invertibility-gallery-code"></a>

## 代码中的 invertibility 一览

$2\times 2$ matrix 当且仅当 determinant 非零时 invertible，也等价于它的 rank 为 $2$。invertible 的是第二、三、四个 matrix。第一个和第五个 matrix 是 singular 的，因为它们的 determinant 为 $0$，rank 为 $1$。

第一个 matrix

$$
\begin{bmatrix}
          0&0\\
          0&1
          \end{bmatrix}
$$

遗忘了 $x$ 方向：

$$
\begin{bmatrix}
          0&0\\
          0&1
          \end{bmatrix}
          \begin{bmatrix}
          1\\0
          \end{bmatrix}
          =
          \begin{bmatrix}
          0\\0
          \end{bmatrix}.
$$


第五个 matrix

$$
\begin{bmatrix}
          1&0\\
          0&0
          \end{bmatrix}
$$

遗忘了 $y$ 方向：

$$
\begin{bmatrix}
          1&0\\
          0&0
          \end{bmatrix}
          \begin{bmatrix}
          0\\1
          \end{bmatrix}
          =
          \begin{bmatrix}
          0\\0
          \end{bmatrix}.
$$


