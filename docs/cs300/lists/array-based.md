# 基于数组的列表
## 1. 容量与长度

**Array-based list**: 基于数组的列表；用数组实现 List ADT，支持追加、前插、在某处插入、删除和查找。

很多语言的数组大小固定，所以实现时先分配一个小数组（例如 1–4 个元素），再用两个量区分：

| 名称 | 含义 |
|---|---|
| allocationSize（容量） | 数组实际分配了多少个位置，即 `array.length` |
| length（长度） | 列表里真正有多少个元素 |

有效元素位于下标 `0` 到 `length - 1`。长度不一定等于容量；只有在长度等于容量时，才必须扩容才能再加元素。

## 2. 追加与扩容

**Append**: 追加；长度为 X 的列表把新元素放到下标 X，然后长度加 1。

**Resize**: 扩容；当容量等于长度时，分配一个更大的新数组（常见做法是容量翻倍），把旧元素复制过去，再用新数组替换旧数组。复制所有元素需要 O(N)。

```java
public class IntArrayList {
    private int[] array;
    private int length;

    public IntArrayList(int initialCapacity) {
        array = new int[Math.max(1, initialCapacity)];
    }

    private void resize(int newCapacity) {
        int[] bigger = new int[newCapacity];
        for (int i = 0; i < length; i++) {
            bigger[i] = array[i];
        }
        array = bigger;
    }

    public void append(int item) {
        if (length == array.length) {
            resize(array.length * 2);
        }
        array[length] = item;
        length++;
    }
}
```

追踪：容量 4 的空表依次追加 45、84、12、78，此时长度 4、容量 4，数组已满。再追加 51：先扩容到 8 并复制 4 个元素，再写入下标 4，长度变为 5。

!!! note "为什么翻倍"

    每次只加 1 个位置，每次追加都要复制全部元素，N 次追加总共 O(N²)。容量翻倍时，扩容很少发生，N 次追加的总复制量不超过 2N，平均每次追加是 O(1)（均摊）。单独看发生扩容的那一次，仍是 O(N)。

## 3. 前插与按位置插入

**Prepend**: 前插；如果已满先扩容，然后把所有元素后移一位，新元素放到下标 0。所有元素都要移动，O(N)。

**Insert-at**: 在指定下标插入；先按需扩容，再把从该下标到末尾的元素都后移一位，最后写入新元素。例如 (5, 8, 2) 执行 `insertAt(2, 7)` 得到 (5, 8, 7, 2)。插到末尾时不必移动，最好 O(1)；插到开头最坏 O(N)。

```java
public void insertAt(int index, int item) {
    if (index < 0 || index > length) {
        throw new IndexOutOfBoundsException("index " + index);
    }
    if (length == array.length) {
        resize(array.length * 2);
    }
    for (int i = length; i > index; i--) {   // 从后往前移，避免覆盖
        array[i] = array[i - 1];
    }
    array[index] = item;
    length++;
}

public void prepend(int item) {
    insertAt(0, item);
}
```

移动必须**从最后一个元素开始往前**：如果从 index 开始往后移，`array[index]` 会先覆盖 `array[index+1]`，后面的值就丢了。

!!! warning "要检查下标"

    资料中的伪代码没有检查 index。对长度为 5 的列表调用 `insertAt(10, 55)`，循环一次也不执行，直接写 `array[10]`，可能越界，也可能在中间留下空洞。这里的实现先检查 `0 ≤ index ≤ length`。

追踪：从 [45, 84, 12, 78, 51]（容量 8）开始，`prepend(91)` 得到 [91, 45, 84, 12, 78, 51]；`insertAt(3, 36)` 把下标 3 起的元素后移，得到 [91, 45, 84, 36, 12, 78, 51]。长度 7 小于容量 8，都不需要扩容。

## 4. 查找与按位置删除

**Search**: 返回第一个相等元素的下标，找不到返回 −1。

**Remove-at**: 删除下标 X 的元素，X 之后的每个元素都前移一位，长度减 1。

两者最坏都是 O(N)：查找可能扫描全部元素；删除下标 0 需要移动所有其余元素。

```java
public int search(int item) {
    for (int i = 0; i < length; i++) {
        if (array[i] == item) {
            return i;
        }
    }
    return -1;
}

public int removeAt(int index) {
    if (index < 0 || index >= length) {
        throw new IndexOutOfBoundsException("index " + index);
    }
    int removed = array[index];
    for (int i = index; i < length - 1; i++) {   // 从前往后移
        array[i] = array[i + 1];
    }
    length--;
    return removed;
}
```

删除时从前往后移；最后一个位置的旧值仍留在数组里，但它在 `length` 之外，不再属于列表。查找和删除都不会改变容量。

追踪：[91, 45, 84, 36, 12, 78, 51] 中查找 84，比较 91、45、84 后返回 2；`removeAt(1)` 后为 [91, 84, 36, 12, 78, 51]，再查找 84 返回 1。

## 5. 复杂度小结

| 操作 | 最好 | 最坏 | 说明 |
|---|---|---|---|
| 按下标读取 | O(1) | O(1) | 直接访问 `array[i]` |
| 追加 | O(1) | O(N) | 最坏发生在扩容；均摊 O(1) |
| 前插 | O(N) | O(N) | 总要移动全部元素 |
| 按位置插入 | O(1) | O(N) | 插在末尾最好 |
| 查找 | O(1) | O(N) | 第一个就匹配最好；不在表中最坏 |
| 按位置删除 | O(1) | O(N) | 删末尾最好；删下标 0 最坏 |

## 自测

??? question "1. 容量 8、长度 4 的列表追加 42，42 写在哪个下标？"

    下标 4。长度为 4，有效元素在 0–3，新元素放在下一个位置。

??? question "2. 容量 5、长度 4 的数组 [81, 23, 68, 39]，依次追加 98、42、63。哪一次触发扩容？最后长度和容量是多少？"

    追加 98 后长度 5、容量 5，已满；追加 42 时扩容到 10。最后长度 7、容量 10。

??? question "3. 容量 4 的 [22, 16]，执行 prepend(76)、insertAt(2, 38)、insertAt(4, 91)。哪一步扩容？结果是什么？"

    前两步后长度为 4，正好填满；insertAt(4, 91) 时扩容到 8。结果为 [76, 22, 38, 16, 91]。

??? question "4. [94, 82, 16, 48, 26, 45] 中，removeAt(3) 与 removeAt(5) 各要移动几个元素？"

    removeAt(3) 移动 26、45 共 2 个；removeAt(5) 删除最后一个元素，不移动任何元素。

??? question "5. 删除下标 0 是 removeAt 的最好情况吗？"

    不是，是最坏情况：其余 N−1 个元素都要前移。删除最后一个元素才是最好情况。

??? question "6. 容量 3、长度 3 的 [65, 62, 79]，依次追加 54、65、20、53、45，长度和容量如何变化？"

    追加 54 时扩容到 6，长度 4；追加 65、20 后长度 6；追加 53 时扩容到 12，长度 7；追加 45 后长度 8、容量 12。

[上一页：Java 中的 ArrayList 与 LinkedList](java-lists.md) · [列表总览](index.md) · [下一页：单向链表](singly-linked.md)
