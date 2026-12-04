# 附录 A：Transformer 综合练习

!!! note "译文与来源"

    本页依据 2026 年 11 月 3 日读取的官方 v0.2 源文件制作。数学术语保留英文；原书公式、代码、例题、活动、证明与解答保留。译稿使用机器辅助翻译并进行数学与排版检查，未经原作者审定。原作者：Jacob Denson、Kaitlyn Phillipson、Sebastien Roch。除原书另有注明外，遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。[阅读英文原文](https://math345-textbook.github.io/transformer-wrap-up-worksheet.html)。


<a id="transformer-wrap-up-worksheet"></a>

这份可选练习要求你用课程中学过的工具来阅读一个简化的 Transformer block：vector、dot product、matrix multiplication、affine map、null space、nonlinear function、Jacobian、gradient、优化、rank 以及 low-rank 结构。

目标不是讲授 large language model 的完整工程实现，而是让你认出其中的数学，并说明信息如何在一个简化模型中流动。

**核心问题**：第 1–6 单元的工具如何帮助我们读懂 Transformer 式的计算？

**如何使用这份练习**：按顺序完成各个活动。每个活动都要求你判断用到的是课程中的哪一种工具，而不是从零开始学习一个新的 Transformer 主题。


<a id="ep-transformers-not-covered"></a>

**说明：本练习的范围**

本练习不涉及 tokenization、真实训练数据集、硬件、经过 attention 的 backpropagation、模型评估、alignment、fine-tuning 流程或 prompt engineering。这些主题属于其他课程。这里我们只专注于读懂一个简化的计算。


<a id="ep-transformers-linked-notebook"></a>

**说明：配套 notebook**

与本练习配套的小型计算，请使用 [Transformer Wrap-Up Lab: A Tiny Attention Block](https://sebroc.github.io/MATH345-Course-Materials/labs/#lab-transformer-wrap-up)。这个 notebook 用来解读 shape、dot product、mask、weighted average、logits 和一个小型 loss；它不是真正的模型训练作业。

涉及逐 row softmax、mask、`np.triu`、`.astype(bool)`、`.copy()`、`np.outer` 和绘图的 attention block 代码，请参阅编程速查中的 [Boolean masks、复制与 attention 辅助函数](app-computation-13.md#appcomp-attention-helpers) 和 [可选：绘图](app-computation-14.md#appcomp-plotting)。

**练习目标**：学完本附录后，你应该能够：


1. 读懂 token matrix $X$，并检查 $Q=XW_Q$、$K=XW_K$、$V=XW_V$、$S=QK^T$ 和 $H=A_{\mathrm{att}}V$ 的 shape。

2. 把 attention 解释为 dot product score、attention weight 以及 value vector 的 weighted average。

3. 区分 Transformer 式 block 中的 linear、affine、nonlinear 和依赖数据的运算。

4. 用 null space 的语言解释输出层 $\ell=Wh+b$。

5. 把训练 loss 和 gradient descent 更新理解为一个 optimization problem。

6. 用 rank 和存储量解释 low-rank 更新 $W_{\mathrm{new}}=W+BC$。

**记号卡：一个简化的 attention head。** 假设一个序列有 $L$ 个 token，每个 token 用 $\mathbb R^d$ 中的一个 vector 表示。把这些 token vector 存为

$$
X\in\mathbb R^{L\times d}
$$

的各个 row。令

$$
Q=XW_Q,\qquad K=XW_K,\qquad V=XW_V.
$$

score matrix 为

$$
S=QK^T.
$$

一个 nonlinear 的加权规则把 $S$ 的每个 row 转换为 attention weight。我们把得到的 matrix 记为

$$
A_{\mathrm{att}}.
$$

attention output 为

$$
H=A_{\mathrm{att}}V.
$$


在 Transformer 的 attention 中，加权规则通常是逐 row 的 softmax，之前可能还会做 scaling 和 masking。第 3 单元把逐 row 的 softmax 当作一个 nonlinear function 来处理。


<a id="fig-transformers-block-schematic"></a>

*Transformer block 是一个 nonlinear 的信息处理器，由 linear map、dot product、weighted average 和 nonlinear 运算构建而成。*

![一张竖直的流程图：从 X 出发，依次向下经过得到 Q、K、V 的 linear map、dot product score、softmax 或 masking、加权后的 value、residual 更新和 feed-forward 层。红色箭头按顺序连接各个方框。最后一个方框表示该 block 输出更新后的 X。](images/transformer-block-schematic.png)


??? info "图像说明"

    一张竖直的流程图：从 $X$ 出发，依次向下经过得到 $Q$、$K$、$V$ 的 linear map、dot product score、softmax 或 masking、加权后的 value、residual 更新和 feed-forward 层。红色箭头按顺序连接各个方框。最后一个方框表示该 block 输出更新后的 $X$。


<a id="act-ep-transformer-data-card"></a>

**活动：Transformer 数据卡**

假设

$$
X\in\mathbb R^{4\times 3},\qquad W_Q,W_K,W_V\in\mathbb R^{3\times 2}.
$$

定义

$$
Q=XW_Q,\qquad K=XW_K,\qquad V=XW_V,\qquad S=QK^T.
$$

一个逐 row 的加权规则给出

$$
A_{\mathrm{att}}\in\mathbb R^{4\times 4},
$$

而 attention output 为

$$
H=A_{\mathrm{att}}V.
$$


1. $Q,K,V,S,A_{\mathrm{att}},H$ 的 shape 分别是什么？

2. $S_{ij}$ 比较的是什么？

3. $A_{\mathrm{att}}$ 的第 $i$ 个 row 控制什么？

4. 哪个乘积构成了 value vector 的 weighted average？

5. 哪一步是 nonlinear 的？

6. 哪些单元解释了这些步骤？

**学习目标**：U1-LO3、U1-LO6、U1-LO8、U3-LO7。

??? success "解答"

    $Q,K,V$ 都是 $4\times 2$。score matrix $S=QK^T$ 是 $4\times 4$。attention weight matrix $A_{\mathrm{att}}$ 是 $4\times 4$，所以 $H=A_{\mathrm{att}}V$ 是 $4\times 2$。entry $S_{ij}$ 比较 token $i$ 的 query 与 token $j$ 的 key。$A_{\mathrm{att}}$ 的第 $i$ 个 row 给出组合 $V$ 的各个 row 时所用的权重。乘积 $A_{\mathrm{att}}V$ 构成 weighted average。把 score 转换为 attention weight 的加权规则是 nonlinear 的。第 1、2、3、5、6 单元提供了主要工具。


<a id="act-ep-transformer-linearity-audit"></a>

**活动：linearity 检查**

对每个运算，判断它关于相应输入是 linear、affine、nonlinear，还是依赖数据的。


1. $X\mapsto XW_Q$

2. $x\mapsto W_1x+b_1$

3. $x\mapsto \sigma(x)$，其中 $\sigma$ 逐 coordinate 作用

4. $S\mapsto \operatorname{softmax}_{\mathrm{rows}}(S)$

5. $(A_{\mathrm{att}},V)\mapsto A_{\mathrm{att}}V$

6. $(x,\Delta x)\mapsto x+\Delta x$

7. $x\mapsto \operatorname{normalize}(x)$

**学习目标**：U1-LO7、U3-LO5、U3-LO7。

??? success "解答"

    1 关于 $X$ 是 linear 的。2 关于 $x$ 是 affine 的。3 是 nonlinear 的。4 是 nonlinear 的。5 关于数对 $(A_{\mathrm{att}},V)$ 是 bilinear 的：固定其中一个时，关于另一个是 linear 的。6 作为数对 $(x,\Delta x)$ 的映射是 linear 的，表示 vector addition。7 一般是 nonlinear 的。因此，一个 Transformer 式 block 可以包含许多 matrix multiplication，但整体并不是一个 linear map。


<a id="act-ep-transformer-attention-or-projection"></a>

**活动：attention 还是 projection？**

attention 和 orthogonal projection 都用到 dot product。把下面每条描述与 attention、projection 或两者都对应起来。


1. 构造 dot product score。

2. 产生用于 weighted average 的权重。

3. 在一个 subspace 中寻找最近的 vector。

4. 带有 residual orthogonal 的条件。

5. 可能对 score 使用 nonlinear 的 normalization 规则。

6. 用 $A^Tr=0$ 这类方程来检验。

**学习目标**：U1-LO1、U4-LO4、U4-LO5。

??? success "解答"

    1 在两种情形中都可能出现。2 属于 attention。3 属于 projection。4 属于 projection。5 属于 attention。6 属于 projection。两者的主要区别是：attention 用 score 来混合 value vector，而 orthogonal projection 求解的是带有 orthogonal residual 的最近 vector 问题。


<a id="act-ep-transformer-output-layer-null-space"></a>

**活动：输出层与被遗忘的 hidden 方向**

最后的 hidden vector $h$ 通过

$$
\ell=Wh+b
$$

转换为 score。假设 $Wz=0$。


1. 比较 $W(h+z)+b$ 与 $Wh+b$。

2. 哪个 subspace 包含 $z$？

3. 这说明 score 能否唯一确定 hidden vector？

4. bias vector $b$ 会改变哪些方向被遗忘吗？

**学习目标**：U2-LO3、U2-LO6、U1-LO7。

??? success "解答"

    $$
    W(h+z)+b=Wh+Wz+b=Wh+b.
    $$

    vector $z$ 属于 $\operatorname{null}(W)$。相差 $z$ 的两个 hidden vector 给出相同的 score。bias 会平移 score，但不改变条件 $Wz=0$。


<a id="act-ep-transformer-training-objective"></a>

**活动：读懂训练目标**

一个简化的 next-token 训练目标是

$$
L(\theta)=-\sum_{i=1}^{L-1}\log p_\theta(t_{i+1}\mid t_1,\ldots,t_i).
$$

一步 gradient descent 的形式为

$$
\theta_{k+1}=\theta_k-\alpha\nabla L(\theta_k).
$$


1. parameters 是什么？

2. 被最小化的量是什么？

3. 哪个符号是 learning rate？

4. $\nabla L(\theta_k)$ 在局部描述了什么？

5. 为什么这是一个 optimization problem？

**学习目标**：U3-LO9。

??? success "解答"

    parameters 都收集在 $\theta$ 中。被最小化的是 loss $L(\theta)$。learning rate 是 $\alpha$。gradient $\nabla L(\theta_k)$ 给出 loss 在局部增长最快的方向，因此用负 gradient 方向来下降。这是一个 optimization problem，因为训练就是调整 parameters 来减小 loss。


<a id="act-ep-transformer-low-rank-update"></a>

**活动：读懂 low-rank 更新**

模型中的一个 matrix 按

$$
W_{\mathrm{new}}=W+BC
$$

更新，其中

$$
W\in\mathbb R^{m\times n},\qquad B\in\mathbb R^{m\times r},\qquad C\in\mathbb R^{r\times n},\qquad r\ll \min(m,n).
$$


1. $BC$ 的 shape 是什么？

2. 为什么 $\operatorname{rank}(BC)\le r$？

3. 与 $W$ 相比，$B$ 和 $C$ 一共存储多少个 entry？

4. 这是否意味着 $W_{\mathrm{new}}$ 的 rank 很低？

**学习目标**：U2-LO3。

??? success "解答"

    乘积 $BC$ 的 shape 是 $m\times n$，与 $W$ 一致。由于 $BC$ 要经过一个 $r$ 维的中间空间，它的 rank 至多为 $r$。两个因子共存储 $mr+rn=r(m+n)$ 个 entry，而 $W$ 存储 $mn$ 个 entry。这并不意味着 $W_{\mathrm{new}}$ 的 rank 很低：低 rank 的是更新量 $BC$，整个 matrix $W+BC$ 的 rank 仍可能很大。


<a id="act-ep-transformer-course-concept-map"></a>

**活动：课程概念图**

完成下表。


| 课程概念 | 在本练习中出现的位置 | 来自哪个单元 |
|---|---|---|
| Vectors | ____ | ____ |
| Dot products | ____ | ____ |
| Matrix multiplication | ____ | ____ |
| Affine maps | ____ | ____ |
| Null space | ____ | ____ |
| Nonlinear functions | ____ | ____ |
| Jacobians | ____ | ____ |
| Projection 与 least squares | ____ | ____ |
| Gradients | ____ | ____ |
| Eigenvalues、quadratic forms 与 Hessian 曲率 | ____ | ____ |
| Rank 与 SVD | ____ | ____ |

**学习目标**：U1-LO8、U2-LO3、U3-LO7、U3-LO9、U4-LO4、U6-LO7。

??? success "解答"

    - Vectors：token 的表示；第 1 单元。

    - Dot products：attention score；第 1 单元。

    - Matrix multiplication：$Q=XW_Q$、$K=XW_K$、$V=XW_V$、$S=QK^T$、$H=A_{\mathrm{att}}V$；第 1 单元。

    - Affine maps：$Wh+b$ 这类层；第 1 单元。

    - Null space：输出层检测不到的 hidden 方向；第 2 单元。

    - Nonlinear functions：softmax、activation、normalization；第 3 单元。

    - Jacobians：nonlinear block 的局部 linear 行为；第 3 单元。

    - Projection 与 least squares：第 4 单元中的最近 vector 问题和 residual 检查，以及第 5 单元中的 least-squares 应用。

    - Gradients、critical point 与 gradient descent：把训练看作 first-order optimization；第 3 单元。

    - Eigenvalues、quadratic forms、Hessian 曲率：二阶结构与分类；第 5 单元。

    - Rank 与 SVD：被传递和被遗忘的方向、singular values 与 fundamental subspaces；第 6 单元。


<a id="ep-transformers-wrap-up-highlights"></a>

**说明：本附录要点**

**核心问题**：课程中的工具如何帮助我们读懂 Transformer 式的计算？

**记号**：$X$、$Q=XW_Q$、$K=XW_K$、$V=XW_V$、$S=QK^T$、$A_{\mathrm{att}}$、$H=A_{\mathrm{att}}V$、$\ell=Wh+b$、$L(\theta)$、$W_{\mathrm{new}}=W+BC$。

**主要思想**：Transformer 式 block 不是单个 linear map。它是一个 nonlinear function，由 linear map、dot product、weighted average、affine map、nonlinear 加权规则、residual 相加、normalization 和优化共同构建而成。

**课程综合**：第 1 单元解释 vector、dot product、matrix product、weighted average 和 affine map。第 2 单元解释被遗忘的方向。第 3 单元解释 nonlinear function、local linearization、gradient、critical point 和 gradient descent。第 4 单元把 attention 与 projection 区分开。第 5 单元提供 eigenvalues、quadratic forms、Hessian 曲率和 least-squares 应用。第 6 单元解释 constrained optimization、principal directions 和 SVD。low-rank 更新的活动把第 1 单元的 matrix shape 与第 2 单元的 rank 结合在一起。

如果你能读懂这些公式，并说明每一步用到了课程中的哪种工具，这份练习就达到了目的。


<a id="ep-transformers-further-reading"></a>

**补充说明：延伸阅读**

与本练习相关的 Transformer、GPT 式语言模型以及 low-rank adaptation 的阅读材料，见[参考文献](app-references-index.md#backmatter-references)。
