# 队列（Queue）
## 1. Queue ADT

**Queue**: 队列；一种 ADT，元素从**队尾**插入、从**队头**删除。

**Enqueue**: 入队；把元素放到队尾。**Dequeue**: 出队；删除并返回队头元素。

依次 Enqueue 7、Enqueue 14、Enqueue 9 之后，Dequeue 返回 7，再 Dequeue 返回 14。最先放进去的最先出来，所以队列被称为 **FIFO**（first-in first-out，先进先出）ADT。它就像超市排队结账：从队尾排进来，从队头离开。英式英语日常也用 queue 表示“排队”，美式英语多说 line。队列通常用链表或数组实现。

| 操作 | 作用 | 以队列 43, 12, 77（队头 43）为起点 |
|---|---|---|
| `Enqueue(queue, x)` | x 放到队尾 | `Enqueue(queue, 56)` → 43, 12, 77, 56 |
| `Dequeue(queue)` | 删除并返回队头 | 返回 43，队列变为 12, 77 |
| `Peek(queue)` | 返回队头但不删除 | 返回 43，队列不变 |
| `IsEmpty(queue)` | 是否为空 | 返回 false |
| `GetLength(queue)` | 元素个数 | 返回 3 |

对空队列调用 Dequeue 或 Peek，结果没有定义，不应这样做；空队列的 GetLength 返回 0。

追踪：新建队列 people，依次 Enqueue Mel、Nina、Ruth，然后 Dequeue 并打印，输出 Mel，队列剩 Nina、Ruth。

## 2. 用单向链表实现

链表的头节点表示队头（front），尾节点表示队尾（end）。

- **Enqueue**：创建新节点并接到链表末尾。空队列时 front 和 end 都指向新节点；否则先让 `end.next` 指向新节点，再让 end 指向它。
- **Dequeue**：记下 front 的数据，让 front 指向下一个节点；如果队列因此变空，end 也要设为 null，最后返回记下的数据。

```java
public class LinkedQueue {
    private static class Node {
        int data;
        Node next;
        Node(int data) {
            this.data = data;
        }
    }

    private Node front;
    private Node end;
    private int length;

    public void enqueue(int item) {
        Node node = new Node(item);
        if (front == null) {
            front = node;
        } else {
            end.next = node;
        }
        end = node;
        length++;
    }

    public int dequeue() {
        if (front == null) {
            throw new java.util.NoSuchElementException("empty queue");
        }
        int item = front.data;
        front = front.next;
        if (front == null) {       // 队列变空
            end = null;
        }
        length--;
        return item;
    }

    public boolean isEmpty() {
        return front == null;
    }
}
```

两个操作都是 O(1)。追踪：enqueue 17、84、33，链表为 17 → 84 → 33；dequeue 返回 17，front 指向 84。

## 3. 用数组实现：循环数组

除了数组，还需要三个变量：

| 变量 | 含义 |
|---|---|
| allocationSize | 数组分配的大小 |
| length | 队列中元素个数 |
| frontIndex | 队头元素所在的下标 |

队列内容从 `array[frontIndex]` 开始，向后数 length 个元素；如果先走到了数组末尾，就从下标 0 接着数。这种首尾相连的用法称为**循环数组**。

例：数组 [78, 64, 16, 95]，容量 4。

| frontIndex | length | 队列内容（队头 → 队尾） |
|---|---|---|
| 0 | 4 | 78, 64, 16, 95 |
| 2 | 4 | 16, 95, 78, 64 |
| 2 | 3 | 16, 95, 78（64 不属于队列） |
| 2 | 0 | 空 |

用循环数组的原因：出队只需把 frontIndex 后移，不用像数组列表那样把所有元素前移。

### 有界队列与无界队列

**Bounded queue**: 有界队列；长度不超过给定的最大值，通常在构造时用 maxLength 指定，并且在队列存在期间不变。长度等于最大值时称为**满**。向满队列入队时，实现可以返回 false，也可以抛出异常。

**Unbounded queue**: 无界队列；长度可以无限增长。

与栈一样，用一个 maxLength 同时支持两种：负数表示无界，非负表示有界。两种实现都需要这个变量。

### 入队与出队

**Enqueue** 的步骤：

1. 比较 length 与 maxLength，相等说明已满，返回 false。
2. 比较 length 与 allocationSize，相等就先扩容。
3. 新元素的下标为 `(frontIndex + length) % allocationSize`。例如 frontIndex 2、length 3、容量 8 时，写入下标 (2 + 3) % 8 = 5。
4. length 加 1，返回 true。

**Dequeue** 的步骤：

1. 记下 `array[frontIndex]`。
2. length 减 1。
3. frontIndex 加 1；如果等于容量就回到 0，即 `(frontIndex + 1) % allocationSize`。
4. 返回第 1 步记下的元素。

