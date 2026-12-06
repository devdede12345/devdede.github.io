# BST：删除、遍历与递归
## 1. 删除的三种情况

**Remove**: 删除第一个找到的匹配节点，并调整树使其仍满足 BST 性质。先像查找一样找到节点 X，再分三种情况：

| 情况 | 做法 |
|---|---|
| X 是叶子 | 把父节点指向 X 的那个孩子指针设为 null；若 X 是根，root 设为 null，树变空 |
| X 只有一个孩子 | 让父节点指向 X 的孩子指针改指向 X 唯一的孩子；若 X 是根，root 改为这个孩子 |
| X 有两个孩子 | 找 X 的后继（右子树中最左的节点），把后继的键复制到 X，再到右子树中删除后继 |

两个孩子的情况最复杂。后继是右子树最左的节点，它**没有左孩子**，所以删除后继时一定落入前两种简单情况。用后继的键覆盖 X 后，X 仍大于左子树所有键（后继比 X 大）、小于右子树剩余的键（后继是右子树中最小的），BST 性质保持不变。

例：

- 删除叶子 25：`19;14,25` → 19 的右孩子设为 null。
- 删除只有一个孩子的 42：`33;28,42;—,58`（58 是 42 的右孩子）→ 33 的右孩子改为 58。
- 删除有两个孩子的 25：`19;14,25`，25 的孩子为 21、30，30 的孩子为 27、68。后继是 27（从 30 往左走到底），把 27 复制到原来 25 的位置，再把 30 的左孩子设为 null。

```text
删除前              删除后
    19                 19
   /  \               /  \
 14    25           14    27
      /  \               /  \
    21    30           21    30
         /  \                  \
       27    68                 68
```

## 2. 删除的实现

用 parent 记录当前节点的父节点。遇到“两个孩子”时，把后继的键复制到当前节点后，**不另写一段删除后继的代码**，而是把要删除的键换成后继的键，从当前节点的右子树继续同一个循环。

```java
public boolean remove(int key) {
    Node parent = null;
    Node cur = root;
    while (cur != null) {
        if (cur.key == key) {
            if (cur.left == null || cur.right == null) {
                // 叶子或只有一个孩子：用唯一的孩子（可能是 null）顶替 cur
                Node child = (cur.left != null) ? cur.left : cur.right;
                if (parent == null) {
                    root = child;
                } else if (parent.left == cur) {
                    parent.left = child;
                } else {
                    parent.right = child;
                }
                return true;
            }
            // 两个孩子：找后继
            Node successor = cur.right;
            while (successor.left != null) {
                successor = successor.left;
            }
            cur.key = successor.key;   // 复制后继的键
            parent = cur;
            cur = cur.right;           // 到右子树中继续删除后继
            key = successor.key;
        } else if (key < cur.key) {
            parent = cur;
            cur = cur.left;
        } else {
            parent = cur;
            cur = cur.right;
        }
    }
    return false;                      // 没找到
}
```

把“叶子”和“只有一个孩子”合在一起写：叶子的两个孩子都是 null，`child` 就是 null，效果正是把父节点的指针设为 null。

找到要删除的键时，如果 parent 不为 null，就说明这个键不在根节点里。

### 删除的代价

从根往下找节点，每层访问一个节点；两个孩子的情况还要继续往下找后继。最坏情况下相当于从根到叶子走两遍。有 log₂N 层时 O(log N)，退化成 N 层时 O(N)。只用到两个指针，加上一个指针和一份键的拷贝，额外空间总是 O(1)。

## 3. 中序遍历

**Tree traversal**: 树的遍历；访问每个节点一次，并对其执行某种操作。

**Inorder traversal**: 中序遍历；按从小到大的顺序访问 BST 的所有节点，例如按顺序打印。从根开始，递归地处理左子树，再处理当前节点，再处理右子树。

```java
public void printInOrder(Node node) {
    if (node == null) {
        return;
    }
    printInOrder(node.left);
    System.out.print(node.key + " ");
    printInOrder(node.right);
}
```

