# C.3 第3章：应用、几何与计算题解答

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/app-u3-applied-solutions.html)。


<a id="app-u3-applied-solutions"></a>

下面是第 3 单元末尾补充的概念、几何与计算检查点的解答提要。


<a id="sol-u5-directional-derivative-dot-product"></a>

## 作为 dot product 的 directional derivative

使用

$$
D_{\mathbf{v}}f(\mathbf{a})=\nabla f(\mathbf{a})\cdot \mathbf{v}.
$$

于是

$$
D_{\mathbf{v}_1}f(\mathbf{a})=6,
          \qquad
          D_{\mathbf{v}_2}f(\mathbf{a})=8.
$$

此外，

$$
D_{\mathbf{v}_3}f(\mathbf{a})
          =
          \begin{bmatrix}
          6\\
          8
          \end{bmatrix}
          \cdot
          \frac15
          \begin{bmatrix}
          3\\
          4
          \end{bmatrix}
          =
          \frac{18+32}{5}=10,
$$

以及

$$
D_{\mathbf{v}_4}f(\mathbf{a})=-10.
$$


在列出的方向中，沿 $\mathbf{v}_3$ 的 directional derivative 最大，沿 $\mathbf{v}_4$ 的最小。这里用到了第一章的 dot product：它反映方向之间的一致程度。方向与 gradient 一致时，derivative 最大；与 gradient 相反时最小。


<a id="sol-u5-rank-one-update"></a>

## 最后一层的 rank 1 更新

outer product 为

$$
\mathbf{g}\mathbf{h}^T
          =
          \begin{bmatrix}
          1\\
          -2\\
          3
          \end{bmatrix}
          \begin{bmatrix}
          4&0
          \end{bmatrix}
          =
          \begin{bmatrix}
          4&0\\
          -8&0\\
          12&0
          \end{bmatrix}.
$$

它的 shape 是 $3\times 2$。由于每个 column 都是 $\mathbf{g}$ 的 scalar 倍数，column space 的 dimension 至多为 1，因此 rank 至多为 1。

更新

$$
W_{\mathrm{new}}=W-\alpha \mathbf{g}\mathbf{h}^T
$$

从 $W$ 中减去一个经过缩放的 rank 1 matrix。在 NumPy 中，当 `g` 和 `h` 存为一维数组时，适合用 `np.outer(g, h)`，因为它显式地构造 matrix $\mathbf{g}\mathbf{h}^T$。

更新量 matrix 的 rank 至多为 1。但这并不意味着更新后的 matrix $W_{\mathrm{new}}$ 的 rank 至多为 1。


<a id="sol-u5-critical-points-candidates"></a>

## critical point 只是候选点

我们有

$$
\nabla f(x,y)=
          \begin{bmatrix}
          2x\\
          -2y
          \end{bmatrix}.
$$

因此唯一的 critical point 是 $(0,0)$。

沿 $x$ 轴，

$$
f(t,0)=t^2,
$$

当 $t\ne 0$ 时为正。沿 $y$ 轴，

$$
f(0,t)=-t^2,
$$

当 $t\ne 0$ 时为负。因此在 $(0,0)$ 附近，既有函数值高于 $f(0,0)=0$ 的点，也有低于它的点。这个 critical point 是 saddle point，既不是 local minimum，也不是 local maximum。


<a id="sol-u5-gradient-descent-loop"></a>

## 读懂 gradient descent 循环

这个循环表示

$$
\mathbf{x}_{k+1}=\mathbf{x}_k-\alpha\nabla f(\mathbf{x}_k).
$$

learning rate 是 `alpha`。vector `grad_f(x)` 的 shape 必须与 `x` 相同。如果把减号换成加号，就会朝增长最快的方向移动，而不是下降最快的方向。这段代码并不能证明已经找到了最小值，它只描述了更新规则；是否收敛取决于 function、起点、learning rate 和停止规则。


<a id="sol-u5-learning-rate-diagnosis"></a>

## 诊断 learning rate

learning rate $\alpha=0.05$ 进展缓慢但稳定。learning rate $\alpha=0.20$ 进展更快且有效。learning rate $\alpha=1.05$ 看起来不稳定，因为 loss 在增加。

loss 表格在下降，并不能证明已经找到 global minimum。它只说明了表中所列迭代步的情况。


<a id="sol-u3-checkpoint-function-type-components"></a>

## function 的类型与 component functions

这个 function 的值是 vector：

$$
F:\mathbb R^2\to\mathbb R^3.
$$

它的 component functions 为

$$
F_1(x,y)=x^2+y,\qquad F_2(x,y)=e^{x-y},\qquad F_3(x,y)=x-y.
$$


