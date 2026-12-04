# Lab 索引

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/lab-index.html)。


<a id="lab-index"></a>

这些 notebook 是教材的配套补充材料，并不是需要长时间课后完成的编程作业。每个 lab 的主线部分都设计为课堂使用或在指导下复习。

**Lab U1：vectors、相似度、attention 与 matrix 作用。**第 1 单元。包含可选的热身部分和可选的拓展部分。重点：把简短的 NumPy 代码片段读作数学记号；解释 norm、dot product、cosine similarity、attention 式 weighted average、matrix-vector product、matrix product、几何上的 matrix 作用以及 affine map。**学习目标**：U1-LO1、U1-LO2、U1-LO3、U1-LO4、U1-LO5、U1-LO6、U1-LO7、U1-LO8。

**Lab U2：理解一个 linear map。**第 2 单元。重点：把简短的 NumPy 与 SymPy 代码片段读作数学记号；解释可达到的输出、row reduction、平面的交、homogeneous system、被“遗忘”的方向、rank、null vector、冗余 feature、determinant 以及 inverse 检查。**学习目标**：U2-LO1、U2-LO2、U2-LO3、U2-LO5、U2-LO6、U2-LO7。

**Lab U3：Jacobian matrix 与 local linearization。**第 3 单元。重点：在 SymPy 中读出一阶和二阶 partial derivative、gradient、Hessian 与 Jacobian matrix；追踪从 vector 预测到 scalar 平方误差的过程、局部 loss 预测、chain rule、一步下降，以及冗余 feature 造成的严格平坦方向。包含可选的方格网格可视化和额外的模型模块复习。**学习目标**：U3-LO1、U3-LO3、U3-LO4、U3-LO5、U3-LO6、U3-LO8、U3-LO9。

**Lab U4：作为 projection 的回归。**第 4 单元。重点：design matrix、least squares、residual 的 orthogonality，以及可选的固定 nonlinear features。**学习目标**：U4-LO4、U4-LO5、U4-LO7。

**Lab U5：Hessian eigenvalues 与 least squares。**第 5 单元。重点：把 Hessian eigenvalues 解释为曲率信息；在 least squares 中把 residual orthogonality、零 gradient 与 Hessian eigenvalues 联系起来。开头部分回顾第 3 单元中的 gradient descent 和最后一层的 outer product 更新。**学习目标**：U3-LO6、U3-LO9、U5-LO5、U5-LO6。

**Lab U6：constraints、PCA 与 SVD。**第 6 单元。重点：把简短的 NumPy 代码片段读作数学记号；检查单个和多个 constraint 的 Lagrange 条件；把 quadratic form 与 maximum stretch 联系起来；对数据做 centering 并构造 covariance；计算 PCA score、重构、residual 与 principal coordinates；比较 PCA 与回归；把 PCA 与 SVD 联系起来；从 SVD 中读出 rank 与 four fundamental subspaces。**学习目标**：U6-LO2、U6-LO3、U6-LO4、U6-LO5、U6-LO6、U6-LO7。

**Lab U7：polynomial approximation。**第 7 单元。重点：读懂多项式 feature matrix、least-squares coefficients、拟合值、residual 检查、区间收缩时的 coefficients、Gram-Schmidt 检查以及采样数据的平面拟合。比较 Taylor 近似、连续 least-squares 近似与采样 least-squares 近似。**学习目标**：U7-LO3、U7-LO4、U7-LO5、U7-LO6。

**Transformer 综合 Lab：一个微型 attention block。**对应附录：Transformer 综合练习。状态：可选拓展。重点：token matrix、attention score、mask、加权后的 value、logits 以及一个小型 loss。**学习目标**：U1-LO3、U1-LO6、U1-LO8、U3-LO7、U3-LO8。