对 51;36,88;27,43 输出 `27 36 43 51 88`。调用顺序是：先一路向左递归到 27 的左孩子（null），返回后打印 27；处理 27 的右孩子（null）后返回 36，打印 36；再递归 43……最后打印 51，再处理右子树 88。

把 `if (node == null) return;` 改写成 `if (node != null) { … }` 包住三行，效果完全相同。

## 4. 访问者：把“做什么”作为参数

遍历时**访问**一个节点，指对它执行我们关心的操作。打印只是其中一种，也可能是写入文件、拼成字符串，或者加入一个列表。与其为每种需求都重写一遍遍历逻辑，不如把操作作为参数传入：

```java
import java.util.function.IntConsumer;

public void inOrder(Node node, IntConsumer visitor) {
    if (node == null) {
        return;
    }
    inOrder(node.left, visitor);
    visitor.accept(node.key);
    inOrder(node.right, visitor);
}
```

```java
tree.inOrder(tree.root, key -> System.out.print(key + " "));   // 打印

int[] count = {0};
tree.inOrder(tree.root, key -> count[0]++);                    // 计数

List<Integer> keys = new ArrayList<>();
tree.inOrder(tree.root, keys::add);                            // 收集到列表
```

新增一种访问方式时，遍历方法本身不需要修改。访问者函数是作为参数传进来的，不是固定调用某个全局函数。

## 5. 其他三种遍历

| 遍历 | 对每个节点 N 的处理顺序 |
|---|---|
| Reverse inorder（反向中序） | 右子树 → N → 左子树，从大到小 |
| Preorder（前序） | N → 左子树 → 右子树 |
| Postorder（后序） | 左子树 → 右子树 → N |

三者代码与中序几乎相同，只是三行的顺序不同。

例：

```text
            70
          /    \
        14      91
       /  \    /  \
     11   63  78   96
         /  \  \
       32   69  77
```

| 遍历 | 结果 |
|---|---|
| 中序 | 11, 14, 32, 63, 69, 70, 77, 78, 91, 96 |
| 反向中序 | 96, 91, 78, 77, 70, 69, 63, 32, 14, 11 |
| 前序 | 70, 14, 11, 63, 32, 69, 91, 78, 77, 96 |
| 后序 | 11, 32, 69, 63, 14, 77, 78, 96, 91, 70 |

!!! tip "前序与后序的用途"

    按前序结果依次插入一棵空 BST，可以重建出完全相同的树，常用于保存与复制。后序先处理孩子再处理父节点，适合释放整棵树或计算每棵子树的汇总值（比如上一页的树高）。

## 6. 父节点指针

BST 的节点也可以多存一个指向父节点的指针 parent。后面学到的平衡 BST 会用它沿树向上，找到父节点、祖父节点或兄弟节点。有了 parent 指针，插入和删除时要多维护它。

```java
static class PNode {
    int key;
    PNode left, right, parent;
    PNode(int key) { this.key = key; }
}

// 用 newChild 替换 parent 的孩子 currentChild
boolean replaceChild(PNode parent, PNode currentChild, PNode newChild) {
    if (parent.left != currentChild && parent.right != currentChild) {
        return false;
    }
    if (parent.left == currentChild) {
        parent.left = newChild;
    } else {
        parent.right = newChild;
    }
    if (newChild != null) {
        newChild.parent = parent;
    }
    return true;
}
```

- 插入时，新节点挂到 cur 下面后，要设 `node.parent = cur`；插入空树时 `node.parent = null`。
- 删除时，分四种情况：
    1. 两个孩子：把后继的数据复制到当前节点，再**递归地**删除后继节点。
    2. 根节点，最多一个孩子：root 改为那个孩子，并把新根的 parent 设为 null。
    3. 只有左孩子：`replaceChild(node.parent, node, node.left)`。
    4. 只有右孩子，或者是叶子：`replaceChild(node.parent, node, node.right)`。
- 按键删除先用 search 找到节点，再按节点删除；键不在树中时节点为 null，什么都不做。只有一个节点的树也能正常删除（落入第 2 种情况）。

