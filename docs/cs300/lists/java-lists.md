# Java 中的 ArrayList 与 LinkedList
## 1. Java Collection Framework 与 List 接口

**Java Collection Framework（JCF）**: Java 集合框架；为常见 ADT 提供接口和类，这些 ADT 统称为 collection。

**Collection**: 一组泛型对象，其中的对象称为元素（element）。JCF 提供 List、Queue、Map 等多种 collection，每种都由一个声明方法的接口描述。

**List 接口**: 表示有序的一组元素，也就是序列（sequence）。`ArrayList` 和 `LinkedList` 都实现了 List 接口：

| 实现 | 擅长 | 原因 |
|---|---|---|
| `ArrayList` | 按位置访问，如 `list.get(2)` | 底层是数组，可直接定位下标 |
| `LinkedList` | 在两端插入和删除；配合 `ListIterator` 在中间插入和删除 | 底层是双向链表，只需修改指针 |

两者都是泛型类，例如 `ArrayList<Integer>`、`ArrayList<String>`。元素必须是对象类型，所以用 `Integer` 而不是 `int`。

```java
ArrayList<Integer> teamNums = new ArrayList<Integer>();
LinkedList<String> authors = new LinkedList<String>();
```

使用前分别需要 `import java.util.ArrayList;` 和 `import java.util.LinkedList;`。

## 2. 常用方法

下面的方法 `ArrayList` 与 `LinkedList` 都有。示例以 `teamNums` 为 (5, 9, 23, 11, 14) 开始，每行独立。

| 方法 | 作用 | 例子 |
|---|---|---|
| `get(int index)` | 返回指定下标的元素 | `get(3)` 返回 11 |
| `set(int index, T newElement)` | 替换指定下标的元素，**返回原来的元素** | `x = set(3, 88)` 后，x 为 11 |
| `size()` | 元素个数 | 返回 5 |
| `isEmpty()` | 是否不含任何元素 | 返回 false |
| `clear()` | 删除所有元素 | 之后 `size()` 为 0 |
| `add(T newElement)` | 加到末尾，size 加 1 | 返回 true |
| `add(int index, T newElement)` | 插到指定下标，该位置及之后的元素后移 | — |
| `remove(int index)` | 删除指定下标的元素，后面的元素前移，**返回被删除的元素** | — |
| `remove(T existingElement)` | 删除第一个与之相等的元素，找到并删除时返回 true | — |

以空表为例追踪 `add`：

```java
ArrayList<Integer> nums = new ArrayList<>();
nums.add(77);      // [77]
nums.add(88);      // [77, 88]，size() 为 2
nums.add(0, 23);   // [23, 77, 88]
nums.add(2, 34);   // [23, 77, 34, 88]，size() 为 4
nums.remove(1);    // [23, 34, 88]，返回 77
```

Java 会把整数字面值自动装箱为 `Integer` 对象。

!!! warning "remove(55) 删的是下标 55"

    对 `ArrayList<Integer>` 或 `LinkedList<Integer>` 调用 `remove(55)` 时，Java 优先匹配 `remove(int index)`，把 55 当成**下标**；若列表没有这么多元素，会抛出 `IndexOutOfBoundsException`。要按值删除，写 `remove(Integer.valueOf(55))`。

!!! warning "下标必须在范围内"

    `get(size())`、空表上的 `set(0, 99)`、`clear()` 之后的 `get(0)` 都会越界。合法下标是 `0` 到 `size() - 1`；`add(index, e)` 额外允许 `index == size()`，表示加到末尾。

## 3. 例子：球员号码管理

教练输入命令：`a` 添加号码、`d` 删除号码、`p` 打印、`q` 退出。

```java
import java.util.ArrayList;
import java.util.Scanner;

public class PlayerManager {
    public static void addPlayer(ArrayList<Integer> players, int playerNum) {
        players.add(playerNum);
    }

    public static void deletePlayer(ArrayList<Integer> players, int playerNum) {
        int i = 0;
        boolean found = false;
        while (!found && i < players.size()) {
            if (players.get(i).equals(playerNum)) {
                players.remove(i);
                found = true;
            }
            i++;
        }
    }

    public static void printPlayers(ArrayList<Integer> players) {
        for (int i = 0; i < players.size(); i++) {
            System.out.println(" " + players.get(i));
        }
    }

    public static void main(String[] args) {
        Scanner scnr = new Scanner(System.in);
        ArrayList<Integer> players = new ArrayList<>();
        String command = "";
        while (!command.equals("q")) {
            System.out.print("Command: ");
            command = scnr.next();
            if (command.equals("a")) {
                System.out.print(" Player number: ");
                addPlayer(players, scnr.nextInt());
            } else if (command.equals("d")) {
                System.out.print(" Player number: ");
                deletePlayer(players, scnr.nextInt());
            } else if (command.equals("p")) {
                printPlayers(players);
            }
        }
    }
}
```

- 号码按添加的先后顺序保存。
- 删除时事先不知道要找几次，所以用 while 循环；找到后把 `found` 设为 true，循环随即结束。
- 比较 `Integer` 对象用 `equals`，不要用 `==`。
- 创建 `ArrayList` 时没有指定初始大小，它的 `size()` 从 0 开始。

## 4. 保持有序地插入

`add(index, e)` 很适合维护一个有序列表：要保持**升序**，就把新元素插到**第一个比它大的元素**的位置；如果没有更大的元素，就加到末尾。保持降序时则插到第一个比它小的元素的位置。

