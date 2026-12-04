# B.8 构造常用 arrays 与 design matrices

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-array-constructors.html)。


<a id="appcomp-array-constructors"></a>

本节帮助你读懂创建标准数组、identity matrix、采样网格和 design matrix 的代码。


```python
np.ones(4)
np.ones_like(t)
np.full_like(t, 2.0)
np.zeros((2, 3))
np.eye(3)
```


```python
t = np.array([0.0, 1.0, 2.0])
X = np.column_stack([np.ones_like(t), t])
```


```python
s = np.array([5.0, 2.0, 1.0])
Sigma = np.diag(s)
```


```python
xs = np.linspace(-1, 1, 41)
xx, yy = np.meshgrid(xs, xs)
points = np.vstack([xx.ravel(), yy.ravel()]).T
```


```python
mask = np.triu(np.ones_like(S), k=1).astype(bool)
```

## 全 1 vector

`np.ones(4)`

**读作**：由 1 组成的 vector。

**Shape/返回值**：shape `(4,)`。

**用途**：简单的测试数据。

## 同形全 1

`np.ones_like(t)`

**读作**：与 `t` shape 相同、entry 全为 1 的数组。

**Shape/返回值**：与 `t` shape 相同。

**用途**：常数 feature column。

## 同形常数数组

`np.full_like(t, value)`

**读作**：构造与 `t` shape 相同、所有 entry 都等于同一个值的数组。

**Shape/返回值**：与 `t` shape 相同。

**用途**：基准数组与绘图辅助。

## 零数组

`np.zeros((m, n))`

**读作**：$m\times n$ 的零数组。

**Shape/返回值**：shape `(m, n)`。

**用途**：占位与测试数据。

## identity matrix

`np.eye(n)`

**读作**：identity matrix。

**Shape/返回值**：shape `(n, n)`。

**用途**：inverse 与 rank 检查。

## 按 column 堆叠

`np.column_stack([...])`

**读作**：把若干一维数组并排放成 columns。

**Shape/返回值**：二维数组。

**用途**：least-squares 模型的 design matrix。

## affine 多项式的 design matrix

```python
A = np.column_stack([np.ones_like(xs), xs])
```

**读作**：把采样的常数 feature 和采样的 $x$ feature 放成 columns。

**Shape/返回值**：两个 columns 的 design matrix。

**用途**：采样数据的 least-squares 直线拟合。

## 二次多项式的 design matrix

```python
A2 = np.column_stack([np.ones_like(xs), xs, xs**2])
```

**读作**：把采样的 $1$、$x$、$x^2$ 三个 features 放成 columns。

**Shape/返回值**：三个 columns 的 design matrix。

**用途**：采样数据的 least-squares 二次拟合。

## 采样平面的 design matrix

```python
A = np.column_stack([np.ones_like(xx), xx, yy])
```

**读作**：把采样的 $1$、$x$、$y$ 三个 features 放成 columns。

**Shape/返回值**：三个 columns 的 design matrix。

**用途**：采样数据的最佳拟合平面。

## diagonal matrix

`np.diag(s)`

**读作**：构造对角 entry 为 `s` 的 diagonal matrix。

**Shape/返回值**：当 `s` 是一维数组时，得到一个 square matrix。

**用途**：SVD 的因子 matrix 与 PCA score 检查。

## 采样网格

`np.linspace(a, b, N)`

**读作**：等距分布的采样点。

**Shape/返回值**：一维数组。

**用途**：绘图与采样网格。

## 二元采样网格

`np.meshgrid(grid, grid)`

**读作**：为所有网格取值组合构造 coordinate 数组。

**Shape/返回值**：两个数组，分别是矩形网格上的 $x$ coordinate 和 $y$ coordinate。

**用途**：在网格上对二元 function 采样。

## 竖直堆叠

`np.vstack([a, b])`

**读作**：把数组作为 rows 堆叠起来。

**Shape/返回值**：二维数组。

**用途**：把采样的 coordinates 整理成点表。

## 展平网格

`X.ravel()`

**读作**：把 `X` 的所有 entry 排成一个一维数组。

**Shape/返回值**：一维数组。

**用途**：把网格 coordinates 变成样本点的 columns。

## attention mask

`np.triu(np.ones_like(S), k=1).astype(bool)`

**读作**：可选的 attention mask 写法。

**Shape/返回值**：Boolean 数组。

**用途**：可选的 attention 代码。

least squares 中的 design matrix 常用 `np.column_stack` 构造，每个 feature 对应一个 column。attention mask 的写法是可选内容，在 [Boolean masks、复制与 attention 辅助函数](app-computation-13.md#appcomp-attention-helpers) 中解释。
