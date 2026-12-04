# C.6 第6章：应用、几何与计算题解答

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/app-u6-applied-solutions.html)。


<a id="app-u6-applied-solutions"></a>

下面是[练习](6-7.md#u6-exercises)末尾补充的应用与计算解读练习的解答提要。


<a id="sol-u6-recap-choosing-candidates-equations"></a>

## 选择候选点与方程

[选择候选点与方程](6-7.md#act-u6-recap-choosing-candidates-equations) 的解答。

对矩形，先求解

$$
\nabla f(x,y)=\mathbf{0}
$$

得到内部的 critical point。再把 $f$ 分别限制到四条边上，求出各边上的单变量 critical point，并把所有端点和顶点都包括进来。在每个候选点处计算 $f$ 的值并加以比较。

有一个等式 constraint 时，把

$$
\nabla f(\mathbf{x})
          =
          \lambda\nabla g(\mathbf{x})
$$

与

$$
g(\mathbf{x})=k.
$$

联立求解。在得到的每个候选点处计算 $f$，若要求 absolute extrema，就比较这些值。

有两个等式 constraints 时，把

$$
g_1(\mathbf{x})=k_1,
          \qquad
          g_2(\mathbf{x})=k_2.
$$

与

$$
\nabla f(\mathbf{x})
          =
          \lambda_1\nabla g_1(\mathbf{x})
          +
          \lambda_2\nabla g_2(\mathbf{x})
$$

联立求解。同样，在所有候选点处计算 $f$ 并比较这些值。

对区域 $g(\mathbf{x})\leq k$，在满足 $g(\mathbf{x})<k$ 的可行内部点处求解

$$
\nabla f(\mathbf{x})=\mathbf{0}
$$

在 boundary 上，求解

$$
\nabla f(\mathbf{x})
          =
          \lambda\nabla g(\mathbf{x}),
          \qquad
          g(\mathbf{x})=k.
$$

比较所有内部候选点和 boundary 候选点。由于该区域是 closed 且 bounded 的，当 $f$ 连续时，由 [extreme value theorem](6-1.md#thm-u6-extreme-value)，absolute extrema 存在。


<a id="sol-u6-recap-quadratic-form-three-readings"></a>

## 一个 quadratic form 的三种解读

[一个 quadratic form 的三种解读](6-7.md#act-u6-recap-quadratic-form-three-readings) 的解答。

$B$ 的 characteristic polynomial 为

$$
\det(B-\lambda I)
          =
          (5-\lambda)^2-16
          =
          (\lambda-9)(\lambda-1).
$$

因此 eigenvalues 为

$$
\lambda_1=9,
          \qquad
          \lambda_2=1.
$$

对应的单位 eigenvectors 为

$$
\mathbf{v}_1
          =
          \frac1{\sqrt2}
          \begin{bmatrix}
          1\\
          1
          \end{bmatrix},
          \qquad
          \mathbf{v}_2
          =
          \frac1{\sqrt2}
          \begin{bmatrix}
          1\\
          -1
          \end{bmatrix}.
$$


由 [unit sphere 上 symmetric quadratic form 的极值](6-3.md#fact-u6-maximum-stretch-eigenvectors) 这一事实，

$$
\max_{\|\mathbf{x}\|=1}q_B(\mathbf{x})=9
$$

在 $\mathbf{v}_1$ 方向取得，而

$$
\min_{\|\mathbf{x}\|=1}q_B(\mathbf{x})=1
$$

在 $\mathbf{v}_2$ 方向取得。

我们计算

$$
A^TA
          =
          \begin{bmatrix}
          1 & 2\\
          2 & 1
          \end{bmatrix}
          \begin{bmatrix}
          1 & 2\\
          2 & 1
          \end{bmatrix}
          =
          \begin{bmatrix}
          5 & 4\\
          4 & 5
          \end{bmatrix}
          =
          B.
$$

因此 $A$ 的 singular values 为

$$
\sigma_1=\sqrt9=3,
          \qquad
          \sigma_2=\sqrt1=1,
$$

right singular directions 是 $\mathbf{v}_1$ 和 $\mathbf{v}_2$。特别地，

$$
\max_{\|\mathbf{x}\|=1}\|A\mathbf{x}\|=3.
$$


由于

$$
C=\frac12B,
$$

covariance matrix 有相同的 eigenvectors，其 eigenvalues 为

$$
\frac92
          \qquad\text{and}\qquad
          \frac12.
$$

因此 $\mathbf{v}_1$ 是第一个 principal direction，$\mathbf{v}_2$ 是第二个 principal direction。它们捕获的变异分别为 $9/2$ 和 $1/2$。

第一个 principal direction 捕获的变异占中心化后总变异的比例为

$$
\frac{9/2}{9/2+1/2}
          =
          \frac9{10}
$$


出现相同的方向，是因为所分析的三个 symmetric matrix 为

$$
B,\qquad A^TA=B,\qquad C=\frac12B.
$$

把 matrix 乘以正的 scalar 会改变它的 eigenvalues，但不改变它的 eigenvectors。


<a id="sol-u6-checkpoint-candidate-table-rectangle"></a>

## 矩形上的候选点表

gradient 为

$$
\nabla f(x,y)=
          \begin{bmatrix}
          2x-2\\
          2y+4
          \end{bmatrix}.
$$

内部 critical point 为

$$
(1,-2),
$$

以及

$$
f(1,-2)=-5.
$$


在边 $x=0$，

$$
f(0,y)=y^2+4y,
$$

上，boundary critical point 为 $y=-2$，得到点 $(0,-2)$，函数值 $-4$。

在边 $x=3$，

$$
f(3,y)=y^2+4y+3,
$$

上，boundary critical point 为 $y=-2$，得到点 $(3,-2)$，函数值 $-1$。

在边 $y=-3$，

$$
f(x,-3)=x^2-2x-3,
$$

上，boundary critical point 为 $x=1$，得到点 $(1,-3)$，函数值 $-4$。

在边 $y=1$，

$$
f(x,1)=x^2-2x+5,
$$

上，boundary critical point 为 $x=1$，得到点 $(1,1)$，函数值 $4$。

各顶点处的值为

$$
f(0,-3)=-3,\qquad
          f(3,-3)=0,\qquad
          f(0,1)=5,\qquad
          f(3,1)=8.
$$

因此 absolute minimum 值在

$$
(1,-2),
$$

处取得，为

$$
-5
$$

absolute maximum 值在

$$
(3,1).
$$

处取得，为

$$
8
$$


<a id="sol-u6-checkpoint-parallel-gradients-circle"></a>

## 圆上平行的 gradient

使用

$$
g(x,y)=x^2+y^2.
$$

于是

$$
\nabla f=
          \begin{bmatrix}
          3\\
          4
          \end{bmatrix},
          \qquad
          \nabla g=
          \begin{bmatrix}
          2x\\
          2y
          \end{bmatrix}.
$$

Lagrange 方程为

$$
3=2\lambda x,
          \qquad
          4=2\lambda y,
          \qquad
          x^2+y^2=25.
$$


前两个方程说明

$$
\begin{bmatrix}
          x\\
          y
          \end{bmatrix}
$$

与

$$
\begin{bmatrix}
          3\\
          4
          \end{bmatrix}.
$$

平行，因为

$$
\left\|
          \begin{bmatrix}
          3\\
          4
          \end{bmatrix}
          \right\|=5,
$$

带约束的 critical point 为

$$
(3,4)
          \quad\text{and}\quad
          (-3,-4).
$$


function 值为

$$
f(3,4)=25,
          \qquad
          f(-3,-4)=-25.
$$

因此 absolute maximum 在 $(3,4)$ 处取得，为 $25$；absolute minimum 在 $(-3,-4)$ 处取得，为 $-25$。

几何上，$\nabla f$ 指向 $f$ 增长最快的方向，而 $\nabla g$ 与圆垂直。在最大值点和最小值点处，这两个方向平行或反向平行。


<a id="sol-u6-checkpoint-quadratic-form-unit-circle"></a>

## 单位圆上的 quadratic form

对

$$
\mathbf{x}=
          \begin{bmatrix}
          x\\
          y
          \end{bmatrix},
$$

我们有

$$
q(\mathbf{x})
          =
          \mathbf{x}^T
          \begin{bmatrix}
          5&0\\
          0&2
          \end{bmatrix}
          \mathbf{x}
          =
          5x^2+2y^2.
$$

在单位圆

$$
x^2+y^2=1.
$$


上，最大值 $5$ 在以下点处取得：

$$
\mathbf{x}=
          \begin{bmatrix}
          1\\
          0
          \end{bmatrix}
          \quad\text{and}\quad
          \mathbf{x}=
          \begin{bmatrix}
          -1\\
          0
          \end{bmatrix}.
$$

最小值 $2$ 在以下点处取得：

$$
\mathbf{x}=
          \begin{bmatrix}
          0\\
          1
          \end{bmatrix}
          \quad\text{and}\quad
          \mathbf{x}=
          \begin{bmatrix}
          0\\
          -1
          \end{bmatrix}.
$$

这正是 $B$ 的 eigenvalues 与 eigenvectors：eigenvalues 为 $5$ 和 $2$，对应的 eigenvector 方向为 $\mathbf{e}_1$ 和 $\mathbf{e}_2$。


<a id="sol-u6-checkpoint-maximum-stretch-matrix"></a>

## matrix 的 maximum stretch

由于 $A$ 是 symmetric 的，

$$
A^TA=A^2.
$$

计算

$$
A^TA
          =
          \begin{bmatrix}
          1&2\\
          2&1
          \end{bmatrix}
          \begin{bmatrix}
          1&2\\
          2&1
          \end{bmatrix}
          =
          \begin{bmatrix}
          5&4\\
          4&5
          \end{bmatrix}.
$$


eigenvectors

$$
\frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          1
          \end{bmatrix}
          \quad\text{and}\quad
          \frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          -1
          \end{bmatrix}
$$

对应的 eigenvalues 分别为 $9$ 和 $1$。因此 singular values 为

$$
3
          \quad\text{and}\quad
          1.
$$

最大的 singular value 是 $3$，所以

$$
\max_{\|\mathbf{x}\|=1}\|A\mathbf{x}\|=3.
$$

被拉伸得最多的输入方向是

$$
\frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          1
          \end{bmatrix}.
$$


<a id="sol-u6-checkpoint-reading-svd"></a>

## 读懂 SVD

非零的 singular values 为

$$
5
          \quad\text{and}\quad
          2.
$$

这个 matrix 的 rank 为

$$
2.
$$

对正的 singular values 使用

$$
A\mathbf{v}_i=\sigma_i\mathbf{u}_i
$$

对零方向使用 $A\mathbf{v}_i=\mathbf{0}$，得到

$$
A\mathbf{v}_1=
          5
          \begin{bmatrix}
          1\\
          0
          \end{bmatrix}
          =
          \begin{bmatrix}
          5\\
          0
          \end{bmatrix},
$$



$$
A\mathbf{v}_2=
          2
          \begin{bmatrix}
          0\\
          1
          \end{bmatrix}
          =
          \begin{bmatrix}
          0\\
          2
          \end{bmatrix},
$$

以及

$$
A\mathbf{v}_3=\mathbf{0}.
$$


被遗忘的输入方向是

$$
\mathbf{v}_3=
          \frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          -1\\
          0
          \end{bmatrix}.
$$

被传递的输入方向是

$$
\mathbf{v}_1=
          \frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          1\\
          0
          \end{bmatrix}
$$

以及

$$
\mathbf{v}_2=
          \begin{bmatrix}
          0\\
          0\\
          1
          \end{bmatrix}.
$$


<a id="sol-u6-checkpoint-fundamental-subspaces-svd"></a>

## 由 SVD 得到 fundamental subspaces

由于 rank 为 $2$，前两个 right singular vectors 构成 row space 的一个 orthonormal basis：

$$
\operatorname{row}(A)
          =
          \operatorname{span}
          \left\{
          \frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          1\\
          0
          \end{bmatrix},
          \begin{bmatrix}
          0\\
          0\\
          1
          \end{bmatrix}
          \right\}.
$$

剩下的那个 right singular vector 给出 null space：

$$
\operatorname{null}(A)
          =
          \operatorname{span}
          \left\{
          \frac{1}{\sqrt2}
          \begin{bmatrix}
          1\\
          -1\\
          0
          \end{bmatrix}
          \right\}.
$$


前两个 left singular vectors 构成 column space 的一个 orthonormal basis：

$$
\operatorname{col}(A)
          =
          \operatorname{span}
          \left\{
          \begin{bmatrix}
          1\\
          0
          \end{bmatrix},
          \begin{bmatrix}
          0\\
          1
          \end{bmatrix}
          \right\}
          =
          \mathbb R^2.
$$

由于 $A$ 有两个 rows，且 rank 为 $2$，

$$
\operatorname{null}(A^T)=\{\mathbf{0}\},
$$

它的 basis 是空集。

各 dimension 为

$$
\dim(\operatorname{row}(A))=2,
          \qquad
          \dim(\operatorname{null}(A))=1,
$$

以及

$$
2+1=3,
$$

这与 $2\times 3$ matrix 的 rank-nullity 定理一致。此外，

$$
\dim(\operatorname{col}(A))=2,
          \qquad
          \dim(\operatorname{null}(A^T))=0,
$$

以及

$$
2+0=2.
$$


<a id="sol-u6-checkpoint-two-constraints-sphere"></a>

## sphere 上的两个 constraints

feasible set 是 unit sphere 与平面

$$
x+y+z=0.
$$

的交线，它是一个圆，因此是 closed 且 bounded 的。由于 $f$ 连续，由 [extreme value theorem](6-1.md#thm-u6-extreme-value)，absolute extrema 存在。

令

$$
g_1(x,y,z)=x^2+y^2+z^2,
          \qquad
          g_2(x,y,z)=x+y+z.
$$

则

$$
\nabla g_1
          =
          2
          \begin{bmatrix}
            x\\
            y\\
            z
          \end{bmatrix},
          \qquad
          \nabla g_2
          =
          \begin{bmatrix}
            1\\
            1\\
            1
          \end{bmatrix}.
$$

在可行点处，

$$
\nabla g_1\cdot\nabla g_2
          =
          2(x+y+z)
          =
          0.
$$

两个 gradient 都不为零，因此它们 linearly independent。

定义

$$
L(x,y,z,\lambda,\mu)
          =
          x-y
          -
          \lambda(x^2+y^2+z^2-1)
          -
          \mu(x+y+z).
$$

方程为

$$
1=2\lambda x+\mu,
$$



$$
-1=2\lambda y+\mu,
$$



$$
0=2\lambda z+\mu,
$$

再加上两个 constraints。

把前三个方程相加，并利用 $x+y+z=0$，得到

$$
\mu=0.
$$

另外 $\lambda\ne0$，否则第一个方程不可能成立。因此

$$
x=\frac1{2\lambda},
          \qquad
          y=-\frac1{2\lambda},
          \qquad
          z=0.
$$

sphere constraint 给出

$$
\frac1{2\lambda^2}=1,
$$

所以

$$
\lambda=\pm\frac1{\sqrt2}.
$$


候选点为

$$
\frac1{\sqrt2}
          \begin{bmatrix}
            1\\
            -1\\
            0
          \end{bmatrix}
          \qquad\text{and}\qquad
          \frac1{\sqrt2}
          \begin{bmatrix}
            -1\\
            1\\
            0
          \end{bmatrix}.
$$

它们的 $f$ 值为

$$
\sqrt2\qquad\text{and}\qquad-\sqrt2.
$$

因此 absolute maximum 为 $\sqrt2$，absolute minimum 为 $-\sqrt2$。


<a id="sol-u6-checkpoint-principal-directions-centered-data"></a>

## 一组 centered data 的 principal directions

均值为

$$
\bar{\mathbf{x}}
          =
          \begin{bmatrix}
            1\\
            1
          \end{bmatrix}.
$$

因此

$$
Z=
          \begin{bmatrix}
            3&1\\
            1&3\\
            -3&-1\\
            -1&-3
          \end{bmatrix}.
$$


covariance matrix 为

$$
C
          =
          \frac14Z^TZ
          =
          \begin{bmatrix}
            5&3\\
            3&5
          \end{bmatrix}.
$$

eigenvalues 为

$$
\lambda_1=8,
          \qquad
          \lambda_2=2.
$$

对应的单位 eigenvectors 为

$$
\mathbf{v}_1
          =
          \frac1{\sqrt2}
          \begin{bmatrix}
            1\\
            1
          \end{bmatrix},
          \qquad
          \mathbf{v}_2
          =
          \frac1{\sqrt2}
          \begin{bmatrix}
            1\\
            -1
          \end{bmatrix}.
$$


因此

$$
V=
          \frac1{\sqrt2}
          \begin{bmatrix}
            1&1\\
            1&-1
          \end{bmatrix}.
$$

principal coordinate matrix 为

$$
T=ZV
          =
          \begin{bmatrix}
            2\sqrt2&\sqrt2\\
            2\sqrt2&-\sqrt2\\
            -2\sqrt2&-\sqrt2\\
            -2\sqrt2&\sqrt2
          \end{bmatrix}.
$$

此外，

$$
V^TCV
          =
          \begin{bmatrix}
            8&0\\
            0&2
          \end{bmatrix}.
$$


第一个 principal direction 捕获的变异占中心化后总变异的比例为

$$
\frac{\lambda_1}{\lambda_1+\lambda_2}
          =
          \frac8{8+2}
          =
          \frac45
$$


<a id="sol-u6-checkpoint-pca-reconstruction-regression"></a>

## PCA reconstruction 与回归

score 为

$$
t_1
          =
          \mathbf{v}_1^T\mathbf{z}_1
          =
          \frac4{\sqrt2}
          =
          2\sqrt2.
$$

因此

$$
\widehat{\mathbf{z}}_1
          =
          t_1\mathbf{v}_1
          =
          \begin{bmatrix}
            2\\
            2
          \end{bmatrix},
$$

以及

$$
\mathbf{r}_1
          =
          \begin{bmatrix}
            3\\
            1
          \end{bmatrix}
          -
          \begin{bmatrix}
            2\\
            2
          \end{bmatrix}
          =
          \begin{bmatrix}
            1\\
            -1
          \end{bmatrix}.
$$


我们验证

$$
\mathbf{r}_1\cdot\mathbf{v}_1
          =
          \frac1{\sqrt2}(1-1)
          =
          0.
$$

由于

$$
\bar{\mathbf{x}}
          =
          \begin{bmatrix}
            1\\
            1
          \end{bmatrix},
$$

重构得到的原始数据点为

$$
\widehat{\mathbf{x}}_1
          =
          \begin{bmatrix}
            3\\
            3
          \end{bmatrix}.
$$


PCA 直线过点 $(1,1)$，方向为 $(1,1)$，因此方程为

$$
y=x.
$$

对回归，

$$
m=\frac35,
          \qquad
          b=1-\frac35=\frac25.
$$

因此回归直线为

$$
\widehat y
          =
          \frac25+\frac35x.
$$


PCA 对两个 feature coordinates 一视同仁，最小化的是与直线垂直的 reconstruction residuals。回归把 $x$ 当作预测变量、$y$ 当作响应变量，最小化的是竖直方向的预测 residuals。两个目标不一定得到同一条直线。


<a id="sol-u6-checkpoint-redundant-features-singular-values"></a>

## 用 singular values 重新看冗余 features

计算

$$
X
          \begin{bmatrix}
          1\\
          1\\
          -1
          \end{bmatrix}
          =
          \begin{bmatrix}
          1+2-3\\
          2+4-6\\
          0+1-1\\
          1-1-0
          \end{bmatrix}
          =
          \begin{bmatrix}
          0\\
          0\\
          0\\
          0
          \end{bmatrix}.
$$

因此

$$
\begin{bmatrix}
          1\\
          1\\
          -1
          \end{bmatrix}
          \in \operatorname{null}(X).
$$


第三个 column 是前两个 columns 之和，所以这些 columns linearly dependent。前两个 columns 彼此不成倍数，因此

$$
\operatorname{rank}(X)=2.
$$

由于 $X$ 有 3 个 columns 而 rank 为 $2$，有一个 singular value 为零。

如果 $X\mathbf{c}=\mathbf{y}$，则

$$
X\left(\mathbf{c}+t
          \begin{bmatrix}
          1\\
          1\\
          -1
          \end{bmatrix}\right)
          =
          X\mathbf{c}
          +
          tX
          \begin{bmatrix}
          1\\
          1\\
          -1
          \end{bmatrix}
          =
          \mathbf{y}.
$$

所以不同的 coefficient vector 可以给出相同的输出。这正是第 2 单元中的不唯一性，现在由零 singular value 检测出来。


<a id="sol-u6-checkpoint-pca-from-svd"></a>

## 由 SVD 做 PCA

covariance eigenvalues 为

$$
\lambda_1
          =
          \frac{(4\sqrt2)^2}{4}
          =
          8,
          \qquad
          \lambda_2
          =
          \frac{(2\sqrt2)^2}{4}
          =
          2.
$$

因此

$$
\mathbf{v}_1
          =
          \frac1{\sqrt2}
          \begin{bmatrix}
            1\\
            1
          \end{bmatrix}
$$

是第一个 principal direction，

$$
\mathbf{v}_2
          =
          \frac1{\sqrt2}
          \begin{bmatrix}
            1\\
            -1
          \end{bmatrix}
$$

是第二个 principal direction。

principal coordinate matrix 为

$$
T=U_2\Sigma_2
          =
          \begin{bmatrix}
            2\sqrt2&\sqrt2\\
            2\sqrt2&-\sqrt2\\
            -2\sqrt2&-\sqrt2\\
            -2\sqrt2&\sqrt2
          \end{bmatrix}.
$$


只保留第一个 principal direction，得到

$$
\widehat Z_1
          =
          \sigma_1\mathbf{u}_1\mathbf{v}_1^T
          =
          \begin{bmatrix}
            2&2\\
            2&2\\
            -2&-2\\
            -2&-2
          \end{bmatrix}.
$$

捕获的比例为

$$
\frac{\sigma_1^2}
          {\sigma_1^2+\sigma_2^2}
          =
          \frac{32}{32+8}
          =
          \frac45.
$$

$T$ 的两个 columns 分别是第一、第二个 principal direction 的 score vector。

