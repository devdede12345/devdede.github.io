# Trie（前缀树）
## 1. 概念

**Trie**: 也叫 **prefix tree**（前缀树），读作 “try”；用一棵树表示一组字符串。

- 除根以外，每个节点代表**一个字符**。
- 每个节点对同一个字符**最多有一个孩子**。
- **Terminal node**: 终止节点；表示“一个字符串到这里结束”的特殊节点。

从根走到某个终止节点，经过的字符连起来就是一个存储的字符串。Trie 能高效地存储字符串并快速查找，常用于输入法的自动补全和联想输入。

例：存放 BAT、CAT、CATS。

```text
        (根)
       /    \
      B      C
      |      |
      A      A
      |      |
      T      T
      |     / \
      ■    ■   S
               |
               ■
```

■ 表示终止节点。插入 CATS 时，根已经有 C 孩子，**不能**再给根加第二个 C，所以复用 C、A、T，只在 T 下面新加 S 和终止节点。每个插入的字符串**恰好有一个**终止节点；其他节点可以被多个字符串共享。

为什么需要终止节点？CAT 是 CATS 的前缀，T 节点下面还有 S。如果没有终止节点，就无法区分“CAT 被存过”和“CAT 只是 CATS 的一部分”。

## 2. 插入

从根开始，依次处理字符串的每个字符 c：

1. 当前节点没有 c 孩子时，才新建一个 c 孩子。
2. 当前节点移到它的 c 孩子。

所有字符处理完后，如果还没有终止节点，就加一个终止节点。

资料用一个特殊的孩子（键为 0 的子节点）表示终止节点。下面的 Java 版本改用节点上的布尔标记 `terminal`，含义相同、写起来更简洁。

```java
import java.util.HashMap;
import java.util.Map;

public class Trie {
    static class TrieNode {
        Map<Character, TrieNode> children = new HashMap<>();
        boolean terminal;      // true 表示有字符串在此结束
    }

    private final TrieNode root = new TrieNode();

    public void insert(String s) {
        TrieNode node = root;
        for (char c : s.toCharArray()) {
            node = node.children.computeIfAbsent(c, k -> new TrieNode());
        }
        node.terminal = true;
    }
}
```

`computeIfAbsent(c, …)`：c 孩子存在就直接返回它，不存在就新建一个再返回。

例：空 Trie 依次插入 APPLE、APPLY、APP（按资料的“终止子节点”计数）。

| 插入 | 新建的节点 |
|---|---|
| APPLE | A、P、P、L、E 和终止节点，共 6 个 |
| APPLY | 前 4 个字符 A、P、P、L 都复用；新建 Y 和终止节点 |
| APP | 所有字符都复用；只新建一个终止节点（挂在第二个 P 下面） |

插入一个原本不存在的字符串，至少要新建一个节点（终止节点）。

## 3. 查找

从根开始依次走每个字符的孩子。途中缺少某个字符的孩子，就返回“不存在”；走完所有字符后，还要确认当前节点是终止节点。

```java
public boolean contains(String s) {
    TrieNode node = root;
    for (char c : s.toCharArray()) {
        node = node.children.get(c);
        if (node == null) {
            return false;
        }
    }
    return node.terminal;
}
```

例：Trie 中存有 APPLE、APRICOT、AVOCADO、BANANA、PAPAYA、PEACH、PEAR。

- 查找 PAPAYA：每个字符走一个节点，最后到达终止节点，找到。
- 查找 GRAPE：根没有 G 孩子，第一个字符就失败。
- 查找 PEA：P、E、A 都能走到（PEACH 和 PEAR 共用），但 A 下面没有终止节点，所以不存在。

单次查找最多访问的节点数 = 最长字符串的长度 + 根 + 终止节点。

## 4. 删除

**Remove**: 删除字符串对应的终止节点，以及所有**删除后没有孩子**的非根祖先。用递归实现：先一路递归到字符串末尾去掉终止标记，返回时检查每个孩子，如果它已经没有孩子、也不再是终止节点，就把它删掉。

```java
public boolean remove(String s) {
    return remove(root, s, 0);
}

private boolean remove(TrieNode node, String s, int index) {
    if (index == s.length()) {
        if (!node.terminal) {
            return false;                     // 字符串不存在
        }
        node.terminal = false;
        return true;
    }
    char c = s.charAt(index);
    TrieNode child = node.children.get(c);
    if (child == null) {
        return false;                         // 字符串不存在
    }
    boolean removed = remove(child, s, index + 1);
    if (child.children.isEmpty() && !child.terminal) {
        node.children.remove(c);              // 孩子已无用，删掉
    }
    return removed;
}
```

例：在上面 7 个水果的 Trie 中，删除 BANANA 会删掉 B、A、N、A、N、A 和终止节点，根只剩 A、P 两个孩子；接着删除 APPLE，会删掉第二个 P、L、E 和终止节点共 4 个节点，A 和第一个 P 仍被 APRICOT 使用，保留下来。

## 5. 复杂度

实现时通常用查找表（例如哈希表或按字母下标的数组）保存节点的孩子，按字符取孩子是 O(1)。因此对长度为 M 的字符串，插入、查找、删除都是 **O(M)**，与 Trie 中已经存了多少字符串**无关**。

## 自测

??? question "1. 在只含 BAT、CAT、CATS 的 Trie 中插入 BALANCE，根会多出第三个孩子吗？"

    不会。根已经有 B 孩子，BALANCE 复用 B 和 A，从 A 下面开始新建 L、A、N、C、E 和终止节点。

??? question "2. 能不能去掉终止节点，直接让字符串的最后一个字符作为叶子？"

    不能。CAT 是 CATS 的前缀，T 节点下面还有 S，不是叶子；没有终止节点就无法知道 CAT 是否被存储过。

??? question "3. 依次插入 cat、cow、crow。插入 cat 和 crow 各新建几个节点？再插入一次 cow 呢？"

    cat 新建 c、a、t 和终止节点，共 4 个。crow 复用 c，新建 r、o、w 和终止节点，共 4 个。再插入 cow 时所有节点都已存在，新建 0 个。

??? question "4. 在水果 Trie 中查找 PINEAPPLE，结果是什么？查找 PLUM 访问哪些节点？"

    PINEAPPLE 不存在：P 下面没有 I。查找 PLUM 访问根和根的 P 孩子，P 下面没有 L，随即失败。

[上一页：BST 删除、遍历与递归](bst-remove-traversal.md) · [树与 BST 总览](index.md) · [返回 CS300 课程目录](../index.md)
