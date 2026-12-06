# 栈（Stack）
## 1. Stack ADT

**Stack**: 栈；一种 ADT，元素只能在**栈顶**插入和删除。

**Push**: 入栈；把元素放到栈顶。**Pop**: 出栈；删除并返回栈顶元素。

依次 Push 7、Push 14、Push 9、Push 5 之后，Pop 返回 5，再 Pop 返回 9。最后放进去的最先出来，所以栈被称为 **LIFO**（last-in first-out，后进先出）ADT。栈通常用链表或数组实现。

| 操作 | 作用 | 以栈 99, 77（栈顶 99）为起点 |
|---|---|---|
| `Push(stack, x)` | x 放到栈顶 | `Push(stack, 44)` → 44, 99, 77 |
| `Pop(stack)` | 删除并返回栈顶 | 返回 99，栈变为 77 |
| `Peek(stack)` | 返回栈顶但不删除 | 返回 99，栈不变 |
| `IsEmpty(stack)` | 是否为空 | 返回 false |
| `GetLength(stack)` | 元素个数 | 返回 2 |

对空栈 Pop 或 Peek 没有意义，所以 Pop 前通常先检查栈是否为空。

追踪：新建栈 route，Push 87、Push 63、Push 94，然后连续两次 Pop 并打印，输出 `94 63`，栈里只剩 87。

## 2. 用单向链表实现

栈对象保存一个指向**栈顶节点**的指针，每个节点指向它**下面**的节点。

- **Push**：创建新节点，让它的 next 指向当前栈顶，再让 top 指向新节点。也就是在链表头部前插。
- **Pop**：记下栈顶节点的数据，让 top 指向下一个节点，返回刚才记下的数据（返回的是数据，不是节点）。

```java
public class LinkedStack {
    private static class Node {
        int data;
        Node next;
        Node(int data, Node next) {
            this.data = data;
            this.next = next;
        }
    }

    private Node top;
    private int length;

    public void push(int item) {
        top = new Node(item, top);
        length++;
    }

    public int pop() {
        if (top == null) {
            throw new java.util.NoSuchElementException("empty stack");
        }
        int popped = top.data;
        top = top.next;
        length--;
        return popped;
    }

    public int peek() {
        if (top == null) {
            throw new java.util.NoSuchElementException("empty stack");
        }
        return top.data;
    }

    public boolean isEmpty() {
        return top == null;
    }
}
```

push 和 pop 都只改 top 指针，O(1)。追踪：push 45、56、11 后，链表为 11 → 56 → 45；pop 返回 11，top 指向 56。

为什么不用指向最底下节点的 bottom 指针？因为单向链表只能沿 next 往下走，从底部无法找到栈顶。

## 3. 用数组实现

除了数组本身，还需要两个变量：

| 变量 | 含义 |
|---|---|
| allocationSize | 数组分配的大小 |
| length | 栈中元素个数 |

栈底在 `array[0]`，栈顶在 `array[length - 1]`；length 为 0 时栈为空，此时数组里残留什么值都无所谓。

例：容量 4、数组 [81, 74, 97, 92]。length 为 4 时栈顶是 92；length 为 2 时栈中只有 81、74，栈顶 74；length 为 0 时栈为空。

### 无界栈与有界栈

**Unbounded stack**: 无界栈；长度没有上限，数组容量也要能不断增大。理论上可以无限增长，实际上会受限于内存，直到扩容分配失败。

追踪：容量 1 的空栈 push 37 写入下标 0；push 88 时长度等于容量，扩容到 2；push 71 时再扩容到 4。扩容发生在 `length == allocationSize` 时，每次容量翻倍。

**Bounded stack**: 有界栈；长度不能超过某个最大值，常见做法是最大长度等于数组的初始容量，例如容量 100 的有界栈最多 100 个元素。长度达到最大值的有界栈称为**满**（full）。向满栈 push 时，实现可以返回 false，也可以抛出异常。

有界栈的两种实现：