我们有

$$
F(1,0)=\begin{bmatrix}1\\e\\1\end{bmatrix}.
$$

由于输出有三个 component、输入有两个变量，$J_F(1,0)$ 的 shape 为 $3\times2$。


<a id="sol-u3-checkpoint-domain-boundary-closed-bounded"></a>

## domain、boundary、closed 与 bounded

对数要求 $y-x^2>0$，平方根要求 $x\ge 0$。因此 domain 为

$$
D=\{(x,y)\in\mathbb R^2:x\ge0,\ y>x^2\}.
$$


$(1,2)$ 就是一个 interior point。boundary point 包括抛物线 $y=x^2$ 上满足 $x\ge0$ 的点，例如 $(1,1)$，以及直线 $x=0$ 上满足 $y\ge0$ 的点，例如 $(0,1)$。这个集合不是 closed set，因为它不包含抛物线 $y=x^2$ 上的点。它也不是 bounded set，因为 $D$ 中的点可以有任意大的 coordinates。


<a id="sol-u3-checkpoint-one-parameter-tangent-vector"></a>

## one-parameter map 与 tangent vector

我们有

$$
\mathbf r(2)=
          \begin{bmatrix}1\\0\\-1\end{bmatrix}
          +2\begin{bmatrix}2\\-1\\3\end{bmatrix}
          =
          \begin{bmatrix}5\\-2\\5\end{bmatrix}.
$$


derivative 是常数：

$$
\mathbf r'(t)=\begin{bmatrix}2\\-1\\3\end{bmatrix}.
$$

这就是直线的方向 vector，与第 2 单元中“点 + parameter × 方向”的直线参数形式相吻合。


<a id="sol-u3-checkpoint-gradient-hessian"></a>

## gradient 与 Hessian

一阶 partial derivatives 为

$$
f_x=2x+y,\qquad f_y=x+4y.
$$

因此

$$
\nabla f(x,y)=\begin{bmatrix}2x+y\\x+4y\end{bmatrix},
          \qquad
          \nabla f(1,-1)=\begin{bmatrix}1\\-3\end{bmatrix}.
$$


Hessian 为

$$
H_f=\begin{bmatrix}2&1\\1&4\end{bmatrix},
$$

它是 symmetric 的。$\nabla f(1,-1)$ 的各个 entry 衡量 $f$ 在该点对 $x$ 方向和 $y$ 方向变化的敏感程度。


<a id="sol-u3-checkpoint-jacobian-rows-columns"></a>

## Jacobian matrix 的 rows 与 columns

Jacobian matrix 为

$$
J_F(x,y)=
          \begin{bmatrix}
            2xy&x^2\\
            e^y&xe^y
          \end{bmatrix}.
$$

在 $\mathbf a=(1,0)$ 处，

$$
J_F(\mathbf a)=
          \begin{bmatrix}
            0&1\\
            1&1
          \end{bmatrix}.
$$


输入与输出的 dimension 都是 $2$。第二个 row 对应第二个 component $F_2(x,y)=xe^y$。各个 column 衡量：改变第一个或第二个输入 coordinate 时，输出的预测变化。


<a id="sol-u3-checkpoint-tangent-plane-unit2-plane"></a>

## 作为第 2 单元平面的 tangent plane

我们有 $f(1,2)=3$、$f_x(1,2)=4$、$f_y(1,2)=1$。tangent plane 为

$$
z-3=4(x-1)+(y-2).
$$


等价地，

$$
\begin{bmatrix}-4\\-1\\1\end{bmatrix}\cdot
          \begin{bmatrix}
            x-1\\
            y-2\\
            z-3
          \end{bmatrix}
          =0.
$$

一个 normal vector 是 $\mathbf n=(-4,-1,1)^T$。这里重新用到的第 2 单元的思想是：用一个点和一个 normal vector 描述平面。


<a id="sol-u3-checkpoint-scalar-local-linear-prediction"></a>

## scalar function 的局部 linear 预测

沿用前面的 function，$f(\mathbf a)=f(1,2)=3$，且

$$
\nabla f(\mathbf a)=\begin{bmatrix}4\\1\end{bmatrix}.
$$

局部 linear 预测为

$$
3+\begin{bmatrix}4&1\end{bmatrix}
          \begin{bmatrix}0.1\\-0.2\end{bmatrix}
          =3+0.2=3.2.
$$


实际值为

$$
f(1.1,1.8)=1.1^2+1.1(1.8)=3.19.
$$

误差（实际值减预测值）为 $3.19-3.2=-0.01$。


<a id="sol-u3-checkpoint-vector-local-linear-prediction"></a>

