# 单向链表
## 1. 两种数据结构

实现链表通常用两个数据结构：

1. **List data structure**: 列表结构；保存表头 head 和表尾 tail，也可以保存长度等附加信息。
2. **List node data structure**: 节点结构；保存一个元素的数据，以及指向其他节点的指针。

列表结构不是必需的：最少只要一个指向头节点的变量，也能维护链表（通常还会另存一个尾指针变量）。但把 head 和 tail 放进同一个对象后，操作链表的方法只需要一个参数。无论用不用列表结构，链表的空间都是 O(N)。

## 2. 单向链表的结构

**Singly-linked list**: 单向链表；每个节点保存数据和一个指向**下一个**节点的指针 next。列表的第一个节点叫 **head**，最后一个叫 **tail**，tail 的 next 为 null。

**Positional list**: 位置型列表；元素之间靠 next 或 prev 指针串起来的列表。链表就是一种位置型列表。

```java
class Node {
    int data;
    Node next;          // 新节点的 next 默认为 null
    Node(int data) {
        this.data = data;
    }
}

public class SinglyLinkedList {
    Node head;          // 空表时 head 和 tail 都是 null
    Node tail;
}
```

创建节点的三步在各种语言中都一样：分配节点空间，给 data 赋初值，把 next 设为 null。之后再通过修改 next 把节点连起来。

单向链表是实现 List ADT 的众多数据结构之一，不是唯一的选择。实现 List ADT 时，有的方法以**元素值**为参数（如 `append(item)`、`remove(item)`），有的以**节点**为参数（如 `insertNodeAfter(node, newNode)`）；前者由 List ADT 提供，后者是链表内部的辅助操作。

## 3. 追加与前插

**Append**: 把新节点接在 tail 后面。

- 空表（head 为 null）：head 和 tail 都指向新节点。
- 非空表：先让 `tail.next` 指向新节点，再让 tail 指向新节点。

**Prepend**: 把新节点放在 head 前面。

- 空表：head 和 tail 都指向新节点。
- 非空表：先让新节点的 next 指向原来的 head，再让 head 指向新节点。

```java
public void append(int item) {
    Node node = new Node(item);
    if (head == null) {
        head = node;
        tail = node;
    } else {
        tail.next = node;
        tail = node;
    }
}

public void prepend(int item) {
    Node node = new Node(item);
    if (head == null) {
        head = node;
        tail = node;
    } else {
        node.next = head;
        head = node;
    }
}
```

两个操作都是 O(1)。顺序很重要：前插时如果先执行 `head = node`，就再也找不到原来的头节点了。

追踪：空表 `append(99)`、`append(44)`、`prepend(66)`，结果为 66 → 99 → 44，head 指向 66，tail 指向 44。

## 4. 查找

**Search**: 返回第一个 data 等于给定值的节点；找不到返回 null。从 head 开始，不匹配就移到 next，直到 cur 为 null。

```java
public Node search(int key) {
    Node cur = head;
    while (cur != null) {
        if (cur.data == key) {
            return cur;
        }
        cur = cur.next;
    }
    return null;
}
```

在 8 → 61 → 54 → 12 → 90 → 7 中查找 54 访问 3 个节点；查找 48 访问全部 6 个节点后返回 null。最坏 O(N)。

## 5. 在某节点后插入

**Insert-node-after**: 把新节点插到已有节点 current 之后。有三种情况：

| 情况 | 条件 | 操作 |
|---|---|---|
| 插入空表 | head 为 null（此时 current 为 null） | head 和 tail 都指向新节点 |
| 插在表尾之后 | current == tail | `tail.next = node`，`tail = node` |
| 插在中间 | 其他 | `node.next = current.next`，`current.next = node` |

```java
public void insertNodeAfter(Node current, Node node) {
    if (head == null) {
        head = node;
        tail = node;
    } else if (current == tail) {
        tail.next = node;
        tail = node;
    } else {
        node.next = current.next;
        current.next = node;
    }
}
```

中间插入时，两行的顺序也不能颠倒：必须先让新节点接上 current 原来的后继，再让 current 指向新节点。

追踪：空表插入 9，再在 9 之后插入 15（9 是表尾），再在 9 之后插入 4，结果为 9 → 4 → 15。

**Insert-after（按元素）**: List ADT 的 `insertAfter(currentItem, newItem)` 以元素值为参数。它先用 search 找到 currentItem 所在的节点；找到才创建新节点并调用 insertNodeAfter，找不到就返回 false，列表不变。

