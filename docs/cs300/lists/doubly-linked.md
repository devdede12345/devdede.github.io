# 双向链表
## 1. 结构

**Doubly-linked list**: 双向链表；每个节点保存数据、指向下一个节点的 next，以及指向**上一个**节点的 prev。列表同样保存 head 和 tail。head 的 prev 和 tail 的 next 都是 null。双向链表也是一种位置型列表。

```java
class DNode {
    int data;
    DNode next;
    DNode prev;
    DNode(int data) {
        this.data = data;
    }
}

public class DoublyLinkedList {
    DNode head;
    DNode tail;
}
```

与单向链表相比，多出的 prev 让我们能从任一节点直接找到它的前驱，因此能 O(1) 删除**已知的节点本身**，也能从 tail 开始倒序遍历。代价是每个节点多一个指针，每次修改要多维护一组链接。

## 2. 追加与前插

**Append**: 空表时 head、tail 都指向新节点；否则 `tail.next = node`，`node.prev = tail`，`tail = node`。

**Prepend**: 空表时同上；否则 `node.next = head`，`head.prev = node`，`head = node`。

```java
public void append(int item) {
    DNode node = new DNode(item);
    if (head == null) {
        head = node;
        tail = node;
    } else {
        tail.next = node;
        node.prev = tail;
        tail = node;
    }
}

public void prepend(int item) {
    DNode node = new DNode(item);
    if (head == null) {
        head = node;
        tail = node;
    } else {
        node.next = head;
        head.prev = node;
        head = node;
    }
}
```

## 3. 查找

查找与单向链表完全相同：从 head 开始沿 next 走，返回第一个匹配的节点，找不到返回 null。在 71 ↔ 26 ↔ 68 中查找 68，依次比较 71、26、68 后返回节点 68；查找 54 比较 3 次后返回 null。

## 4. 在某节点后插入

| 情况 | 条件 | 操作 |
|---|---|---|
| 插入空表 | head 为 null | head 和 tail 都指向新节点 |
| 插在表尾之后 | current == tail | `tail.next = node`，`node.prev = tail`，`tail = node` |
| 插在中间 | 其他 | 设 successor = current.next，然后连好四个指针 |

```java
public void insertNodeAfter(DNode current, DNode node) {
    if (head == null) {
        head = node;
        tail = node;
    } else if (current == tail) {
        tail.next = node;
        node.prev = tail;
        tail = node;
    } else {
        DNode successor = current.next;
        node.next = successor;
        node.prev = current;
        current.next = node;
        successor.prev = node;
    }
}
```

中间插入要改四个指针：新节点的 next 和 prev，以及 current 的 next、successor 的 prev。先用局部变量记下 successor，就不必担心修改 `current.next` 后找不到它。

追踪：空表插入 9；在 9 之后插入 15（9 是表尾）；在 9 之后插入 4。正向为 9 ↔ 4 ↔ 15，反向为 15 ↔ 4 ↔ 9。

**Insert-after（按元素）**: 与单向链表一样，先 search 找到 currentItem，找到才创建新节点并插入，否则返回 false。最好情况是第一个节点就匹配，O(1)；最坏 O(N)。

## 5. 删除节点

**Remove-node**: 删除给定的节点 current。先记下它的后继 successor（current.next）和前驱 predecessor（current.prev），然后做四个**互相独立**的检查：

| 检查 | 成立时 |
|---|---|
| 后继存在（successor 不为 null） | `successor.prev = predecessor` |
| 前驱存在（predecessor 不为 null） | `predecessor.next = successor` |
| 删除的是头节点（current == head） | `head = successor` |
| 删除的是尾节点（current == tail） | `tail = predecessor` |

```java
public void removeNode(DNode current) {
    DNode successor = current.next;
    DNode predecessor = current.prev;

    if (successor != null) {
        successor.prev = predecessor;
    }
    if (predecessor != null) {
        predecessor.next = successor;
    }
    if (current == head) {
        head = successor;
    }
    if (current == tail) {
        tail = predecessor;
    }
}
```

这四个 if 不能写成 else if：删除唯一的节点时，后两个条件同时成立；删除中间节点时，前两个条件同时成立。

追踪：99 ↔ 71 ↔ 48。

1. 删除 71：后继 48 的 prev 改为 99，前驱 99 的 next 改为 48。它既不是头也不是尾。剩下 99 ↔ 48。
2. 删除 48：没有后继；前驱 99 的 next 改为 null；48 是尾，tail 改为 99。
3. 删除 99：没有后继和前驱；它既是头也是尾，head 和 tail 都变成 null，列表为空。

**Remove（按元素）**: 先 search 找到节点，不为 null 才调用 removeNode 并返回 true。最坏 O(N)，耗时都花在查找上。

```java
public boolean remove(int item) {
    DNode node = search(item);
    if (node == null) {
        return false;
    }
    removeNode(node);
    return true;
}
```

## 6. 倒序遍历

**Reverse traversal**: 从 tail 开始，沿 prev 走，到访问完 head 为止。单向链表没有 prev 指针，不能这样倒序遍历。

```java
public void printReverse() {
    DNode cur = tail;
    while (cur != null) {
        System.out.print(cur.data + " ");
        cur = cur.prev;
    }
}
```

## 自测

??? question "1. 双向链表 4 ↔ 7 ↔ 5 ↔ 1 中，节点 7 的 prev 指向谁？"

    节点 4。

??? question "2. 向 55 ↔ 12 ↔ 74 调用 append(5)，会执行 head = node、tail.next = node、node.next = tail 中的哪一条？"

    tail.next = node（还有 node.prev = tail 和 tail = node）。列表非空，不修改 head。

??? question "3. 列表 12 ↔ 30，依次在 30 后插入 8、在 12 后插入 45、在 45 后插入 76，结果是什么？"

    12 ↔ 45 ↔ 76 ↔ 30 ↔ 8。

??? question "4. 在 55 ↔ 12 ↔ 74 中删除节点 12，四个检查中哪些成立？"

    前两个成立：后继 74 的 prev 改为 55，前驱 55 的 next 改为 74。12 既不是头也不是尾。

??? question "5. 在 1999 ↔ 2022 ↔ 1960 ↔ 1991 中删除头节点 1999，哪些语句会执行？"

    successor.prev = predecessor（把 2022 的 prev 设为 null）和 head = successor。没有前驱，也不是尾节点。

??? question "6. (70, 82, 41, 120, 357, 66) 依次删除 82、357、66 后，结果是什么？"

    70 ↔ 41 ↔ 120。

[上一页：单向链表](singly-linked.md) · [列表总览](index.md) · [下一页：哑节点、递归与循环链表](more-linked.md)