## vector 值 function 的局部 linear 预测

我们有

$$
F(\mathbf a)=F(1,0)=\begin{bmatrix}0\\1\end{bmatrix}
$$

并由前面的 Jacobian matrix 练习，

$$
J_F(\mathbf a)\mathbf h=
          \begin{bmatrix}
            0&1\\
            1&1
          \end{bmatrix}
          \begin{bmatrix}0.1\\-0.2\end{bmatrix}
          =
          \begin{bmatrix}-0.2\\-0.1\end{bmatrix}.
$$


因此局部预测为

$$
F(\mathbf a)+J_F(\mathbf a)\mathbf h=\begin{bmatrix}-0.2\\0.9\end{bmatrix}.
$$

实际值约为

$$
F(1.1,-0.2)=\begin{bmatrix}-0.242\\0.9006\end{bmatrix}.
$$

误差 vector 衡量的是实际输出减去预测输出。


<a id="sol-u3-checkpoint-locally-forgotten-direction"></a>

## 局部被遗忘的方向

一种选择是

$$
\mathbf h=\begin{bmatrix}-2\\1\end{bmatrix},
$$

因为

$$
\begin{bmatrix}1&2\\2&4\end{bmatrix}
          \begin{bmatrix}-2\\1\end{bmatrix}
          =
          \begin{bmatrix}0\\0\end{bmatrix}.
$$


这个方向位于 Jacobian matrix 的 null space 中，所以局部 linear map 在一阶意义下遗忘了它。这直接对应第 2 单元的 null space。但这并不能证明 $F(\mathbf a+\mathbf h)=F(\mathbf a)$ 精确成立，因为 Jacobian matrix 只给出局部的 linear approximation。


<a id="sol-u3-checkpoint-chain-rule-shape-check"></a>

## chain rule 的 shape 检查

由于 $G:\mathbb R^2\to\mathbb R^3$，Jacobian matrix $J_G(\mathbf a)$ 的 shape 为 $3\times2$。由于 $F:\mathbb R^3\to\mathbb R^2$，Jacobian matrix $J_F(G(\mathbf a))$ 的 shape 为 $2\times3$。

因此

$$
J_{F\circ G}(\mathbf a)=J_F(G(\mathbf a))J_G(\mathbf a)
$$

的 shape 为 $2\times2$。反过来的顺序是错误的：shape 与 composition 的顺序对不上，而且一般来说 Jacobian matrix 的乘积不可交换。


<a id="sol-u3-checkpoint-tiny-nonlinear-block"></a>

## 读懂一个微型 sigmoid block

代码行

$$
\mathbf{s}=W_1\mathbf{x}+\mathbf{b}_1,\qquad \mathbf{y}=W_2\mathbf{u}+\mathbf{b}_2
$$

是 affine map。代码行 `u = sigmoid(s)` 是逐 coordinate 的 nonlinear 步骤。

变量 `x`、`s`、`u`、`b1`、`b2` 和 `y` 都表示 vector。matrix $D$ 的对角线上存放 sigmoid 在 $\mathbf{s}$ 各个 coordinate 处的 derivative。代码 `J_at_x = W2 @ D @ W1` 计算的是 $\mathbf{x}$ 处的 Jacobian matrix。由于含有 bias 项以及逐 coordinate 的 sigmoid 步骤，整个 block 一般不是单个 linear map。


<a id="sol-u3-square-grid-corners-not-enough"></a>

## 只看四个顶点是不够的

两个 map 都把四个顶点映到相同的四个输出：

$$
\begin{bmatrix}0\\0\end{bmatrix}\mapsto\begin{bmatrix}0\\0\end{bmatrix},
          \quad
          \begin{bmatrix}1\\0\end{bmatrix}\mapsto\begin{bmatrix}1\\0\end{bmatrix},
          \quad
          \begin{bmatrix}1\\1\end{bmatrix}\mapsto\begin{bmatrix}2\\1\end{bmatrix},
          \quad
          \begin{bmatrix}0\\1\end{bmatrix}\mapsto\begin{bmatrix}1\\1\end{bmatrix}.
$$


但是

$$
T\left(\begin{bmatrix}0\\1/2\end{bmatrix}\right)
          =
          \begin{bmatrix}1/2\\1/2\end{bmatrix},
          \qquad
          F\left(\begin{bmatrix}0\\1/2\end{bmatrix}\right)
          =
          \begin{bmatrix}1/4\\1/2\end{bmatrix}.
$$

所以只检查顶点会漏掉差别。网格会采样更多的点，包括边上和内部的点，因此能显示出弯曲。


