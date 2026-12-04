# C.1 第1章：应用、几何与计算题解答

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/app-u1-applied-solutions.html)。


<a id="app-u1-applied-solutions"></a>

下面是[练习](1-6.md#u1-exercises)末尾的应用、几何与计算解读练习的解答提要。


<a id="sol-u1-applied-doc-vectors-cosine-distance"></a>

## 词频 vector 与 cosine similarity

我们有 $\|\mathbf{q}\|=\sqrt2$。对 $\mathbf{D}_1=(2,0,2)$，

$$
\mathbf{q}\cdot \mathbf{D}_1=4,\qquad \|\mathbf{D}_1\|=\sqrt8,
$$

所以

$$
\operatorname{cosim}(\mathbf{q},\mathbf{D}_1)=\frac{4}{\sqrt2\sqrt8}=1.
$$


对 $\mathbf{D}_2=(1,1,0)$，

$$
\mathbf{q}\cdot \mathbf{D}_2=1,\qquad \|\mathbf{D}_2\|=\sqrt2,
$$

所以

$$
\operatorname{cosim}(\mathbf{q},\mathbf{D}_2)=\frac{1}{\sqrt2\sqrt2}=\frac12.
$$

对 $\mathbf{D}_3=(0,2,0)$，$\mathbf{q}\cdot\mathbf{D}_3=0$，所以 $\operatorname{cosim}(\mathbf{q},\mathbf{D}_3)=0$。按 cosine similarity 的排名是 $\mathbf{D}_1,\mathbf{D}_2,\mathbf{D}_3$。

vector $\mathbf{D}_1$ 的 cosine similarity 为 $1$，因为 $\mathbf{D}_1=2\mathbf{q}$。文档 $\mathbf{D}_3$ 与 $\mathbf{q}$ orthogonal。从词表来看，$\mathbf{D}_3$ 只包含“matrix”，而 query 用到的是“linear”和“data”。

欧氏距离为

$$
\begin{aligned}
\operatorname{dist}(\mathbf{q},\mathbf{D}_1) &= \|\mathbf{q}-\mathbf{D}_1\| = \sqrt2, \\
\operatorname{dist}(\mathbf{q},\mathbf{D}_2) &= \|\mathbf{q}-\mathbf{D}_2\| = \sqrt2, \\
\operatorname{dist}(\mathbf{q},\mathbf{D}_3) &= \|\mathbf{q}-\mathbf{D}_3\| = \sqrt6.
\end{aligned}
$$

按距离排名，$\mathbf{D}_1$ 与 $\mathbf{D}_2$ 并列，其后是 $\mathbf{D}_3$。这与 cosine similarity 的排名 $\mathbf{D}_1,\mathbf{D}_2,\mathbf{D}_3$ 并不完全一致。


<a id="sol-u1-applied-weighted-average-values"></a>

## value vectors 的 weighted average

weighted average 为

$$
\frac14(10,0)+\frac14(0,10)+\frac12(10,10)=(2.5,0)+(0,2.5)+(5,5)=(7.5,7.5).
$$


它是一个 weighted average，因为所有 coefficients 都非负，且 $\frac14+\frac14+\frac12=1$。最大的权重是 $\frac12$，因此 $\mathbf{v}_3$ 获得的权重最大。


<a id="sol-u1-applied-attention-kq-scores"></a>

## 通往 attention 的桥梁：手算 score 与 $K\mathbf{q}$

dot products 为

$$
\mathbf{q}\cdot \mathbf{k}_{\mathrm{small}}=(1,1)\cdot (1,0)=1,
$$



$$
\mathbf{q}\cdot \mathbf{k}_{\mathrm{red}}=(1,1)\cdot (0,1)=1,
$$



$$
\mathbf{q}\cdot \mathbf{k}_{\mathrm{bird}}=(1,1)\cdot (1,1)=2.
$$


由于各个 key vector 是 $K$ 的 rows，

$$
K\mathbf{q}=
          \begin{pmatrix}1& 0\\ 0& 1\\ 1& 1\end{pmatrix}
          \begin{pmatrix}1\\ 1\end{pmatrix}
          =
          \begin{pmatrix}1\\ 1\\ 2\end{pmatrix}.
$$

$K\mathbf{q}$ 的各个 entry 就是各 row 与 $\mathbf{q}$ 的 dot product。这些 score 之和为 $4$，因此 $\boldsymbol{\alpha}=(\frac14,\frac14,\frac12)$。


<a id="sol-u1-applied-rows-measure-columns-contribute"></a>

## rows 负责测量，columns 负责贡献

按 row 的 dot product 视角得到

$$
A\mathbf{x}=
          \begin{pmatrix}
            (-1,4,-5)\cdot (2,-3,4)\\
            (3,1,-2)\cdot (2,-3,4)
          \end{pmatrix}
          =
          \begin{pmatrix}-34\\ -5\end{pmatrix}.
$$


按 column 组合的视角得到

$$
A\mathbf{x}
          =
          2\begin{pmatrix}-1\\ 3\end{pmatrix}
          -3\begin{pmatrix}4\\ 1\end{pmatrix}
          +
          4\begin{pmatrix}-5\\ -2\end{pmatrix}
          =
          \begin{pmatrix}-34\\ -5\end{pmatrix}.
$$

第一个 row 测量的是输入与 $(-1,4,-5)$ 的 dot product：$(-1,4,-5)\cdot \mathbf{x}$。coordinates $2,-3,4$ 则是 column 组合的 coefficients。


<a id="sol-u1-applied-unit-square-test"></a>

## 单位正方形的可视化

我们有

$$
A\mathbf{e}_1=\begin{pmatrix}2\\ 1\end{pmatrix},\qquad A\mathbf{e}_2=\begin{pmatrix}-1\\ 1\end{pmatrix}.
$$

以及

$$
A\begin{pmatrix}1\\1\end{pmatrix}=A\mathbf{e}_1+A\mathbf{e}_2=\begin{pmatrix}1\\2\end{pmatrix}.
$$


四个顶点被变换为

$$
A(0,0)=(0,0),\qquad A(1,0)=(2,1),\qquad A(1,1)=(1,2),\qquad A(0,1)=(-1,1).
$$

单位正方形的像是以 $(0,0)$、$(2,1)$、$(1,2)$、$(-1,1)$ 为顶点的平行四边形。从原点出发的两条变换后的边是 $A\mathbf{e}_1=(2,1)$ 和 $A\mathbf{e}_2=(-1,1)$，也就是 $A$ 的 columns。


<a id="sol-u1-applied-transformation-matching"></a>

## 匹配变换

matrix $A_1=\begin{pmatrix}1& 1\\ 0& 1\end{pmatrix}$ 是水平 shear，因为 $A_1(x,y)=(x+y,y)$。matrix $A_2=\begin{pmatrix}0& -1\\ 1& 0\end{pmatrix}$ 是逆时针 $90^\circ$ 的 rotation，因为 $\mathbf{e}_1\mapsto \mathbf{e}_2$，$\mathbf{e}_2\mapsto -\mathbf{e}_1$。

matrix $A_3=\begin{pmatrix}1& 0\\ 0& 0\end{pmatrix}$ 是到 $x$ 轴上的 projection，因为 $(x,y)\mapsto (x,0)$。matrix $A_4=\begin{pmatrix}-1& 0\\ 0& 1\end{pmatrix}$ 是关于 $y$ 轴的 reflection，因为 $(x,y)\mapsto (-x,y)$。matrix $A_5=\begin{pmatrix}2& 0\\ 0& 1\end{pmatrix}$ 是水平拉伸，因为 $(x,y)\mapsto (2x,y)$。

对

$$
A_6=\begin{bmatrix}0&1\\1&0\end{bmatrix},
          \qquad
          A_6\mathbf{e}_1=\mathbf{e}_2,
          \qquad
          A_6\mathbf{e}_2=\mathbf{e}_1.
$$

因此 $A_6$ 是关于直线 $y=x$ 的 reflection。

因此匹配结果为 $A_1\to 4$、$A_2\to 5$、$A_3\to 2$、$A_4\to 1$、$A_5\to 3$、$A_6\to 6$。


<a id="sol-u1-applied-composition-order"></a>

## composition 的顺序：$RS$ 与 $SR$

计算

$$
RS=
          \begin{pmatrix}0& -1\\ 1& 0\end{pmatrix}
          \begin{pmatrix}2& 0\\ 0& 1\end{pmatrix}
          =
          \begin{pmatrix}0& -1\\ 2& 0\end{pmatrix},
$$

以及

$$
SR=
          \begin{pmatrix}2& 0\\ 0& 1\end{pmatrix}
          \begin{pmatrix}0& -1\\ 1& 0\end{pmatrix}
          =
          \begin{pmatrix}0& -2\\ 1& 0\end{pmatrix}.
$$


**两个乘积不相等。** 乘积 $RS$ 表示先作用 $S$，再作用 $R$。两种顺序的结果不同，因为先水平拉伸再 rotation，与先 rotation 再水平拉伸并不一样。因此 $R$ 与 $S$ 不可交换。


<a id="sol-u1-applied-affine-not-linear"></a>

## 是 affine 但不是 linear

我们有 $T(0,0)=(1,0)$。如果 $T(\mathbf{x})=A\mathbf{x}$，则 $T(\mathbf{0})=A\mathbf{0}=\mathbf{0}$。但这个变换把 $\mathbf{0}$ 映到 $(1,0)$，所以它不能写成 $A\mathbf{x}$ 的形式。

它可以写成

$$
T(\mathbf{x})=I\mathbf{x}+\begin{pmatrix}1\\0\end{pmatrix}.
$$

所以 $T$ 是 affine 的，但不是 linear 的。


<a id="sol-u1-applied-code-sorting-similarity"></a>

## 代码解读：按相似度 score 排序

命令 `np.argsort(scores)` 返回把 score 从小到大排序的索引：


```python
np.argsort(scores)
```

得到


```text
array([2, 1, 0])
```

因为 $0.0 \lt 0.5 \lt 1.0$。切片 `[::-1]` 把顺序反过来，得到


```text
array([0, 1, 2])
```

因此 `ranking` 为


```text
array(['D1', 'D2', 'D3'])
```

**这段代码按给定的相似度 score 对文档排名。** 如果 score 是 cosine similarity，那么排名依据的是 normalization 之后的方向，而不是欧氏距离或字母顺序。


<a id="sol-u1-applied-transformer-shape-check"></a>

## Transformer 的 shape 检查

由于 $X\in \mathbb{R}^{6\times 5}$，$W_Q,W_K,W_V\in \mathbb{R}^{5\times 2}$，我们有

$$
Q=XW_Q\in \mathbb{R}^{6\times 2},\qquad K=XW_K\in \mathbb{R}^{6\times 2},\qquad V=XW_V\in \mathbb{R}^{6\times 2}.
$$


由于 $K^T\in \mathbb{R}^{2\times 6}$，得到 $QK^T\in \mathbb{R}^{6\times 6}$。$QK^T$ 的 $(i,j)$ entry 是 query row $i$ 与 key row $j$ 的 dot product，它是一个相关性 score。

按练习中的记号，$S=QK^T$ 的 shape 为 $6\times 6$，所以之后的 attention weight matrix $A_{\mathrm{att}}$ 的 shape 也是 $6\times 6$。于是 $H=A_{\mathrm{att}}V$ 的 shape 为 $6\times 2$。乘积 $A_{\mathrm{att}}V$ 构成 value vector 的 weighted average。在这个约定中，token vector 存为 $X$ 的 rows。

