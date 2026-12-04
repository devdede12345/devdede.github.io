# B.14 可选：绘图

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/appcomp-plotting.html)。


<a id="appcomp-plotting"></a>

**这一节是可选内容，帮助你读懂可选的可视化代码。** 它不属于主要的数学计算。


```python
import matplotlib.pyplot as plt

plt.figure(figsize=(5, 4))
plt.imshow(A)
plt.colorbar(label="attention weight")
plt.title("Attention weights")
plt.xlabel("Key index")
plt.ylabel("Query index")
plt.xticks(range(len(tokens)), tokens)
plt.yticks(range(len(tokens)), tokens)
plt.show()
```

一些可选的几何变换图使用折线图，而不是图像。


```python
plt.figure(figsize=(4, 4))
plt.plot(X_square[0], X_square[1], "o-", label="original")
plt.plot(Y_square[0], Y_square[1], "o-", label="transformed")
plt.axis("equal")
plt.grid(True)
plt.legend()
plt.show()
```


```python
fig, ax = plt.subplots(figsize=(5, 4))
ax.plot(xs, ys)
plt.show()
```

## 创建图形

`plt.figure(...)`

**读作**：开始一张图。

**输出**：一个图形对象。

**用途**：绘图设置。

## 图形与坐标轴

`plt.subplots(...)`

**读作**：创建一张图及其坐标轴对象。

**输出**：图形与坐标轴对象。

**用途**：可选的绘图定制。

## matrix 图像

`plt.imshow(A)`

**读作**：把 matrix 显示为图像。

**输出**：一张图像。

**用途**：attention weight 与 matrix。

## 颜色条

`plt.colorbar(...)`

**读作**：添加颜色刻度条。

**输出**：一个颜色条。

**用途**：解读 matrix 图像。

## 标签

`plt.title(...)`, `plt.xlabel(...)`, `plt.ylabel(...)`

**读作**：添加标签。

**输出**：文字标签。

**用途**：让图可读。

## 刻度标签

`plt.xticks(...)`, `plt.yticks(...)`

**读作**：添加刻度标签。

**输出**：坐标轴标签。

**用途**：token 标签。

## 折线图

`plt.plot(...)`

**读作**：画出相连的点或曲线。

**输出**：一张折线图。

**用途**：几何图。

## 等比例坐标

`plt.axis("equal")`

**读作**：横纵坐标使用相同比例。

**输出**：绘图设置。

**用途**：保证几何形状不变形。

## 网格线

`plt.grid(True)`

**读作**：显示网格。

**输出**：绘图设置。

**用途**：可选的几何图。

## 图例

`plt.legend()`

**读作**：显示曲线标签。

**输出**：图例。

**用途**：比较多条曲线。

## 显示图形

`plt.show()`

**读作**：显示图形。

**输出**：渲染出的图。

**用途**：notebook。
