# 哑节点、递归与循环链表
## 1. 哑节点

**Dummy node**: 哑节点，也叫 header node；一个 data 不使用、永远位于表头、不能被删除的节点。

有了哑节点，head 和 tail 就**永远不为 null**，很多“空表要特殊处理”的分支可以删掉：

| 状态 | 没有哑节点 | 有哑节点 |
|---|---|---|
| 空表 | head 和 tail 都是 null | head 和 tail 都指向哑节点，哑节点的 next 为 null |
| 非空表 | head 指向第一个元素 | head 仍指向哑节点，哑节点的 next 指向第一个元素 |

判断空表的条件变成 `head == tail`（而不是 `head == null`）。注意：tail 并不总是指向哑节点，追加元素后 tail 会移到最后一个元素。

### 单向链表

```java
public class DummyList {
    private final Node head = new Node(0);   // 哑节点，data 不使用
    private Node tail = head;

    public boolean isEmpty() {
        return head == tail;
    }

    public void append(int item) {           // 不必判断空表
        Node node = new Node(item);
        tail.next = node;
        tail = node;
    }

    public void prepend(int item) {
        Node node = new Node(item);
        node.next = head.next;
        head.next = node;
        if (head == tail) {                  // 原来是空表
            tail = node;
        }
    }

    public void removeNodeAfter(Node current) {
        if (current != null && current.next != null) {
            Node successor = current.next.next;
            current.next = successor;
            if (successor == null) {         // 删掉的是表尾
                tail = current;
            }
        }
    }
}
```

`removeNodeAfter` 不再需要“删除头节点”的特殊分支：第一个元素就在哑节点之后，删除它写成 `removeNodeAfter(head)`。

### 双向链表

双向链表也可以使用哑节点，哑节点的 prev 永远是 null，删除操作必须拒绝删除哑节点。

更进一步，可以用**两个**哑节点：一个在表头，一个在表尾。这样任何真实元素都有前驱和后继，插入与删除几乎不需要条件判断：

```java
public class TwoDummyList {
    private final DNode head = new DNode(0);
    private final DNode tail = new DNode(0);

    public TwoDummyList() {
        head.next = tail;
        tail.prev = head;
    }

    public void append(int item) {           // 插在表尾哑节点之前
        DNode node = new DNode(item);
        node.prev = tail.prev;
        node.next = tail;
        tail.prev.next = node;
        tail.prev = node;
    }

    public void prepend(int item) {          // 插在表头哑节点之后
        DNode node = new DNode(item);
        DNode first = head.next;             // 空表时 first 就是 tail
        node.next = first;
        node.prev = head;
        head.next = node;
        first.prev = node;
    }

    public void removeNode(DNode current) {
        if (current == head || current == tail) {
            return;                          // 哑节点不能删除
        }
        DNode successor = current.next;      // 一定不为 null
        DNode predecessor = current.prev;    // 一定不为 null
        successor.prev = predecessor;
        predecessor.next = successor;
    }
}
```

| 比较 | 一个哑节点（表头） | 两个哑节点（头尾各一） |
|---|---|---|
| 空表时 `head == tail` | 成立 | 不成立（是两个不同的节点） |
| tail 可能为 null 吗 | 不会 | 不会 |
| `head.next` 一定不为 null 吗 | 不一定，空表时为 null | 一定，至少指向表尾哑节点 |

!!! note "去掉剩下的 if"

    如果约定 `insertNodeAfter` 的 current 不能是表尾哑节点，`removeNode` 的 current 不能是任何哑节点，那么这两个方法中的 if 也可以去掉。

## 2. 用递归处理链表

链表天然适合递归：一个节点，加上“从它的 next 开始的剩余链表”。

**正向遍历**：先访问当前节点，再递归处理 next。

```java
public void traverse() {
    traverseRecursive(head);
}

private void traverseRecursive(Node node) {
    if (node != null) {
        System.out.print(node.data + " ");    // 先访问
        traverseRecursive(node.next);         // 再处理剩余部分
    }
}
```

对 10 个节点的链表，递归方法会被调用 11 次：10 次对应各节点，最后一次参数为 null，直接返回。空表时只调用一次。单向、双向链表都适用。

**查找**：两个基本情况，节点为 null 返回 null；节点匹配返回该节点。否则在剩余链表中查找。

```java
private Node searchRecursive(int key, Node node) {
    if (node == null) {
        return null;
    }
    if (node.data == key) {
        return node;
    }
    return searchRecursive(key, node.next);
}
```

它返回**第一个**匹配的节点；最少调用 1 次（头节点就匹配）。

**反向遍历**：把“访问”和“递归调用”的顺序对调，递归调用先展开到表尾，返回时再逐个访问，得到倒序。单向链表也能这样倒序输出。

```java
private void traverseReverseRecursive(Node node) {
    if (node != null) {
        traverseReverseRecursive(node.next);  // 先处理剩余部分
        System.out.print(node.data + " ");    // 返回时再访问
    }
}
```

对 23 → 19 → 41 依次输出 41 19 23。第一个被访问的是 41，此时已经为每个节点都调用过一次递归方法。

!!! warning "递归需要调用栈空间"

    递归遍历 N 个节点会同时有约 N 层调用在栈上，额外空间 O(N)；很长的链表可能导致 StackOverflowError。循环版本只需 O(1) 额外空间。

## 3. 循环链表

**Circular linked list**: 循环链表；尾节点的 next 指向头节点，而不是 null。头节点常被称为起点（start）。

循环链表适合表示周而复始的过程。资料中的例子是水循环：海洋蒸发形成云，云降雨到陆地，汇入河流，再流回海洋。

在**循环双向链表**中，头节点的 prev 还指向尾节点。单向链表和双向链表都可以是循环的。

遍历时不能等到 null 才停，而要在**第二次回到头节点**时停下，所以用 do-while：

```java
public static void traverseCircular(Node head) {
    if (head != null) {
        Node current = head;
        do {
            System.out.print(current.data + " ");
            current = current.next;
        } while (current != head);
    }
}
```

对 ocean → cloud → river →（回到 ocean）依次输出 ocean cloud river。

只有一个节点时，它的 next 指向自己，do-while 仍会访问它一次。倒序遍历循环双向链表时，从 tail 开始沿 prev 走，条件改为 `current != tail` 即可。

## 自测

??? question "1. 带哑节点的单向链表中，怎样删除第一个元素？"

    调用 removeNodeAfter(head)。第一个元素位于哑节点之后。

??? question "2. 带哑节点的单向链表 (73, 19, 86)，先 lastItem = tail，再 append(25)，再在 lastItem 之后插入 49，结果是什么？"

    73 → 19 → 86 → 49 → 25。lastItem 仍指向 86，49 插在 86 与 25 之间。

??? question "3. 对 10 个节点的链表做递归正向遍历，递归方法共被调用几次？"

    11 次，最后一次参数为 null。

??? question "4. 对 67 → 91 → 46 → 18 直接从节点 91 开始调用反向遍历，会访问哪些节点、顺序如何？"

    18、46、91。从 91 开始的剩余链表被倒序访问，67 不在其中。

??? question "5. 节点数至少为 2 的循环链表中，尾节点的 next 指向谁？只有一个节点时呢？"

    指向头节点。只有一个节点时，它既是头也是尾，next 指向自己。

[上一页：双向链表](doubly-linked.md) · [列表总览](index.md) · [返回 CS300 课程目录](../index.md)