```java
static void addSorted(ArrayList<Integer> list, int item) {
    int i = 0;
    while (i < list.size() && list.get(i) <= item) {
        i++;
    }
    list.add(i, item);
}
```

依次插入 27、44、9、17、55，列表变化为：[27] → [27, 44] → [9, 27, 44] → [9, 17, 27, 44] → [9, 17, 27, 44, 55]。

## 5. LinkedList 与 ListIterator

`LinkedList` 的 `get(index)` 每次都要从第一个元素开始往后数，所以下面的循环每次迭代都重新遍历，**效率低**：

```java
for (int i = 0; i < authors.size(); i++) {
    System.out.println(authors.get(i));   // 每次都从头走到第 i 个
}
```

**ListIterator**: 列表迭代器；指向列表中的一个位置，提供访问元素和前进的方法。用 `authors.listIterator()` 获得，需要 `import java.util.ListIterator;`。

迭代器位于**两个元素之间**。开始时位于第一个元素之前。

| 方法 | 作用 |
|---|---|
| `hasNext()` | 后面还有元素时返回 true |
| `next()` | 返回下一个元素，并把迭代器移到它之后 |
| `hasPrevious()` / `previous()` | 向前方向的对应操作 |
| `nextIndex()` / `previousIndex()` | 下一个或上一个元素的下标 |
| `add(e)` | 在迭代器当前位置插入 e，迭代器移到 e 之后 |
| `remove()` | 删除上一次 `next()` 或 `previous()` 返回的元素 |
| `set(e)` | 把上一次 `next()` 或 `previous()` 返回的元素替换为 e |

好习惯：调用 `next()` 前先用 `hasNext()` 确认还有元素。`remove()` 在一次 `next()`/`previous()` 之后只能调用一次；如果之后调用过 `add()`，也不能再调用 `remove()`。

把所有名字改成大写：

```java
LinkedList<String> authors = new LinkedList<>();
authors.add("Gamow");
authors.add("Greene");
authors.add("Penrose");

ListIterator<String> it = authors.listIterator();
while (it.hasNext()) {
    String name = it.next();
    it.set(name.toUpperCase());   // 替换刚刚 next() 返回的元素
}
// authors: [GAMOW, GREENE, PENROSE]
```

!!! info "ArrayList 还是 LinkedList"

    两者都实现 List 接口。LinkedList 在两端（以及借助 ListIterator 在中间）插入、删除更快；ArrayList 按下标访问更快。只要代码面向 List 接口编写，换一种实现通常只需改创建对象的那一行。

## 6. 增强 for 循环

**Enhanced for loop**: 增强 for 循环，也叫 for each 循环；依次把数组或 Collection 的每个元素赋给一个新声明的变量，只能从第一个元素向后访问到最后一个。

```java
ArrayList<String> teamRoster = new ArrayList<>();
teamRoster.add("Mike");
teamRoster.add("Scottie");
teamRoster.add("Toni");

for (String playerName : teamRoster) {
    System.out.println(playerName);
}
```

循环执行 3 次，第二次时 `playerName` 是 `"Scottie"`。与 `for (int i = 0; i < teamRoster.size(); i++)` 相比，增强 for 代码更短、意图更清楚，也不会写出越界的下标。

它的局限：拿不到下标，不能在循环中按下标替换元素，也不能倒序遍历。

几种写法：

```java
double sum = 0.0;
for (Double reading : sensorReadings) {   // ArrayList<Double>
    sum = sum + reading;
}

int totalSales = 0;
for (int numSold : dailySales) {          // int[] 数组
    totalSales = totalSales + numSold;
}
```

### 局部变量类型推断 var

`var` 让编译器根据右侧推断变量类型，也可用于两种 for 循环。好习惯是在第一次使用的地方再声明，而不是集中在方法开头。

```java
var examGrades = new ArrayList<Double>();   // ArrayList<Double>
examGrades.add(45.7);
examGrades.add(72.5);
examGrades.add(53.2);

var sum = 0.0;                              // double
for (var grade : examGrades) {              // Double
    sum += grade;
}
var average = sum / examGrades.size();      // double

for (var i = 0; i < examGrades.size(); i++) {
    examGrades.set(i, examGrades.get(i) + 0.5);   // 每人加 0.5 分
}
```

## 自测

??? question "1. itemList 为 [33, 77, 44]，执行 add(1, 55)、add(0, 99) 后列表是什么？"

    [99, 33, 55, 77, 44]。add(1, 55) 插到下标 1；add(0, 99) 插到最前面。

??? question "2. 接上题，itemList.remove(55) 会删除 55 吗？"

    不会。55 会被当成下标，列表只有 5 个元素，抛出 IndexOutOfBoundsException。按值删除要写 remove(Integer.valueOf(55))。

??? question "3. 列表 b、c、d、e 执行 add(1, 'f')、set(3, 'g')、remove(4) 后，依次打印的结果是什么？"

    bfcg。过程为 b f c d e → b f c g e → b f c g。

??? question "4. numbersList 为 3、1、4，迭代器在起点。连续调用三次 next() 之后，hasNext() 返回什么？"

    false。三个元素都已经越过，迭代器位于末尾。

??? question "5. 为什么在 LinkedList 上用 for + get(i) 遍历很慢？"

    每次 get(i) 都要从第一个元素向后走 i 步，整个循环共走 0+1+…+(N−1) 步，是 O(N²)；用 ListIterator 或增强 for 只需 O(N)。

[列表总览](index.md) · [下一页：基于数组的列表](array-based.md)
