# C.7 第7章：应用、几何与计算题解答

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appendix-u7-applied-exercise-solutions.html)。


<a id="appendix-u7-applied-exercise-solutions"></a>

下面是第 7 单元补充的应用与计算问题的解答提要。


<a id="sol-u7-matrix-space-coordinates"></a>

## matrix space 中的 coordinates

我们有

$$
A=
          \begin{bmatrix}
          2&-1\\
          0&3
          \end{bmatrix}
          =
          2E_{11}-E_{12}+0E_{21}+3E_{22}.
$$

因此在 ordered basis $(E_{11},E_{12},E_{21},E_{22})$ 下的 coordinate vector 为

$$
\begin{bmatrix}
          2\\
          -1\\
          0\\
          3
          \end{bmatrix}.
$$

空间 $M_{22}$ 的 dimension 为 $4$。它的 zero vector 是 zero matrix

$$
\begin{bmatrix}
          0&0\\
          0&0
          \end{bmatrix}.
$$


<a id="sol-u7-polynomial-coordinates-subspaces"></a>

## 多项式的 coordinates 与 subspaces

在 ordered basis $(1,x,x^2,x^3)$ 下，$p(x)=2-3x+x^3$ 的 coordinate vector 为

$$
\begin{bmatrix}
          2\\
          -3\\
          0\\
          1
          \end{bmatrix}.
$$

对 $U=\{p\in\mathcal P_{\le3}:p(0)=0\}$，常数项 coefficient 必须为零，所以

$$
U=\operatorname{span}\{x,x^2,x^3\}.
$$

