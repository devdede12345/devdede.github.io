# B.15 命令速查表

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-quick-reference.html)。


<a id="appcomp-quick-reference"></a>

下表按主题汇总 lab 中常见的命令。每一行给出：名称、代码、数学上**读作**什么，以及**用途**。

## 数组的建立与 shape

参阅 [B.1 如何阅读计算代码](app-computation-1.md#appcomp-reading-code) 和 [B.2 NumPy 数组、vectors、matrices 与 shapes](app-computation-2.md#appcomp-arrays-shapes)。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| 数组 | `np.array([...])` | 创建一个数组 | 所有 lab |
| 数组转换 | `np.asarray(...)` | 把类似数组的输入当作数组 | 辅助函数 |
| 重塑 | `.reshape(m, n)` | 把 entry 重新排成新的 shape | 输出为 matrix 形状的数值结果 |
| 显示选项 | `np.set_printoptions(...)` | 改变数组的打印显示方式 | 提高可读性 |
| 浮点数据 | `dtype=float` | 要求使用浮点数值数据 | SymPy 到 NumPy 的转换 |
| Shape | `A.shape` | 各维的大小 | 检查 shape |

## matrix product 与逐元素运算

参阅 [B.4 逐元素运算与 linear algebra 运算](app-computation-4.md#appcomp-elementwise-vs-linear-algebra) 和 [B.5 dot product、norm、距离与 cosine similarity](app-computation-5.md#appcomp-dot-norm-cosim)。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| Transpose | `A.T` | transpose | residual 检查与 normal equations |
| Dot product | `u @ v` | dot product | cosine similarity |
| Matrix-vector product | `A @ x` | matrix-vector product | linear map |
| Matrix product | `A @ B` | matrix product | 复合与 attention |
| Outer product | `np.outer(g, h)` | rank 为 1 的 outer product | matrix 更新，例如 gradient 步 |
| 逐元素乘积 | `u * v` | 对应 entry 相乘 | 逐元素运算 |
| Norm | `np.linalg.norm(x)` | norm | 距离与 residual |
| 逐 row 的 norm | `np.linalg.norm(X, axis=1)` | 每个 row 一个 norm | 逐 row 的 cosine similarity |

## 索引、归约与逐元素函数

参阅 [B.3 索引与切片](app-computation-3.md#appcomp-indexing-slicing)、[B.6 排序与排名](app-computation-6.md#appcomp-sorting-rankings) 和 [B.7 归约、axis 与逐 row 计算](app-computation-7.md#appcomp-reductions-axes)。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| 排名 | `np.argsort(scores)[::-1]` | 按 score 从大到小排序 | 文档相似度 |
| 最大值的位置 | `np.argmax(scores)` | 最大 entry 的索引 | 定位采样中的最大值 |
| 第一个 column | `A[:, 0]` | 所有 rows，第一个 column | 提取 column |
| column 块 | `A[:, :k]` | 所有 rows，前 `k` 个 columns | principal directions、basis columns、前几个 singular vectors |
| row 块 | `Vt[:k, :]` | 前 `k` 个 rows，所有 columns | 以 row 形式存储的前几个 right singular directions |
| row 求和 | `A.sum(axis=1)` | 每个 row 一个和 | attention 的 normalization |
| 一般求和 | `np.sum(...)` | 对选定的或全部 entry 求和 | 总量与被捕获的变异比例 |
| row 最大值 | `np.max(..., axis=..., keepdims=True)` | 沿某个 axis 取最大值并保留 shape | 数值稳定的 softmax |
| 逐 coordinate 最大值 | `np.maximum(z, 0)` | 每个 entry 与零取较大者 | ReLU |
| 指数 | `np.exp(x)` | 逐元素取指数 | softmax |
| 对数 | `np.log(x)` | 逐元素取对数 | loss 与对数概率 |
| 平方根 | `np.sqrt(x)` | 逐元素开平方 | norm 与缩放因子 |
| 双曲正切 | `np.tanh(x)` | 逐元素取双曲正切 | 固定的 hidden layer |
| 绝对值 | `np.abs(x)` | 逐元素取绝对值 | 大小与方向一致性检查 |
| 正弦与余弦 | `np.sin(x)`、`np.cos(x)` | 逐元素的三角函数值（弧度） | 在圆上采样 |

## 构造函数与 linear algebra

参阅 [B.8 构造常用数组与 design matrix](app-computation-8.md#appcomp-array-constructors)、[B.9 数值检查与舍入误差](app-computation-9.md#appcomp-numerical-checks) 和 [B.10 NumPy linear algebra 命令](app-computation-10.md#appcomp-numpy-linalg)。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| 全 1 vector | `np.ones(n)` | 由 1 组成的 vector | 测试数据与常数 column |
| 同形全 1 | `np.ones_like(t)` | 与 `t` 同 shape 的全 1 数组 | 常数 feature column 与 mask |
| 同形常数 | `np.full_like(t, value)` | 用同一个值填满同样的 shape | 基准数组与绘图辅助 |
| 零数组 | `np.zeros((m, n))` | 构造 $m\times n$ 的零数组 | 测试数据与占位 |
| Identity matrix | `np.eye(n)` | 构造 $n\times n$ 的 identity matrix | rank 与 inverse 检查 |
| 按 column 堆叠 | `np.column_stack([...])` | 由 columns 拼成 matrix | design matrix |
| 竖直堆叠 | `np.vstack([...])` | 把数组作为 rows 堆叠 | 构造点表 |
| Diagonal matrix | `np.diag(s)` | 把 vector 的 entry 放到对角线上 | SVD 因子 matrix 与 PCA score 检查 |
| 采样网格 | `np.linspace(a, b, N)` | 等距的采样点 | 绘图与采样 |
| 梯形法则 | `np.trapezoid(values, grid)` | 由采样值近似积分 | 多项式的 inner product |
| 数值 rank | `np.linalg.matrix_rank(A)` | 数值意义下的 rank | 独立方向的个数 |
| Determinant | `np.linalg.det(A)` | square matrix 的 determinant | invertibility 检查 |
| Least squares | `np.linalg.lstsq(A, b, rcond=None)[0]` | least-squares coefficients | 回归、projection 与采样多项式逼近 |
| Residual orthogonality | `A.T @ r` | 与 $A$ 各 column 的 dot product | least-squares residual 检查 |
| 解 linear system | `np.linalg.solve(A, b)` | 求解 square 的 nonsingular system | linear system |
| 一般的 eigenvalues | `np.linalg.eig(H)` | eigenvalues 与 eigenvectors | 一般的 square matrix |
| Symmetric eigenvalues | `np.linalg.eigvalsh(H)` | symmetric matrix 的 eigenvalues | Hessian 分类 |
| Symmetric eigenvectors | `np.linalg.eigh(B)` | symmetric matrix 的 eigenvalues 与 eigenvectors | quadratic form、covariance matrix 与 $A^TA$ |
| QR factorization | `np.linalg.qr(A)` | QR factorization | least-squares 检查 |
| SVD | `np.linalg.svd(A, full_matrices=False)` | 紧凑（compact）SVD | matrix 拉伸、PCA、rank 与 singular vector 恒等式 |

## 多项式逼近的常用写法

参阅 B.4、B.8、B.9 和 B.10。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| 采样的幂 | `xs**2`、`xs**3` | $x$ 在采样点上的幂 | 多项式 feature column |
| 采样的乘积 | `xx*yy` | 采样的 $x$ 与 $y$ coordinate 逐元素相乘 | 二元多项式 feature |
| 二元网格 | `np.meshgrid(grid, grid)` | 矩形采样网格的 coordinate 数组 | 二元采样拟合 |
| 展平网格 | `X.ravel()` | 把数组展平为一维 | 把网格 coordinate 变成样本列表 |
| 拟合的采样值 | `A @ c` | 拟合得到的采样值 | 多项式 least-squares 拟合 |
| Residual vector | `y - A @ c` | residual vector | residual orthogonality 检查 |
| Quadratic form | `h @ H @ h` | quadratic form $\mathbf h^T H\mathbf h$ | Hessian 的 quadratic form |

## Python 辅助写法

参阅 [B.12 Lab 中常用的 Python 写法](app-computation-12.md#appcomp-python-patterns)。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| 定义函数 | `def f(...):` | 定义一个辅助函数 | 重复计算 |
| 返回值 | `return ...` | 函数的输出 | 辅助函数 |
| 循环 | `for k in range(n):` | 重复执行缩进的代码块 | 迭代算法 |
| 追加 | `losses.append(...)` | 向列表添加一项 | 记录历史值 |
| 普通数字 | `float(...)` | 转换为 scalar | 输出更整洁 |
| 列表推导式 | `[f(x) for x in values]` | 通过循环构建列表 | 简洁地重复计算 |
| 字典推导式 | `{k: v for ...}` | 通过循环构建字典 | 比较不同 parameter 取值 |
| 配对 | `zip(a, b)` | 把两个可迭代对象的元素一一配对 | 带标签的循环 |
| 字典 | `dict(...)` | 构建字典 | 给结果命名 |
| 长度 | `len(values)` | 统计元素个数 | 尺寸与循环 |
| 舍入 | `round(x, 3)` | 对 Python 数字四舍五入 | 可读的输出 |
| 打印 | `print(...)` | 显示一个值 | notebook 输出 |
| 断言 | `assert condition` | 检查条件成立 | lab 中的合理性检查 |

## 可选的 attention、SymPy、检查与绘图

参阅 [B.11 SymPy 符号计算](app-computation-11.md#appcomp-sympy)、B.9、[B.13 Boolean masks、复制与 attention 辅助函数](app-computation-13.md#appcomp-attention-helpers) 和 [B.14 可选：绘图](app-computation-14.md#appcomp-plotting)。

| 名称 | 代码 | 读作 | 用途 |
|---|---|---|---|
| 上三角 | `np.triu(..., k=1)` | 对角线以上的上三角部分 | causal mask |
| Boolean mask | `.astype(bool)` | 转换为 Boolean mask | 可选的 attention |
| 复制 | `.copy()` | 生成一个独立副本 | 可选的 attention |
| mask 赋值 | `S_masked[mask] = -1e9` | 修改选中的 entry | 可选的 attention mask |
| row normalization | `e / e.sum(axis=1, keepdims=True)` | 每个 row 除以该 row 的和 | softmax 的各 row |
| 符号 | `sp.symbols("x y")` | 创建符号变量 | SymPy 公式 |
| 符号 matrix | `sp.Matrix([...])` | 符号 matrix 或 vector | SymPy |
| 符号 identity | `sp.eye(n)` | SymPy identity matrix | 精确计算的例子 |
| 符号 column | `sp.ones(n, 1)` | 由 1 组成的 $n\times1$ SymPy column | 精确的输入 vector |
| SymPy matrix product | `A * z` | SymPy matrix 相乘 | 精确的 matrix-vector product；NumPy 数组则要用 `@` |
| SymPy transpose 与 shape | `z.T` 和 `z.shape` | 取 transpose，并报告（rows, columns） | 区分 column vector 与 row vector |
| Matrix entry | `R[i, j]` | 按从零开始的 row、column 索引取出一个 scalar | 读取 coefficient 与右端项 |
| SymPy column 列表 | `[A[:, j] for j in pivots]` | 收集原 matrix 的 pivot columns | column space 的 basis；`A[j, :]` 选的则是 row |
| basis 列表元素 | `basis[0]` 和 `len(basis)` | 取第一个 vector，统计 vector 个数 | 乘以一个 null space vector，求 nullity。空列表没有第一个 vector |
| Derivative | `sp.diff(f, x)` | 符号 derivative | 精确检查 derivative |
| Jacobian | `F.jacobian([x, y])` | 符号 Jacobian | local linearization |
| 代入 | `J.subs({...})` | 代入数值 | 某一点处的 Jacobian |
| 转换为 NumPy | `np.array(..., dtype=float)` | 把符号输出转换为 NumPy | 数值乘法 |
| Row reduction | `M.rref()` | reduced row echelon form 与 pivots | 精确的 pivot 分析 |
| Null space | `M.nullspace()` | 由符号 column vector 组成的 basis 列表 | 精确的 null space |
| scalar 近似相等 | `np.isclose(a, b)` | scalar 近似相等 | 数值检查 |
| 近似相等 | `np.allclose(x, y)` | 近似相等 | 数值检查 |
| 舍入显示 | `np.round(x, 3)` | 为显示而对数组舍入 | 可读的输出 |
| 创建图形 | `plt.figure(...)` | 开始一张图 | 可选的绘图 |
| 图形与坐标轴 | `plt.subplots(...)` | 创建一张图及其坐标轴 | 可选的绘图 |
| matrix 图像 | `plt.imshow(A)` | 把 matrix 显示为图像 | 可选的 attention 图 |
| 颜色条 | `plt.colorbar(...)` | 添加颜色刻度条 | 解读 matrix 图像 |
| 绘图标签 | `plt.title(...)`、`plt.xlabel(...)`、`plt.ylabel(...)` | 添加标签 | 让图可读 |
| 刻度标签 | `plt.xticks(...)`、`plt.yticks(...)` | 添加刻度标签 | token 标签 |
| 折线图 | `plt.plot(...)` | 画出相连的点或曲线 | 可选的几何图 |
| 等比例坐标 | `plt.axis("equal")` | 横纵坐标使用相同比例 | 可选的几何图 |
| 网格线 | `plt.grid(True)` | 显示背景网格 | 可选的几何图 |
| 图例 | `plt.legend()` | 显示曲线标签 | 可选的几何图 |
| 显示图形 | `plt.show()` | 显示图形 | notebook |
