# 第五章：eigenvalues 与 second-order optimization

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/u5-optimization-training.html)。


<a id="u5-optimization-training"></a>

eigenvectors 指出这样一些方向：square matrix 把这些方向上的输入映回同一条直线上。diagonalization 把足够多的这类方向组织成一个 coordinate system，在其中 matrix 的作用就是沿各个方向分别伸缩。symmetric matrices 可以取 orthonormal 的 eigenvector coordinates，这也能简化 quadratic forms。接着，本章把这些工具用于 Hessian，并从 projection、gradient 和曲率三个角度重新理解 least squares。

**核心问题**：沿哪些方向观察，matrix 的作用最简单？这些方向如何描述 quadratic forms，以及一个 function 在某点附近的局部 shape？projection、gradient 为零和曲率，为什么描述的是同一个 least-squares 问题？

**准备情况自测**：开始本章前，可以先做 [Unit 5 readiness check](https://math345-textbook.github.io/readiness/u5/)。它会检查本章所依赖的第 1–4 单元知识，并提示你优先复习哪些内容。

**学习目标**：学完本章后，你应当能够：


- U5-LO1：计算 eigenvalues、eigenvectors 和 eigenspaces，并把 eigenvectors 理解为：所在直线被 square matrix 保持不变的方向。

- U5-LO2：判断一个 matrix 是否 diagonalizable；在可能时构造 diagonalization

    $$
    A=PDP^{-1}
    $$

    并用它简化 matrix 的作用与幂的计算。

- U5-LO3：对 symmetric matrices 做 orthogonal diagonalization，并把 spectral theorem 理解为一次 orthonormal 的 coordinates 变换。

- U5-LO4：表示并计算 quadratic forms，解释它们的 scaling 行为，在 principal axes coordinates 中分析它们，并把 symmetric matrices 分类为 positive definite、negative definite 或 indefinite。

- U5-LO5：构造并使用 Taylor polynomial 与 quadratic approximation，利用 Hessian 的 eigenvalues、contour plot 以及二元情形的 discriminant 简便判别法，对 critical point 进行分类。

- U5-LO6：通过 residual orthogonality、零 gradient、Hessian 曲率、全局最小性和唯一性，推导并解释 least squares。


**技能清单**：计算 eigenvalues、eigenvectors、eigenspaces、diagonalization、matrix 的幂、orthogonal diagonalization、quadratic forms、definiteness、用 Hessian eigenvalues 分类、normal equations 和 residual 检查。


## 本章目录

- [5.1 eigenvalues、eigenvectors 与 diagonalization](5-1.md)
- [5.2 symmetric matrices 与 orthogonal diagonalization](5-2.md)
- [5.3 quadratic forms 与 definiteness](5-3.md)
- [5.4 Hessian 与 second derivative test](5-4.md)
- [5.5 （选学）重新理解 least squares：两种视角](5-5.md)
- [5.6 代码回顾](5-6.md)
- [5.7 练习](5-7.md)
- [5.8 本章要点](5-8.md)