<a id="sol-u3-local-square-grid-error"></a>

## 局部方格误差

Jacobian matrix 为

$$
J_F(x,y)
          =
          \begin{bmatrix}
            1&2y\\
            0&1
          \end{bmatrix}.
$$

在

$$
\mathbf{a}
          =
          \begin{bmatrix}
            0\\
            1/2
          \end{bmatrix},
$$

处，我们得到

$$
J_F(\mathbf{a})
          =
          \begin{bmatrix}
            1&1\\
            0&1
          \end{bmatrix}.
$$


对

$$
\mathbf{h}
          =
          \begin{bmatrix}
            h_1\\
            h_2
          \end{bmatrix},
$$

我们有

$$
F(\mathbf{a}+\mathbf{h})-F(\mathbf{a})
          =
          \begin{bmatrix}
            h_1+h_2+h_2^2\\
            h_2
          \end{bmatrix}
$$

以及

$$
J_F(\mathbf{a})\mathbf{h}
          =
          \begin{bmatrix}
            h_1+h_2\\
            h_2
          \end{bmatrix}.
$$


因此，若 $|h_2|\le r$，则

$$
F(\mathbf{a}+\mathbf{h})-F(\mathbf{a})-J_F(\mathbf{a})\mathbf{h}
          =
          \begin{bmatrix}
            h_2^2\\
            0
          \end{bmatrix}.
$$

于是 $h_2^2\le r^2$，因此当正方形缩小时，误差趋于零。


<a id="sol-u3-code-square-grid-arrays"></a>

## 代码解读：方格数组

数组 $P$ 的 shape 为 $2\times 5$，它的 columns 是输入点。最后一个 column 是

$$
\begin{bmatrix}
            0\\
            1/2
          \end{bmatrix}.
$$


对应的输出 column 是

$$
\begin{bmatrix}
            1/4\\
            1/2
          \end{bmatrix}.
$$

表达式 `np.vstack([x + y**2, y])` 把 $F$ 的两个输出 component 作为新的 $2\times 5$ 数组的 rows。这不是 matrix multiplication，因为第一个输出 component 含有 $y^2$，这是 nonlinear 运算。


<a id="sol-u3-relu-activation-pattern-local-matrix"></a>

## sigmoid 的 derivative 与局部 matrix

在

$$
\mathbf{a}
          =
          \begin{bmatrix}
            0\\
            0
          \end{bmatrix},
$$

处，我们得到

$$
\mathbf{s}_{\mathbf a}=W_1\mathbf a+\mathbf b_1
          =
          \begin{bmatrix}
            0\\
            0\\
            0
          \end{bmatrix}.
$$


因此

$$
\mathbf{u}_{\mathbf a}
          =
          \sigma(\mathbf{s}_{\mathbf a})
          =
          \begin{bmatrix}
            1/2\\
            1/2\\
            1/2
          \end{bmatrix},
          \qquad
          D_{\mathbf a}
          =
          \operatorname{diag}(1/4,1/4,1/4).
$$

因此

$$
W_2D_{\mathbf a}W_1
          =
          \begin{bmatrix}
            1&0&-1/2\\
            0&1&1/2
          \end{bmatrix}
          \begin{bmatrix}
            1/4&0&0\\
            0&1/4&0\\
            0&0&1/4
          \end{bmatrix}
          \begin{bmatrix}
            1&0\\
            0&1\\
            1&1
          \end{bmatrix}
          =
          \begin{bmatrix}
            1/8&-1/8\\
            1/8&3/8
          \end{bmatrix}.
$$


它的 determinant 为

$$
(1/8)(3/8)-(-1/8)(1/8)=1/16,
$$

所以这个局部 matrix 是 invertible 的。

对 $\mathbf c=\begin{bmatrix}1\\0\end{bmatrix}$，我们得到

$$
\mathbf{s}_{\mathbf c}
          =
          \begin{bmatrix}
            1\\
            0\\
            1
          \end{bmatrix},
          \qquad
          D_{\mathbf c}=\operatorname{diag}(d,1/4,d),
          \qquad
          d=\sigma(1)(1-\sigma(1)).
$$

由于 $d\ne 1/4$，$D_{\mathbf c}$ 的第一、第三个 entry 与 $D_{\mathbf a}$ 的对应 entry 不同。这个 block 是光滑的，但 sigmoid 的 derivative 随输入变化，因此 Jacobian matrix 也会随基点变化。


<a id="sol-u3-code-relu-block-arrays"></a>

## 代码解读：sigmoid block 数组