| 实现 | 设定 | 是否扩容 |
|---|---|---|
| A | 最大长度 = 初始容量 | 从不扩容，push 与 pop 最坏都是 O(1) |
| B | 给定最大长度，初始容量较小（如 1） | 按需扩容，新容量 = min(容量 × 2, 最大长度) |

以最大长度 3 为例，两种实现 push 53、91、16 都成功，push 68 都失败；实现 B 在 push 91 时扩容到 2，在 push 16 时扩容到 min(4, 3) = 3。

### 同时支持两种栈

用 maxLength 一个变量区分：**maxLength 为负数表示无界，非负表示有界**。push 规定 `length == maxLength` 时不能入栈。由于 length 不会是负数，maxLength 为负时这个条件永远不成立，所有 push 都允许；maxLength 非负时，条件恰好在栈满时成立。

```java
public class ArrayStack {
    private int[] array;
    private int length;
    private final int maxLength;   // 负数表示无界

    public ArrayStack(int initialCapacity, int maxLength) {
        array = new int[Math.max(1, initialCapacity)];
        this.maxLength = maxLength;
    }

    public boolean push(int item) {
        if (length == maxLength) {
            return false;          // 有界栈已满
        }
        if (length == array.length) {
            resize();
        }
        array[length] = item;
        length++;
        return true;
    }

    public int pop() {
        if (length == 0) {
            throw new java.util.NoSuchElementException("empty stack");
        }
        length--;
        return array[length];
    }

    private void resize() {
        int newSize = array.length * 2;
        if (maxLength > 0) {
            newSize = Math.min(newSize, maxLength);
        }
        array = java.util.Arrays.copyOf(array, newSize);
    }
}
```

追踪：容量 1、maxLength 3。

| 调用 | 过程 | 返回 | 容量 | 内容 |
|---|---|---|---|---|
| push(79) | 不满，不扩容 | true | 1 | [79] |
| push(16) | 长度 1 等于容量 1，扩容到 2 | true | 2 | [79, 16] |
| push(54) | 扩容到 min(4, 3) = 3 | true | 3 | [79, 16, 54] |
| push(90) | 长度等于 maxLength | false | 3 | 不变 |
| pop() | 长度减 1 | 54 | 3 | [79, 16] |

pop 只减少长度，不缩小数组；数组实现的栈一般也不在 pop 时重新分配。

!!! note "初始容量"

    扩容靠“容量翻倍”，所以初始容量不能是 0，否则 0 × 2 仍是 0。这里构造器保证容量至少为 1。

## 4. 复杂度

| 实现 | push 最坏 | pop 最坏 |
|---|---|---|
| 链表栈 | O(1) | O(1) |
| 数组栈，无界 | O(N)，发生扩容时；均摊 O(1) | O(1) |
| 数组栈，有界且从不扩容 | O(1) | O(1) |

## 自测

??? question "1. 栈 numStack 从栈顶到栈底为 41、39、88、56。它是由什么操作顺序得到的？"

    Push 56、Push 88、Push 39、Push 41。最后入栈的在栈顶。

??? question "2. 接上题，连续四次 Pop 并打印，输出是什么？"

    41 39 88 56。

??? question "3. 栈 callStack 为 2、9、4（栈顶 2），Peek 之后栈的内容是什么？Pop 之后呢？"

    Peek 后仍为 2、9、4；Pop 后为 9、4。

??? question "4. numStack 为 96、51、89（栈顶 96），执行 Pop、Push 56、Push 21 后，栈的内容和长度是什么？"

    21、56、51、89，长度 4。

??? question "5. 无界数组栈在什么时候扩容？每次容量怎样变化？"

    当 length == allocationSize 时扩容，资料中的例子每次把容量翻倍。

??? question "6. 有界栈的实现 A（容量 = 最大长度）与实现 B（小容量 + 扩容），哪一个能保证 push 和 pop 最坏都是 O(1)？"

    只有实现 A。实现 B 在 push 时可能扩容，需要复制元素。

[返回 CS300 课程目录](../index.md) · [下一页：队列](queue.md)
