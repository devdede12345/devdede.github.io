# C.4 第4章：应用、几何与计算题解答

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/app-sol-u4-applied-computational.html)。


<a id="app-sol-u4-applied-computational"></a>

下面是第 4 单元末尾补充的应用与计算解读练习的解答提要。


<a id="sol-u4-review-orthogonal-coordinates"></a>

## orthogonal coordinates 与 projection

[orthogonal coordinates 与 projection](4-6.md#act-u4-review-orthogonal-coordinates) 的解答。

各个 column 的长度为 $1$，并且


$$
\mathbf{q}_1^T\mathbf{q}_2
        =
        \frac12(1-1)
        =
        0.
$$


因此


$$
Q^TQ=I_2.
$$


coordinate vector 为


$$
\mathbf{c}
        =
        Q^T\mathbf{x}
        =
        \begin{bmatrix}
        \mathbf{q}_1^T\mathbf{x}\\
        \mathbf{q}_2^T\mathbf{x}
        \end{bmatrix}
        =
        \begin{bmatrix}
        2\sqrt{2}\\
        \sqrt{2}
        \end{bmatrix}.
$$


用这些 coordinates 组合 $Q$ 的 columns，得到


$$
\widehat{\mathbf{x}}
        =
        Q\mathbf{c}
        =
        2\sqrt{2}\mathbf{q}_1
        +
        \sqrt{2}\mathbf{q}_2
        =
        \begin{bmatrix}
        3\\
        1\\
        0
        \end{bmatrix}.
$$


residual 为


$$
\mathbf{r}
        =
        \mathbf{x}-\widehat{\mathbf{x}}
        =
        \begin{bmatrix}
        0\\
        0\\
        2
        \end{bmatrix}.
$$


由于 $Q$ 的两个 columns 的第三个 coordinate 都是 $0$，


$$
Q^T\mathbf{r}
        =
        \begin{bmatrix}
        0\\
        0
        \end{bmatrix}.
$$


乘法 $Q^T\mathbf{x}$ 给出 $\mathbf{x}$ 在各个 orthonormal 方向上的“得分”；乘法 $Q\mathbf{c}$ 用得到的 coordinates 把这些方向组合起来。vector $\mathbf{c}$ 存放 coordinates，预期的 vector 为


$$
\widehat{\mathbf{x}}
        =
        Q\mathbf{c}.
$$


<a id="sol-u4-review-gram-schmidt-step"></a>

## Gram–Schmidt 的一步 column 运算

[Gram–Schmidt 的一步 column 运算](4-6.md#act-u4-review-gram-schmidt-step) 的解答。

projection coefficient 为


$$
r_{12}
        =
        \mathbf{q}_1^T\mathbf{a}_2
        =
        \frac{2}{\sqrt{2}}
        =
        \sqrt{2}.
$$


因此


$$
\mathbf{p}_2
        =
        r_{12}\mathbf{q}_1
        =
        \sqrt{2}
        \frac{1}{\sqrt{2}}
        \begin{bmatrix}
        1\\
        1\\
        0
        \end{bmatrix}
        =
        \begin{bmatrix}
        1\\
        1\\
        0
        \end{bmatrix}.
$$


residual 为


$$
\mathbf{v}_2
        =
        \mathbf{a}_2-\mathbf{p}_2
        =
        \begin{bmatrix}
        1\\
        -1\\
        1
        \end{bmatrix}.
$$


它的长度为


$$
r_{22}
        =
        \|\mathbf{v}_2\|
        =
        \sqrt{3}.
$$


因此


$$
\mathbf{q}_2
        =
        \frac{1}{\sqrt{3}}
        \begin{bmatrix}
        1\\
        -1\\
        1
        \end{bmatrix}.
$$


orthogonality 检查给出


$$
\mathbf{q}_1^T\mathbf{q}_2
        =
        \frac{1}{\sqrt{6}}
        (1-1+0)
        =
        0.
$$


如果 $r_{22}=0$，则 $\mathbf{v}_2=\mathbf{0}$。这说明 column $\mathbf{a}_2$ 已经位于前面方向的 span 中，不会产生新的单位方向。


<a id="sol-u4-orthogonal-basis-coefficients"></a>

## orthogonal basis 的 coefficients

这些 vectors 两两 orthogonal。coefficients 为

$$
\begin{aligned}
\frac{\mathbf{x} \cdot \mathbf{f}_1}{\mathbf{f}_1 \cdot \mathbf{f}_1} &= 2, \\
\frac{\mathbf{x} \cdot \mathbf{f}_2}{\mathbf{f}_2 \cdot \mathbf{f}_2} &= 1, \\
\frac{\mathbf{x} \cdot \mathbf{f}_3}{\mathbf{f}_3 \cdot \mathbf{f}_3} &= 2.
\end{aligned}
$$


所以 $\mathbf{x} = 2\mathbf{f}_1 + \mathbf{f}_2 + 2\mathbf{f}_3$。orthogonality 让交叉项消失。


<a id="sol-u4-projection-line-residual"></a>

## 到直线上的 projection

$\mathbf{x} \cdot \mathbf{u} = 5$，$\mathbf{u} \cdot \mathbf{u} = 5$，所以 $\operatorname{proj}_L(\mathbf{x}) = \mathbf{u} = \begin{bmatrix}1\\2\end{bmatrix}$。residual 为 $\begin{bmatrix}2\\-1\end{bmatrix}$，它与 $\mathbf{u}$ 的 dot product 为 $2 - 2 = 0$。residual 就是 $\mathbf{x}$ 中垂直于直线的部分。


<a id="sol-u4-colspace-orthogonal-complement"></a>

## column space 的 orthogonal complement

$A^T\mathbf{r} = \begin{bmatrix}0\\0\end{bmatrix}$，因此 $\mathbf{r}$ 与 $A$ 的每个 column 都 orthogonal。orthogonal complement 为 $\operatorname{span}\{\begin{bmatrix}-1\\-1\\1\end{bmatrix}\}$，它正是 $A^T$ 的 null space。


<a id="sol-u4-projection-plane-normal"></a>

## 到平面上的 projection

normal vector 为 $\mathbf{n} = \begin{bmatrix}1\\1\\1\end{bmatrix}$。由于 $\mathbf{p} \cdot \mathbf{n} = 7$，$\mathbf{n} \cdot \mathbf{n} = 3$，

$$
\operatorname{proj}_U(\mathbf{p}) = \mathbf{p} - (7/3)\mathbf{n}
          =
          \begin{bmatrix}-4/3\\-1/3\\5/3\end{bmatrix}.
$$

的各 entry 之和为 0，所以投影点位于 $U$ 中。


<a id="sol-u4-unreachable-target-closest-output"></a>

## 不可达到的目标与最近的输出

$A$ 的输出形如 $(x_1, x_2, x_1+x_2)$。目标的前两个 entry 迫使 $x_1 = 2$、$x_2 = 1$，这会让第三个 entry 等于 $3$，而不是 $5$。

$A^T A = \begin{bmatrix}2& 1\\1& 2\end{bmatrix}$，$A^T\mathbf{b} = \begin{bmatrix}7\\6\end{bmatrix}$。

解得 $\hat{\mathbf{x}} = \begin{bmatrix}8/3\\5/3\end{bmatrix}$。于是

$$
A\hat{\mathbf{x}} =
          \begin{bmatrix}8/3\\5/3\\13/3\end{bmatrix},
$$


$$
\mathbf{r} =
          \begin{bmatrix}-2/3\\-2/3\\2/3\end{bmatrix},
$$

并且 $A^T\mathbf{r} = \begin{bmatrix}0\\0\end{bmatrix}$。


<a id="sol-u4-regression-design-residual"></a>

## 回归的 design matrix 与 residual

$X = \begin{bmatrix}1& 0\\1& 1\\1& 2\end{bmatrix}$，$\mathbf{y} = \begin{bmatrix}1\\2\\2\end{bmatrix}$。

$X^T X = \begin{bmatrix}3& 3\\3& 5\end{bmatrix}$，$X^T\mathbf{y} = \begin{bmatrix}5\\6\end{bmatrix}$。

解得 $\boldsymbol{\beta} = \begin{bmatrix}7/6\\1/2\end{bmatrix}$。拟合值为 $\begin{bmatrix}7/6\\5/3\\13/6\end{bmatrix}$。residual 为 $\begin{bmatrix}-1/6\\1/3\\-1/6\end{bmatrix}$，并且 $X^T\mathbf{r} = \begin{bmatrix}0\\0\end{bmatrix}$。


<a id="sol-u4-code-residual-orthogonality"></a>

## 代码解读：residual orthogonality

索引 `[0]` 取出 `np.linalg.lstsq` 返回的 least-squares coefficient vector。

coefficient vector 为

$$
\widehat{\mathbf{x}}
          =
          \begin{bmatrix}
          8/3\\
          5/3
          \end{bmatrix}.
$$


fitted vector 为

$$
\widehat{\mathbf{b}}
          =
          A\widehat{\mathbf{x}}
          =
          \begin{bmatrix}
          8/3\\
          5/3\\
          13/3
          \end{bmatrix},
$$


residual 为

$$
\mathbf{r}
          =
          \mathbf{b}-\widehat{\mathbf{b}}
          =
          \begin{bmatrix}
          -2/3\\
          -2/3\\
          2/3
          \end{bmatrix}.
$$


表达式 `A.T @ r` 检查

$$
A^T\mathbf{r}=\mathbf{0},
$$

因此它检查 residual 是否与 $A$ 的每个 column orthogonal。很小的 entry 来自浮点舍入。

residual 不为零：

$$
\|\mathbf{r}\|
          =
          \frac{2}{\sqrt{3}}
          \approx
          1.15470.
$$


这并不说明 least squares 失败了。目标不可达到，所以最近的可达到输出仍有非零的 residual。


<a id="sol-u4-debug-wrong-residual-check"></a>

## 调试：错误的 residual 检查

matrix $A$ 的 shape 为 $m\times n$，transpose $A^T$ 的 shape 为 $n\times m$，$\mathbf{r}$ 的长度为 $m$。因此

$$
A^T\mathbf{r}
$$

是有定义的，长度为 $n$。而乘积 $A\mathbf{r}$ 通常没有定义，因为 $A$ 需要长度为 $n$ 的输入，而不是 $m$。

即使维数碰巧相符，$A\mathbf{r}$ 构成的也是 $A$ 各个 column 的 linear combination，而不是收集 $\mathbf{r}$ 与各个 column 的 dot product。

正确的条件是

$$
A^T\mathbf{r}=\mathbf{0}.
$$


对应的数值 Boolean 检查是


```python
np.allclose(A.T @ r, np.zeros(A.shape[1]))
```


<a id="sol-u4-rank-nonunique-coefficients"></a>

## rank 与不唯一的 coefficients

$A\mathbf{z} = \mathbf{0}$，所以 $\mathbf{z}$ 是一个 null space 方向。因此

$$
A(\hat{\mathbf{x}} + 5\mathbf{z}) = A\hat{\mathbf{x}} + 5A\mathbf{z} = A\hat{\mathbf{x}}.
$$


coefficient vector 可以改变，而 fitted vector 保持不变。之所以会这样，是因为第三个 column 等于前两个 columns 之和。


<a id="sol-u4-qr-code-reading"></a>

## 读懂 $QR$ least-squares 代码

由于 $A$ 的 shape 为 $3\times2$，reduced $QR$ 给出

$$
Q:3\times2,
          \qquad
          R:2\times2.
$$


第一个 Boolean 检查验证

$$
Q^TQ=I_2,
$$

第二个 Boolean 检查验证

$$
QR=A.
$$


solve 计算的是化简后的方程组

$$
R\widehat{\mathbf{x}}
          =
          Q^T\mathbf{b}.
$$


两种方法都返回

$$
\widehat{\mathbf{x}}
          =
          \begin{bmatrix}
          8/3\\
          5/3
          \end{bmatrix}
$$

（在舍入误差范围内），因此最后的比较结果为 `True`。

两者一致并不意味着 $A\mathbf{x}=\mathbf{b}$ 有精确解，residual 并不为零。

$QR$ 分解允许把 $Q$ 的某个 column 与 $R$ 的对应 row 同时变号。因此数值软件返回的符号可能与手算结果不同，但仍然满足

$$
Q^TQ=I
          \qquad\text{and}\qquad
          QR=A.
$$


<a id="sol-u5-fixed-hidden-layer-design-matrix"></a>

## 固定 feature 的 design matrix

**学习目标**：U4-LO5。

对 $t=-1,0,1$，design matrix 为

$$
A=
          \begin{bmatrix}
          1&\tanh(-1)&\tanh(-2)&\tanh(0)\\
          1&\tanh(0)&\tanh(-1)&\tanh(1)\\
          1&\tanh(1)&\tanh(0)&\tanh(2)
          \end{bmatrix}.
$$

被训练的 vector 是

$$
\mathbf{c}=
          \begin{bmatrix}
          c_0\\
          c_1\\
          c_2\\
          c_3
          \end{bmatrix}.
$$


这是一个 least-squares 问题：预测 vector 是 $A\mathbf{c}$，训练就是选择 $\mathbf{c}$ 使 $A\mathbf{c}$ 接近 $\mathbf{y}$。作为 $t$ 的 function，这个模型不是 linear 的，因为它包含 $\tanh(t)$、$\tanh(t-1)$ 和 $\tanh(t+1)$；但作为 $\mathbf{c}$ 的 function，它是 linear 的，这正是 least squares 适用的原因。