对 $W=\{p\in\mathcal P_{\le3}:p(0)=p'(0)=0\}$，常数项和一次项 coefficients 必须为零，所以

$$
W=\operatorname{span}\{x^2,x^3\}.
$$

两者都是 subspace，因为它们都是关于 coefficients 的 homogeneous linear 条件的解集。


<a id="sol-u7-derivative-evaluation-linear-maps"></a>

## 作为 linear map 的求导与求值

求导映射是 linear 的，因为

$$
D(p+q)=(p+q)'=p'+q'
$$

并且

$$
D(cp)=(cp)'=cp'.
$$

如果 $p(x)=a_0+a_1x+a_2x^2+a_3x^3$，则

$$
D(p)=a_1+2a_2x+3a_3x^2.
$$

因此，使用 ordered bases $(1,x,x^2,x^3)$ 和 $(1,x,x^2)$，$D$ 的 matrix 为

$$
\begin{bmatrix}
          0&1&0&0\\
          0&0&2&0\\
          0&0&0&3
          \end{bmatrix}.
$$

求值映射 $E_0(p)=p(0)$ 是 linear 的，因为求值对加法和 scalar multiplication 满足分配律。它的 kernel 为

$$
\{p\in\mathcal P_{\le3}:p(0)=0\}
          =
          \operatorname{span}\{x,x^2,x^3\}.
$$


<a id="sol-u7-matrix-inner-product"></a>

## matrix 的 inner product

trace inner product 是对应 entry 乘积之和：

$$
\langle A,B\rangle
          =
          1\cdot3+2\cdot0+0\cdot4+(-1)\cdot1
          =
          2.
$$

此外

$$
\|A\|^2
          =
          1^2+2^2+0^2+(-1)^2
          =
          6,
$$

所以 $\|A\|=\sqrt6$。接着

$$
A-B=
          \begin{bmatrix}
          -2&2\\
          -4&-2
          \end{bmatrix},
$$

所以 $d(A,B)^2=4+4+16+4=28$，因此 $d(A,B)=\sqrt{28}=2\sqrt7$。由于 $\langle A,B\rangle=2\ne0$，这两个 matrices 不 orthogonal。


<a id="sol-u7-same-polynomial-different-inner-products"></a>

## 同一个 polynomial space，不同的 inner products

在 coefficient inner product 下，

$$
p(x)=1+x
          \quad\leftrightarrow\quad
          \begin{bmatrix}
          1\\
          1
          \end{bmatrix},
          \qquad
          q(x)=1-x
          \quad\leftrightarrow\quad
          \begin{bmatrix}
          1\\
          -1
          \end{bmatrix}.
$$

因此

$$
\langle p,q\rangle_{\mathrm{coef}}
          =
          1\cdot1+1\cdot(-1)=0.
$$

在 $L^2[-1,1]$ inner product 下，

$$
\langle p,q\rangle_{L^2}
          =
          \int_{-1}^{1}(1+x)(1-x)\,dx
          =
          \int_{-1}^{1}(1-x^2)\,dx.
$$

它等于 $2-\frac23=\frac43$。因此 $p$ 与 $q$ 在 coefficient inner product 下 orthogonal，在 $L^2[-1,1]$ inner product 下则不 orthogonal。orthogonality 取决于所选的 inner product。


<a id="sol-u7-continuous-ls-projection-equations"></a>

## 连续 least-squares 直线的 projection 方程

取 basis $(1,x)$，

$$
G=
          \begin{bmatrix}
          \langle1,1\rangle&\langle x,1\rangle\\
          \langle1,x\rangle&\langle x,x\rangle
          \end{bmatrix}
          =
          \begin{bmatrix}
          2&0\\
          0&\frac23
          \end{bmatrix}.
$$

对 $p(x)=1+2x+x^2+x^3$，我们得到

$$
b_0=\int_{-1}^{1}p(x)\,dx=2+\frac23=\frac83,
$$

以及

$$
b_1=\int_{-1}^{1}xp(x)\,dx
          =
          \int_{-1}^{1}(x+2x^2+x^3+x^4)\,dx
          =
          \frac43+\frac25
          =
          \frac{26}{15}.
$$

因此

$$
\begin{bmatrix}
          2&0\\
          0&\frac23
          \end{bmatrix}
          \begin{bmatrix}
          c_0\\
          c_1
          \end{bmatrix}
          =
          \begin{bmatrix}
          \frac83\\
          \frac{26}{15}
          \end{bmatrix}.
$$

所以 $c_0=\frac43$，$c_1=\frac{13}{5}$。连续 least-squares 直线为 $q_{L^2}(x)=\frac43+\frac{13}{5}x$。


<a id="sol-u7-taylor-line-fixed-interval-ls"></a>

## Taylor 直线与固定区间上的 least squares

$f(x)=x^2$ 在 $0$ 处的 Taylor 直线是 $T(x)=0$。对到 $\operatorname{span}\{1,x\}$ 上的 $L^2[-1,1]$ projection，由对称性，$x$ 项为零。最佳常数为

$$
\frac{\int_{-1}^{1}x^2\,dx}{\int_{-1}^{1}1\,dx}
          =
          \frac{2/3}{2}
          =
          \frac13.
$$

因此固定区间上的 least-squares 近似为 $q(x)=\frac13$。两个答案不同，是因为 Taylor approximation 是局部的，而固定区间上的 least squares 最小化的是整个区间上的误差。


<a id="sol-u7-taylor-projection-local-inner-product"></a>

## 由局部 inner product 得到 Taylor projection

如果 $p(x)=a_0+a_1x+a_2x^2+a_3x^3$，$q(x)=c_0+c_1x$，则

$$
p-q=(a_0-c_0)+(a_1-c_1)x+a_2x^2+a_3x^3.
$$

由局部 inner product 给出的平方 norm 为

$$
(a_0-c_0)^2+(a_1-c_1)^2+a_2^2+a_3^2.
$$

后两项与 $c_0,c_1$ 无关。当 $c_0=a_0$、$c_1=a_1$ 时取得最小值。因此 projection 为 $a_0+a_1x$。由于 $a_0=p(0)$，$a_1=p'(0)$，答案就是 $p(0)+p'(0)x$。


<a id="sol-u7-shrinking-least-squares"></a>

## 区间收缩时的 least squares

对 $x^2$，由对称性，slope 为 $0$，常数为

$$
\frac{1}{2t}\int_{-t}^{t}x^2\,dx
          =
          \frac{1}{2t}\cdot\frac{2t^3}{3}
          =
          \frac{t^2}{3}.
$$

因此 $P_t(x^2)=\frac{t^2}{3}$。对 $x^3$，由对称性，常数为 $0$，slope 为

$$
\frac{\int_{-t}^{t}x^4\,dx}{\int_{-t}^{t}x^2\,dx}
          =
          \frac{2t^5/5}{2t^3/3}
          =
          \frac{3t^2}{5}.
$$

因此 $P_t(x^3)=\frac{3t^2}{5}x$。当 $t\to0$ 时，两个 projection 都趋于 $0$，而 $0$ 正是 $x^2$ 和 $x^3$ 在原点处的 Taylor linear approximation。


<a id="sol-u7-gram-schmidt-polynomial-space"></a>

## $\mathcal P_{\le3}$ 中的 Gram-Schmidt

我们有 $\langle1,x\rangle=\int_{-1}^{1}x\,dx=0$，所以 $1$ 与 $x$ orthogonal。对 $x^2$，

$$
\operatorname{proj}_{\operatorname{span}\{1\}}(x^2)
          =
          \frac{\langle x^2,1\rangle}{\langle1,1\rangle}1
          =
          \frac{2/3}{2}
          =
          \frac13.
$$

此外 $\langle x^2,x\rangle=\int_{-1}^{1}x^3\,dx=0$。所以下一个 orthogonal 多项式是 $x^2-\frac13$。对 $x^3$，由对称性，它在 $1$ 和 $x^2-\frac13$ 上的 projection 为零。它在 $x$ 上的 projection 为

$$
\frac{\langle x^3,x\rangle}{\langle x,x\rangle}x
          =
          \frac{2/5}{2/3}x
          =
          \frac35x.
$$

所以下一个 orthogonal 多项式是 $x^3-\frac35x$。orthogonal basis 让 projection 更容易计算，因为此时 Gram matrix 是对角的，每个 coefficient 可以单独计算。


<a id="sol-u7-code-polynomial-regression"></a>

## 代码解读：多项式回归

下面这个 matrix 的 columns


```python
A = np.column_stack([np.ones_like(xs), xs, xs**2])
```

表示 $1,\ x,\ x^2$ 的采样值。因此近似所用的 subspace 是 $\mathcal P_{\le2}=\operatorname{span}\{1,x,x^2\}$。vector `c` 存放拟合二次多项式 $c_0+c_1x+c_2x^2$ 的 coefficients。乘积 `A @ c` 存放拟合的采样值。vector `r = y - A @ c` 存放采样的 residuals。计算 `A.T @ r` 检查 residual 是否与每个采样的 feature column orthogonal：

$$
\sum_i r_i=0,\qquad
          \sum_i x_ir_i=0,\qquad
          \sum_i x_i^2r_i=0.
$$

这并不意味着 $\mathbf r\approx\mathbf0$，而是意味着 $\mathbf r$ 与近似所用的 subspace orthogonal。


<a id="sol-u7-two-variable-tangent-plane-design-matrix"></a>

## 二元函数的 tangent plane 与采样 design matrix

我们计算得 $f(0,0)=1$、$f_x(0,0)=2$、$f_y(0,0)=-1$。因此 tangent plane 为 $T(x,y)=1+2x-y$。residual 为 $r_T(x,y)=f(x,y)-T(x,y)=x^2+xy+2y^2+x^3$。它满足

$$
r_T(0,0)=0,
          \qquad
          \nabla r_T(0,0)=
          \begin{bmatrix}
          0\\
          0
          \end{bmatrix}.
$$

对采样点 $(x_i,y_i)$，拟合 $q(x,y)=\alpha+\beta x+\gamma y$ 的 design matrix 为

$$
A=
          \begin{bmatrix}
          1& x_1& y_1\\
          1& x_2& y_2\\
          \vdots&\vdots&\vdots\\
          1& x_N& y_N
          \end{bmatrix}.
$$

采样 residual 方程为

$$
\sum_i r_i=0,
          \qquad
          \sum_i x_ir_i=0,
          \qquad
          \sum_i y_ir_i=0.
$$