```java
public boolean insertAfter(int currentItem, int newItem) {
    Node cur = search(currentItem);
    if (cur == null) {
        return false;
    }
    insertNodeAfter(cur, new Node(newItem));
    return true;
}
```

它**总会**调用 search，**有时**才调用 insertNodeAfter；查找决定了最坏 O(N)。

## 6. 删除某节点之后的节点

单向链表的节点只有 next 指针，没法从一个节点回到它的前驱，所以删除操作的参数是**要删节点的前一个节点**。

**Remove-node-after**: 删除 current 之后的节点；current 为 null 时删除头节点。

```java
public void removeNodeAfter(Node current) {
    if (current == null) {            // 删除头节点
        if (head == null) {
            return;                   // 空表：没有可删的
        }
        head = head.next;
        if (head == null) {           // 删掉的是唯一的节点
            tail = null;
        }
    } else if (current.next != null) {
        Node successor = current.next.next;
        current.next = successor;
        if (successor == null) {      // 删掉的是表尾
            tail = current;
        }
    }
}
```

!!! warning "空表"

    资料中的伪代码删除头节点时直接读取 `head.next`，在空表上调用会出错，因此不应对空表调用。这里的实现先检查 head 是否为 null。

追踪：9 → 7 → 4 → 5 → 2，依次 `removeNodeAfter(null)` 删除 9，`removeNodeAfter(node4)` 删除 5，再 `removeNodeAfter(node4)` 删除表尾 2，tail 改为指向 4。结果为 7 → 4。

**Remove（按元素）**: List ADT 的 `remove(item)` 以元素值为参数。它边遍历边记住前一个节点 previous；找到目标后调用 `removeNodeAfter(previous)`。目标是头节点时 previous 正好是 null，自然走“删除头节点”的分支。

```java
public boolean remove(int item) {
    Node previous = null;
    Node cur = head;
    while (cur != null) {
        if (cur.data == item) {
            removeNodeAfter(previous);
            return true;
        }
        previous = cur;
        cur = cur.next;
    }
    return false;
}
```

## 7. 遍历

**List traversal**: 链表遍历；访问每个节点一次，并对它执行某个操作（例如打印）。从 head 开始，处理当前节点后移到 next；处理完 tail 后 cur 变成 null，遍历结束。同样的写法也适用于双向链表。

```java
public void printAll() {
    Node cur = head;
    while (cur != null) {
        System.out.print(cur.data + " ");
        cur = cur.next;
    }
}
```

## 8. 复杂度

| 操作 | 时间 | 说明 |
|---|---|---|
| append、prepend | O(1) | 有 tail 指针，追加不必遍历 |
| insertNodeAfter、removeNodeAfter | O(1) | 已知前一个节点 |
| search、insertAfter(item)、remove(item) | O(N) | 需要先找到节点 |
| 遍历 | O(N) | 每个节点访问一次 |

## 自测

??? question "1. 向 M → T → E 追加节点 D，哪个节点的 next 会被修改？"

    E。E 是表尾，追加时修改 tail.next，再让 tail 指向 D。

??? question "2. 向 24 → 96 追加 70 时，哪条语句不会执行：head = node、tail.next = node、tail = node？"

    head = node。只有向空表追加时才修改 head。

??? question "3. 向 A → B → D 前插 C，哪个指针会改变？向空表前插时，tail 会改变吗？"

    前插 C 时，C 的 next 指向 A，然后修改 head。向空表前插时，head 和 tail 都指向新节点，所以 tail 也会改变。

??? question "4. 列表 (77)，依次在 77 后插入 32，在 32 后插入 50，在 32 后插入 46，结果是什么？"

    77 → 32 → 46 → 50。46 插在 32 和 50 之间。

??? question "5. (91, 80, 77, 60, 75) 依次执行 removeNodeAfter(node60)、removeNodeAfter(node77)、removeNodeAfter(null)，结果是什么？"

    第一步删除 75，第二步删除 60，第三步删除头节点 91，结果为 80 → 77。

??? question "6. (11, 33, 55) 调用 insertAfter(22, 44) 会怎样？"

    search(22) 返回 null，方法返回 false，列表不变。

[上一页：基于数组的列表](array-based.md) · [列表总览](index.md) · [下一页：双向链表](doubly-linked.md)