数组 $P$ 的 shape 为 $2\times 3$，它的 columns 是输入点。由于 $W_1$ 的 shape 为 $3\times 2$，数组 $S=W_1P+\mathbf{b}_1$ 的 shape 为 $3\times 3$。数组 $U=\sigma(S)$ 的 shape 与之相同。

nonlinear 运算是


```python
U = sigmoid(S)
```

$P$ 的第一个 column 是

$$
\begin{bmatrix}
            0\\
            0
          \end{bmatrix}.
$$

对这个输入，

$$
\mathbf{s}=
          \begin{bmatrix}
            0\\
            0\\
            0
          \end{bmatrix},
          \qquad
          \mathbf{u}=
          \begin{bmatrix}
            1/2\\
            1/2\\
            1/2
          \end{bmatrix}.
$$


因此第一个输出 column 是

$$
W_2\mathbf{u}+\mathbf{b}_2
          =
          \begin{bmatrix}
            1/4\\
            3/4
          \end{bmatrix}.
$$

整个计算不是一个 matrix multiplication $AP$，因为 sigmoid 这一步是 nonlinear 的。


<a id="sol-u3-softmax-weights-data-dependent"></a>

## softmax 权重依赖于数据

score vector 为

$$
\mathbf{s}
          =
          K\mathbf{q}
          =
          \begin{bmatrix}
            3q_1\\
            3q_2\\
            -3q_1-3q_2
          \end{bmatrix}.
$$


在 $\mathbf{q}=\mathbf{0}$ 处，

$$
\mathbf{s}
          =
          \begin{bmatrix}
            0\\
            0\\
            0
          \end{bmatrix}.
$$

三个 score 相等，因此 softmax 权重为

$$
\boldsymbol{\alpha}(\mathbf{0})
          =
          \begin{bmatrix}
            1/3\\
            1/3\\
            1/3
          \end{bmatrix}.
$$


因此

$$
F(\mathbf{0})
          =
          V^T
          \begin{bmatrix}
            1/3\\
            1/3\\
            1/3
          \end{bmatrix}
          =
          \begin{bmatrix}
            1/3\\
            1/3
          \end{bmatrix}.
$$


由于 linear map 必须把 $\mathbf{0}$ 映到 $\mathbf{0}$，映射 $F$ 不是 linear 的。

softmax 的各项都为正且和为 $1$，因此 $F(\mathbf{q})$ 总是 $V$ 各个 row 的 weighted average。nonlinear 的步骤是把 score 转换为权重的 softmax 规则。


<a id="sol-u3-code-softmax-square-grid-arrays"></a>

## 代码解读：softmax 方格数组

数组 $P$ 的 shape 为 $2\times 4$，它的 columns 是 query vector。由于 $K$ 的 shape 为 $3\times 2$，乘积

$$
S=KP
$$

的 shape 为 $3\times 4$。数组 `Alpha` 的 shape 也是 $3\times 4$，每个 column 是一个 softmax 权重 vector。

由于 $V^T$ 的 shape 为 $2\times 3$，乘积

$$
Q=V^T\mathrm{Alpha}
$$

的 shape 为 $2\times 4$，它的 columns 是输出 vector。

nonlinear 运算是


```python
Alpha = softmax_columns(S)
```

整个计算不是一个 matrix multiplication $AP$，因为 softmax 步骤用到了指数和按 column 求和。权重 nonlinear 地依赖于 score，而 score 又依赖于 $P$。


<a id="sol-u3-reading-square-grid-behavior"></a>

## 读懂方格的变化行为

Map A 是 nonlinear 的 shear。由于 $y^2$ 项，它可以平滑地弯曲网格线；它可以在四个顶点上与某个 linear shear 一致，却在边上和内部点上不同。

**Map B 是 sigmoid block。** 它的局部 matrix 形如 $W_2D_{\mathbf a}W_1$，其中 $D_{\mathbf a}$ 存放 sigmoid 的 derivatives。由于这些 derivatives 依赖于输入，它的网格可以弯曲和压缩。

Map C 是 attention 式的 softmax map。输出为

$$
V^T\boldsymbol{\alpha},
$$

其中 $\boldsymbol{\alpha}$ 的 entry 都为正、和为 $1$，并且依赖于输入。因此输出是 value vector 的 weighted average，始终落在这些 vector 构成的三角形内。

因此，行为 1 和 4 对应 Map A，行为 2 和 5 对应 Map B，行为 3 和 6 对应 Map C。Map A 最能说明为什么只看四个顶点会漏掉 nonlinear 行为。Map B 最能体现 Jacobian matrix 的 chain rule。Map C 最能体现 attention 式的 weighted average。方格网格可视化能显示出只看四个顶点可能漏掉的弯曲、压缩以及局部行为的变化。

