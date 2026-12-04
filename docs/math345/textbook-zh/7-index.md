# 第七章：abstract vector spaces 与 polynomial approximation

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/u7-abstract-vector-spaces-polynomial-approximation.html)。


<a id="u7-abstract-vector-spaces-polynomial-approximation"></a>

前面几个单元主要研究 $\mathbb R^n$ 中的 vectors。本单元引入 vector spaces 和 inner product spaces 作为抽象的背景：在其中，同样的代数与几何思想依然适用。matrices 和多项式是主要的例子。随后，polynomial spaces 作为一个综合性的例子：选定 inner product 之后，projection 把 least squares、Taylor approximation 和 Gram-Schmidt 联系在一起。

**核心问题**：当 vectors 是 matrices 或多项式时，哪些结论仍然成立？inner product 又是怎样决定 projection 和最佳近似的？

**学习目标**：学完本章后，你应当能够：


- U7-LO1：验证 vector space 的性质，并在某条性质不成立时给出反例。

- U7-LO2：在非标准的 vector spaces（尤其是 matrix spaces 和 polynomial spaces）中，运用 subspace、span、linear independence、basis、dimension 和 coordinates。

- U7-LO3：验证 inner product 的性质，用 matrices 表示 inner products，计算 inner products、norms 和距离，对 vectors 做 normalization，检验 orthogonality，并解释改变 inner product 会怎样改变几何。

- U7-LO4：构造 Gram matrices，并在有限维 inner product spaces 中推导、求解和解释 projection 方程，包括 $G\mathbf c=\mathbf b$。

- U7-LO5：利用 residual 条件和误差度量，构造并比较 Taylor 近似、连续 least-squares 近似和采样 least-squares 近似，包括在区间收缩时的比较。

- U7-LO6：在 polynomial spaces 中应用 Gram-Schmidt，并解释得到的 orthogonal 多项式 basis。

**技能清单**：验证 vector space 公理；检验 subspace 性质；在 matrix spaces 和 polynomial spaces 中写出 bases、dimensions 和 coordinate vectors；检验 inner product 的性质；由 inner products 计算 norms 和距离；构造 Gram matrices；解 projection 方程；比较 residual 条件；运行 Gram-Schmidt。


## 本章目录

- [7.1 abstract vector spaces](7-1.md)
- [7.2 inner product spaces](7-2.md)
- [7.3 polynomial spaces 与全课程的联系](7-3.md)
- [7.4 代码回顾](7-4.md)
- [7.5 练习](7-5.md)
- [7.6 本章要点](7-6.md)