### 扩容

扩容时分配更大的数组，通常把容量翻倍；如果 maxLength 非负，新容量取 maxLength 与翻倍值中较小的那个。复制时按队列顺序复制，使队头落在新数组的下标 0，然后把 frontIndex 重设为 0。

```java
public class ArrayQueue {
    private int[] array;
    private int frontIndex;
    private int length;
    private final int maxLength;   // 负数表示无界

    public ArrayQueue(int initialCapacity, int maxLength) {
        array = new int[Math.max(1, initialCapacity)];
        this.maxLength = maxLength;
    }

    public boolean enqueue(int item) {
        if (length == maxLength) {
            return false;
        }
        if (length == array.length) {
            resize();
        }
        int itemIndex = (frontIndex + length) % array.length;
        array[itemIndex] = item;
        length++;
        return true;
    }

    public int dequeue() {
        if (length == 0) {
            throw new java.util.NoSuchElementException("empty queue");
        }
        int item = array[frontIndex];
        length--;
        frontIndex = (frontIndex + 1) % array.length;
        return item;
    }

    private void resize() {
        int newSize = array.length * 2;
        if (maxLength >= 0 && newSize > maxLength) {
            newSize = maxLength;
        }
        int[] newArray = new int[newSize];
        for (int i = 0; i < length; i++) {
            newArray[i] = array[(frontIndex + i) % array.length];
        }
        array = newArray;
        frontIndex = 0;
    }
}
```

扩容例子：容量 3、数组 [97, 16, 53]、frontIndex 1、length 3，队列内容为 16, 53, 97。

- 若 maxLength 为 4：新容量为 min(6, 4) = 4，新数组为 [16, 53, 97, _]，frontIndex 变为 0。
- 若 maxLength 为 −1：无界，新容量为 6。

完整追踪：容量 1、maxLength −1 的空队列。

| 调用 | 过程 | 数组（_ 表示未使用） | frontIndex | length |
|---|---|---|---|---|
| enqueue(42) | 写入下标 0 | [42] | 0 | 1 |
| enqueue(89) | 先扩容到 2 | [42, 89] | 0 | 2 |
| enqueue(71) | 先扩容到 4 | [42, 89, 71, _] | 0 | 3 |
| enqueue(64) | 写入下标 3 | [42, 89, 71, 64] | 0 | 4 |
| dequeue() → 42 | frontIndex 后移 | 同上 | 1 | 3 |
| dequeue() → 89 | frontIndex 后移 | 同上 | 2 | 2 |
| enqueue(91) | 下标 (2 + 2) % 4 = 0 | [91, 89, 71, 64] | 2 | 3 |

最后队列内容为 71, 64, 91；下标 1 的 89 已不属于队列。

## 4. 复杂度

| 实现 | enqueue 最坏 | dequeue 最坏 |
|---|---|---|
| 链表队列 | O(1) | O(1) |
| 循环数组，会扩容 | O(N)，发生扩容时；均摊 O(1) | O(1) |
| 循环数组，有界且容量 = maxLength | O(1) | O(1) |

!!! info "另一种写法"

    也可以不存 length，而存队尾元素的下标；只要能推算出元素个数即可。资料还提到一种有界队列：直接把 maxLength 用作数组的初始容量，这样永远不需要扩容，enqueue 最坏也是 O(1)。

## 自测

??? question "1. 队列 5, 9, 1（队头 5）执行 Enqueue 4 后，内容是什么？"

    5, 9, 1, 4。

??? question "2. 队列 87, 21, 43 依次执行 Dequeue、Enqueue 6、Enqueue 50、Dequeue 后，内容是什么？"

    43, 6, 50。两次 Dequeue 分别取出 87 和 21。

??? question "3. 数组 [67, 19, 44, 38]、容量 4。frontIndex 为 3、length 为 2 时，队头和队尾分别是什么？"

    队头是下标 3 的 38；下一个元素绕回下标 0，所以队尾是 67。

??? question "4. 同一个数组，frontIndex 为 1、length 为 4 时，队列内容是什么？"

    19, 44, 38, 67。

??? question "5. 用链表实现队列时，对 98 → 76 执行 enqueue(22)，哪些指针会被修改？"

    原队尾 76 的 next 指向 22，然后 end 指向 22。front 不变。

??? question "6. 数组 [73, 91, 87, 62]、frontIndex 2、length 4、maxLength −1 的队列是否已满？扩容后容量和数组前四个元素是什么？"

    它是无界队列，不会“满”，只是数组用完了。扩容后容量为 8，前四个元素按队列顺序为 87, 62, 73, 91，frontIndex 为 0。

[上一页：栈](stack.md) · [返回 CS300 课程目录](../index.md)