!!! warning "replaceChild 的前提"

    replaceChild 会读取 parent.left，传入 null 的 parent 会出错，所以删除根节点要走第 2 种情况，不能调用 replaceChild。

## 7. 递归写法

### 递归查找

两个基本情况：节点为 null，返回 null；键相等，返回该节点。否则根据大小递归查找左子树或右子树。

```java
public Node searchRecursive(Node node, int key) {
    if (node == null) {
        return null;
    }
    if (key == node.key) {
        return node;
    }
    if (key < node.key) {
        return searchRecursive(node.left, key);
    }
    return searchRecursive(node.right, key);
}
```

例：在 64;32,80;16,40,—,96 中查找 40：searchRecursive(64) → searchRecursive(32) → searchRecursive(40)，返回节点 40，每层把结果原样返回给上一层。

### 递归求父节点

与查找类似，但比较的是“当前节点的某个孩子是不是目标节点”：

```java
public Node getParent(Node subtreeRoot, Node node) {
    if (subtreeRoot == null) {
        return null;
    }
    if (subtreeRoot.left == node || subtreeRoot.right == node) {
        return subtreeRoot;
    }
    if (node.key < subtreeRoot.key) {
        return getParent(subtreeRoot.left, node);
    }
    return getParent(subtreeRoot.right, node);
}
```

对根节点调用会返回 null，因为根没有父节点。

### 递归插入与删除

递归插入：树为空就设为根，否则从根开始递归，直到找到为 null 的孩子位置。

```java
public void insertRecursive(Node parent, Node node) {
    if (node.key < parent.key) {
        if (parent.left == null) {
            parent.left = node;
        } else {
            insertRecursive(parent.left, node);
        }
    } else {
        if (parent.right == null) {
            parent.right = node;
        } else {
            insertRecursive(parent.right, node);
        }
    }
}
```

递归删除先用递归查找得到节点，再用 getParent 得到父节点，然后按上一节的四种情况处理；两个孩子时找到后继及其父节点，复制键之后**递归删除后继**。后继最多只有一个孩子，所以删除任一节点最多调用两次删除函数。

## 自测

下面几题用到的树：

```text
树 1                 树 2                          树 3
     20                       62                       300
    /  \                    /    \                    /    \
  12    23                42      88               100      775
 /     /  \              /  \    /  \              /  \     /   \
11   21    30          34   54  80   97           25  201  750  925
                         \     / \    \          /
                         41   66  81   98        11

树 4
        50
      /    \
    25      75
   /  \    /  \
 19   47  71   82
     /           \
   30             84
```

??? question "1. 在树 1 中删除 20，新的根是谁？"

    20 有两个孩子，后继是 21（23 的左孩子）。把 21 复制到根，再删除原来的 21。新根为 21，左子树为 12（左孩子 11），右子树为 23（右孩子 30）。

??? question "2. 在树 2 中删除 54，42 的左右孩子分别是谁？"

    54 是叶子，直接删除。42 的左孩子仍是 34，右孩子变为 null。

??? question "3. 在树 3 中，中序遍历首先打印谁？调用 printInOrder(node100) 打印什么？"

    首先打印 11。printInOrder(node100) 只打印以 100 为根的子树：11 25 100 201。

??? question "4. 按 51、36、27、43、88 插入后，哪种遍历恰好按 51、36、27、43、88 的顺序访问？"

    前序遍历。

??? question "5. 一个递归函数先递归处理左子树、再递归处理右子树，最后把 node.key 加入列表。它是哪种遍历？"

    后序遍历：

    ```java
    void addKeysToList(Node node) {
        if (node != null) {
            addKeysToList(node.left);
            addKeysToList(node.right);
            keyList.add(node.key);
        }
    }
    ```

??? question "6. 在树 4 中递归查找 49，会调用几次递归查找函数？"

    4 次：50 → 25 → 47 → 47 的右孩子（null），最后一次返回 null。

[上一页：BST 查找、插入与高度](bst.md) · [树与 BST 总览](index.md) · [下一页：Trie](trie.md)
