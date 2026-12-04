export const lessons=[];
const add=(id,title,en,chapter,concept,complexity,input,code,problem)=>lessons.push({id,title,en,chapter,concept,complexity,input,code,problem:problem||'觀察每次更新後的變數與資料結構，試著解釋這一步為什麼成立。'});
add('array','陣列','Array',0,'利用索引 (Index) 存取連續位置。雙指標 (Two pointers) 從兩端向內移動，原地反轉陣列。','時間 O(n) · 額外空間 O(1)','[2, 7, 11, 15, 3]',`nums = DATA[:]
left, right = 0, len(nums) - 1
while left < right:
    nums[left], nums[right] = nums[right], nums[left]
    left += 1
    right -= 1
print(nums)`,'經典練習：反轉字串（LeetCode 344），用雙指標避免建立另一份陣列。');
add('linked','鏈結串列','Linked List',0,'節點 (Node) 透過 next 參照下一個節點。反轉時先保存下一個節點，再改變指向，避免遺失剩餘串列。','時間 O(n) · 空間 O(n)（建立節點）','[1, 2, 3, 4]',`class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next
head = None
for value in reversed(DATA):
    head = Node(value, head)
prev = None
while head:
    following = head.next
    head.next = prev
    prev = head
    head = following
print("反轉完成")`,'LeetCode 206：反轉鏈結串列。觀察 prev、head、following 的物件參照。');
add('stack','堆疊','Stack',0,'後進先出 (LIFO)：最後放入的元素最先取出。括號配對時，關閉括號必須對應堆疊頂端。','時間 O(n) · 空間 O(n)','"([]){}"',`text = DATA
stack = []
pairs = {')': '(', ']': '[', '}': '{'}
valid = True
for char in text:
    if char in '([{':
        stack.append(char)
    elif char in pairs:
        if not stack or stack.pop() != pairs[char]:
            valid = False
            break
valid = valid and not stack
print(valid)`,'LeetCode 20：有效的括號。試試看 "([)]"。');
add('queue','佇列','Queue',0,'先進先出 (FIFO)：先加入的工作先處理。deque 的 popleft 可避免 list.pop(0) 的整體搬移。','時間 O(n) · 空間 O(n)','[8, 3, 5, 1]',`from collections import deque
queue = deque(DATA)
served = []
while queue:
    current = queue.popleft()
    served.append(current)
print(served)`);
add('heap','堆積','Heap',8,'最小堆積 (Min-heap) 讓父節點不大於子節點。插入元素後向上交換 (Bubble up)，恢復堆積性質。','單次插入 O(log n) · 空間 O(n)','[6, 5, 2, 1, 8, 7]',`heap = []
for value in DATA:
    heap.append(value)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[parent] <= heap[i]:
            break
        heap[parent], heap[i] = heap[i], heap[parent]
        i = parent
print(heap)`,'教材 CH08：優先佇列 (Priority Queue)、堆積插入。');
add('tree','一般樹','General Tree',9,'一個節點可以有多個子節點 (Children)。前序走訪 (Preorder) 先拜訪自己，再遞迴拜訪每一個子節點。','時間 O(V + E) · 空間 O(V)','{"1":[3,2,4],"3":[5,6],"2":[],"4":[],"5":[],"6":[]}',`tree = DATA
order = []
def preorder(node):
    order.append(node)
    for child in tree.get(str(node), []):
        preorder(child)
if tree:
    root = next(iter(tree))
    preorder(int(root) if root.isdigit() else root)
print(order)`,'教材 CH09／LeetCode 589：N 元樹的前序走訪。輸入使用父節點到子節點的對應表。');
add('binarytree','二元樹','Binary Tree',10,'每個節點最多兩個子節點。中序走訪 (Inorder) 依序處理左子樹、自己、右子樹；二元搜尋樹的中序結果為排序順序。','時間 O(n) · 空間 O(h)','[10, [5, [2, null, null], null], [15, null, null]]',`tree = DATA
order = []
def inorder(node):
    if node is None:
        return
    value, left, right = node
    inorder(left)
    order.append(value)
    inorder(right)
inorder(tree)
print(order)`,'教材 CH10：二元樹走訪。節點格式為 [值, 左子樹, 右子樹]。');
add('graph','圖與 BFS','Graph / BFS',11,'廣度優先搜尋 (Breadth-first search) 用佇列逐層探索。加入佇列時就標記拜訪，避免重複加入。','時間 O(V + E) · 空間 O(V)','{"A":["B","C"],"B":["A","C","D"],"C":["A","B","D","E"],"D":["B","C","E","F"],"E":["C","D"],"F":["D"]}',`from collections import deque
graph = DATA
queue = deque([next(iter(graph))] if graph else [])
seen = set(queue)
order = []
while queue:
    node = queue.popleft()
    order.append(node)
    for neighbor in graph.get(node, []):
        if neighbor not in seen:
            seen.add(neighbor)
            queue.append(neighbor)
print(order)`,'教材 CH11：以相鄰串列 (Adjacency list) 表示圖，從第一個節點進行 BFS。');
add('dfs','深度優先搜尋','DFS',11,'深度優先搜尋 (Depth-first search) 沿一條路走到底再返回。使用 visited 集合處理圖中的環 (Cycle)。','時間 O(V + E) · 空間 O(V)','{"A":["B","C"],"B":["A","D"],"C":["A"],"D":["B"]}',`graph = DATA
seen = set()
order = []
def dfs(node):
    if node in seen:
        return
    seen.add(node)
    order.append(node)
    for neighbor in graph.get(node, []):
        dfs(neighbor)
if graph:
    dfs(next(iter(graph)))
print(order)`);
add('sort','氣泡排序','Bubble Sort',12,'比較相鄰兩項，逆序就交換 (Swap)。每一輪把最大的未排序元素推到右端，已排序區間逐漸增加。','時間 O(n²) · 額外空間 O(1)','[6, 3, 8, 2, 5, 1]',`nums = DATA[:]
for end in range(len(nums) - 1, 0, -1):
    for j in range(end):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
print(nums)`,'教材 CH12：觀察每一輪結束後，右側已固定的最大值。');
add('binary','二分搜尋','Binary Search',13,'在已排序陣列中，以中間值排除一半搜尋範圍。閉區間 [left, right] 在 left > right 時變成空集合。','搜尋 O(log n) · 額外空間 O(1)；輸入驗證另計','{"nums":[1,2,3,4,5,6,7,8,9,10],"target":5}',`nums = DATA['nums']
target = DATA['target']
if nums != sorted(nums):
    raise ValueError('二分搜尋需要已排序的 nums')
left, right = 0, len(nums) - 1
result = -1
while left <= right:
    mid = (left + right) // 2
    if nums[mid] == target:
        result = mid
        break
    if nums[mid] < target:
        left = mid + 1
    else:
        right = mid - 1
print(result)`,'教材 CH13／LeetCode 704：找到目標回傳索引，找不到回傳 -1。');
add('backtrack','回溯','Backtracking',0,'用「選擇 → 探索 → 撤銷選擇」遍歷決策樹。path 是當前路徑，result 儲存完成的解答副本。','時間 O(n·n!) · 路徑空間 O(n)','[1, 2, 3]',`nums = DATA
path, result = [], []
def search():
    if len(path) == len(nums):
        result.append(path[:])
        return
    for value in nums:
        if value in path:
            continue
        path.append(value)
        search()
        path.pop()
if len(set(nums)) != len(nums):
    raise ValueError('此範例請使用不重複元素')
search()
print(result)`,'LeetCode 46：全排列。請使用不重複元素，建議不超過 4 個。');
add('dp','動態規劃','Dynamic Programming',0,'定義 dp[i] 為走到第 i 階的方法數。最後一步來自 i−1 或 i−2，因此 dp[i] = dp[i−1] + dp[i−2]。','時間 O(n) · 空間 O(n)','6',`n = DATA
if not isinstance(n, int) or not 0 <= n <= 100:
    raise ValueError('請輸入 0 到 100 的整數')
dp = [0] * (n + 1)
dp[0] = 1
for i in range(1, n + 1):
    dp[i] = dp[i - 1]
    if i >= 2:
        dp[i] += dp[i - 2]
print(dp[n])`,'LeetCode 70：爬樓梯。把重複子問題 (Subproblem) 的解存起來。');
const extra=(id,t,en,ch,input,code,concept)=>add(id,t,en,ch,concept||'逐行執行這個 Python 範例，觀察區域變數 (Local variables) 與資料結構的變化。','依演算法與測資而定',input,code,'對應 Lecture-DSA-2.0 CH'+ch+' 主題；本站獨立撰寫互動教學範例。');
extra('kth','第 K 大元素','Kth Largest',8,'{"nums":[6,5,2,1,8,7],"k":3}',`import heapq
nums, k = DATA['nums'], DATA['k']
if not 1 <= k <= len(nums):
    raise ValueError('k 必須介於 1 與陣列長度')
heap = []
for value in nums:
    heapq.heappush(heap, value)
    if len(heap) > k:
        heapq.heappop(heap)
print(heap[0])`,'維護大小為 k 的最小堆積，堆頂就是目前第 k 大元素。heapq 內部 C 程式不逐行追蹤，但每次呼叫後的堆積會更新。');
extra('heapify','建堆與取出','Heapify / Sift Down',8,'[6,5,2,1,8,7]',`heap = DATA[:]
def down(i):
    while 2*i+1 < len(heap):
        child = 2*i+1
        if child+1 < len(heap) and heap[child+1] < heap[child]:
            child += 1
        if heap[i] <= heap[child]:
            break
        heap[i], heap[child] = heap[child], heap[i]
        i = child
for i in range(len(heap)//2-1, -1, -1):
    down(i)
result = []
while heap:
    result.append(heap[0])
    last = heap.pop()
    if heap:
        heap[0] = last
        down(0)
print(result)`);
extra('treeops','一般樹操作與走訪','Tree Operations',9,'{"CS Program":["Data Structures","Algorithms"],"Data Structures":["Arrays","Trees"],"Algorithms":[],"Arrays":[],"Trees":[]}',`from collections import deque
tree = DATA
root = next(iter(tree))
tree[root].append('New Topic')
tree['New Topic'] = []
found = 'New Topic' in tree
tree[root].remove('New Topic')
del tree['New Topic']
post = []
def visit(node):
    heights = [visit(c) for c in tree.get(node, [])]
    post.append(node)
    return 1 + max(heights, default=-1)
height = visit(root)
queue = deque([root])
level = []
while queue:
    node = queue.popleft()
    level.append(node)
    queue.extend(tree.get(node, []))
print(height, found, post, level)`);
extra('bst','二元搜尋樹操作','Binary Search Tree',10,'[10,5,15,2,20,21]',`class Node:
    def __init__(self, value):
        self.value = value
        self.left = self.right = None
def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root
def delete(root, value):
    if root is None:
        return None
    if value < root.value:
        root.left = delete(root.left, value)
    elif value > root.value:
        root.right = delete(root.right, value)
    else:
        if root.left is None: return root.right
        if root.right is None: return root.left
        successor = root.right
        while successor.left: successor = successor.left
        root.value = successor.value
        root.right = delete(root.right, successor.value)
    return root
root = None
for value in DATA:
    root = insert(root, value)
if DATA:
    target = DATA[0]
    cursor = root
    while cursor and cursor.value != target:
        cursor = cursor.left if target < cursor.value else cursor.right
    found = cursor is not None
    minimum = maximum = root
    while minimum.left: minimum = minimum.left
    while maximum.right: maximum = maximum.right
    print(found, minimum.value, maximum.value)
    root = delete(root, target)`);
extra('binarywalk','四種走訪與高度','Tree Traversals',10,'[10,[5,[2,[20,null,null],[21,null,null]],null],[15,null,null]]',`from collections import deque
tree = DATA
pre, ino, post = [], [], []
def walk(node):
    if node is None: return -1
    value, left, right = node
    pre.append(value)
    lh = walk(left)
    ino.append(value)
    rh = walk(right)
    post.append(value)
    return 1 + max(lh, rh)
height = walk(tree)
count = len(pre)
found = 20 in pre
queue = deque([tree] if tree else [])
level = []
while queue:
    value, left, right = queue.popleft()
    level.append(value)
    if left: queue.append(left)
    if right: queue.append(right)
print(pre, ino, post, level, height, count, found)`);
extra('huffman','霍夫曼編碼','Huffman Coding',10,'{"A":45,"B":13,"C":12,"D":16,"E":9,"F":5}',`import heapq
heap = [(weight, char) for char, weight in DATA.items()]
heapq.heapify(heap)
codes = {char: '' for char in DATA}
while len(heap) > 1:
    w1, chars1 = heapq.heappop(heap)
    w2, chars2 = heapq.heappop(heap)
    for char in chars1: codes[char] = '0' + codes[char]
    for char in chars2: codes[char] = '1' + codes[char]
    heapq.heappush(heap, (w1+w2, chars1+chars2))
print(codes)`);
extra('graphops','圖的表示與操作','Graph Representation',11,'{"A":["B","C"],"B":["A"],"C":["A"]}',`graph = DATA
graph['NEW'] = []
if 'A' in graph:
    graph['A'].append('NEW')
    graph['NEW'].append('A')
nodes = list(graph)
matrix = [[int(b in graph[a]) for b in nodes] for a in nodes]
for node in graph:
    graph[node] = [x for x in graph[node] if x != 'NEW']
del graph['NEW']
print(nodes, matrix, graph)`);
extra('dijkstra','最短路徑','Dijkstra',11,'[["A","B",4],["A","C",5],["B","C",11],["B","D",9],["B","E",7],["C","E",3],["D","E",13],["D","F",2],["E","F",6]]',`import heapq
graph = {}
for a, b, weight in DATA:
    if weight < 0: raise ValueError('Dijkstra 不支援負權重')
    graph.setdefault(a, []).append((b, weight))
    graph.setdefault(b, []).append((a, weight))
start = next(iter(graph))
distance = {node: float('inf') for node in graph}
distance[start] = 0
heap = [(0, start)]
previous = {}
while heap:
    cost, node = heapq.heappop(heap)
    if cost != distance[node]: continue
    for neighbor, weight in graph[node]:
        candidate = cost + weight
        if candidate < distance[neighbor]:
            distance[neighbor] = candidate
            previous[neighbor] = node
            heapq.heappush(heap, (candidate, neighbor))
print(distance, previous)`);
extra('kruskal','最小生成樹','Kruskal / Union Find',11,'[["A","B",4],["A","C",5],["B","D",9],["C","E",3],["D","F",2],["E","F",6]]',`edges = sorted(DATA, key=lambda edge: edge[2])
parent = {node: node for a,b,w in edges for node in (a,b)}
def find(node):
    while parent[node] != node:
        parent[node] = parent[parent[node]]
        node = parent[node]
    return node
mst = []
total = 0
for a, b, weight in edges:
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb
        mst.append([a,b,weight])
        total += weight
print(mst, total)`);
const sorting={selection:`for i in range(len(nums)):
    smallest = i
    for j in range(i+1, len(nums)):
        if nums[j] < nums[smallest]: smallest = j
    nums[i], nums[smallest] = nums[smallest], nums[i]`,insertion:`for i in range(1, len(nums)):
    value = nums[i]
    j = i-1
    while j >= 0 and nums[j] > value:
        nums[j+1] = nums[j]
        j -= 1
    nums[j+1] = value`,merge:`def merge_sort(items):
    if len(items) <= 1: return items
    mid = len(items)//2
    left, right = merge_sort(items[:mid]), merge_sort(items[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]
nums = merge_sort(nums)`,quick:`def quick_sort(items):
    if len(items) <= 1: return items
    pivot = items[len(items)//2]
    left = [x for x in items if x < pivot]
    equal = [x for x in items if x == pivot]
    right = [x for x in items if x > pivot]
    return quick_sort(left) + equal + quick_sort(right)
nums = quick_sort(nums)`,heapsort:`import heapq
heap = nums[:]
heapq.heapify(heap)
nums = []
while heap:
    nums.append(heapq.heappop(heap))`,radix:`if any(not isinstance(n,int) or n < 0 for n in nums):
    raise ValueError('基數排序範例限非負整數')
place = 1
while nums and max(nums)//place > 0:
    buckets = [[] for _ in range(10)]
    for value in nums:
        buckets[(value//place)%10].append(value)
    nums = [value for bucket in buckets for value in bucket]
    place *= 10`};
const sortnames={selection:['選擇排序','Selection Sort'],insertion:['插入排序','Insertion Sort'],merge:['合併排序','Merge Sort'],quick:['快速排序','Quick Sort'],heapsort:['堆積排序','Heap Sort'],radix:['基數排序','Radix Sort']};
for(const [id,code] of Object.entries(sorting)) extra(id,...sortnames[id],12,id==='radix'?'[170,45,75,90,802,24,2,66]':'[6,3,8,2,5,1]',`nums = DATA[:]\n${code}\nprint(nums)`);
extra('linear','線性搜尋','Linear Search',13,'{"nums":[5,3,2,8,1],"target":2}',`nums, target = DATA['nums'], DATA['target']
result = -1
for i, value in enumerate(nums):
    if value == target:
        result = i
        break
print(result)`);
extra('interpolation','內插搜尋','Interpolation Search',13,'{"nums":[10,20,30,40,50,60,70,80,90,100],"target":70}',`nums, target = DATA['nums'], DATA['target']
if nums != sorted(nums): raise ValueError('需要已排序陣列')
lo, hi = 0, len(nums)-1
result = -1
while lo <= hi and nums[lo] <= target <= nums[hi]:
    if nums[lo] == nums[hi]:
        if nums[lo] == target: result = lo
        break
    pos = lo + (target-nums[lo])*(hi-lo)//(nums[hi]-nums[lo])
    if nums[pos] == target:
        result = pos
        break
    if nums[pos] < target: lo = pos+1
    else: hi = pos-1
print(result)`);
extra('hash','雜湊鏈結法','Hash Chaining',13,'{"size":10,"keys":[10,24,17,3,31,13,23,33]}',`size = DATA['size']
if not isinstance(size,int) or not 1 <= size <= 100: raise ValueError('size 需要 1..100')
table = [[] for _ in range(size)]
for key in DATA['keys']:
    index = key % size
    table[index].append(key)
print(table)`);
extra('probing','線性探測','Linear Probing',13,'{"size":5,"keys":[10,20,7,12]}',`size = DATA['size']
if not isinstance(size,int) or not 1 <= size <= 100: raise ValueError('size 需要 1..100')
table = [None] * size
for key in DATA['keys']:
    index = key % size
    for attempt in range(size):
        if table[index] is None:
            table[index] = key
            break
        index = (index+1) % size
    else:
        raise ValueError('雜湊表已滿')
print(table)`);

// 基礎章節：依原教材主題獨立撰寫的可執行範例。
for (const [id,chapter] of Object.entries({array:3,linked:4,stack:6,queue:7})) lessons.find(x=>x.id===id).chapter=chapter;
extra('lottery','串列與集合比對','List vs Set',1,'{"ticket":[3,8,13,21],"winning":[8,13,25,30]}',`ticket = DATA['ticket']
winning = DATA['winning']
hits = []
comparisons = 0
for number in ticket:
    for winner in winning:
        comparisons += 1
        if number == winner:
            hits.append(number)
            break
set_hits = set(ticket) & set(winning)
print(hits, set_hits, comparisons)`,'同一個比對問題可以選擇不同資料結構。雙層迴圈最壞 O(nm)；建立集合與交集仍需處理輸入，不能把整體視為 O(1)。');
extra('complexity','計算操作次數','Operation Counting',2,'5',`n = DATA
if not isinstance(n,int) or not 0 <= n <= 10:
    raise ValueError('請使用 0 到 10 的整數')
total = 0
linear_ops = 0
for i in range(1,n+1):
    total += i
    linear_ops += 1
formula = n * (n+1) // 2
quadratic_ops = 0
for i in range(n):
    for j in range(n):
        quadratic_ops += 1
print(total, formula, linear_ops, quadratic_ops)`,'觀察 O(1)、O(n) 與 O(n²) 的成長。這裡計數指定的運算，不是量測硬體執行時間；整數位數成本另計。');
extra('arrayops','陣列存取與搬移','Array Operations',3,'[3,5,13,2]',`nums = DATA[:]
nums.append(None)
for i in range(len(nums)-1,0,-1):
    nums[i] = nums[i-1]
nums[0] = 9
for i in range(len(nums)-1):
    nums[i] = nums[i+1]
nums.pop()
print(nums)`,'用逐格搬移模擬陣列頭端的插入與刪除。索引存取 (Index access) 為 O(1)，搬移 n 個元素需要 O(n)。');
extra('linkedops','單向鏈結串列操作','Singly Linked List',4,'[3,5,13,2]',`class Node:
    def __init__(self,value,next=None):
        self.value, self.next = value,next
head = None
for value in reversed(DATA):
    head = Node(value,head)
head = Node(9,head)
current = head
while current and current.value != 13:
    current = current.next
found = current is not None
head = head.next
print(found)`,'頭端插入與刪除只需更新參照；搜尋仍需沿 next 依序拜訪節點。');
extra('doubly','雙向鏈結串列','Doubly Linked List',4,'[3,5,13,2]',`class Node:
    def __init__(self,value):
        self.value = value
        self.prev = self.next = None
head = tail = None
for value in DATA:
    node = Node(value)
    node.prev = tail
    if tail: tail.next = node
    else: head = node
    tail = node
reverse_order = []
current = tail
while current:
    reverse_order.append(current.value)
    current = current.prev
print(reverse_order)`,'每個節點同時保留前驅 (Predecessor) 與後繼 (Successor)，能從尾端反向走訪。');
extra('bag','袋子抽象資料型別','Bag ADT',5,'[3,3,5,7]',`class Bag:
    def __init__(self):
        self.items = []
    def add(self,value):
        self.items.append(value)
    def remove(self,value):
        if value in self.items:
            self.items.remove(value)
    def count(self,value):
        return self.items.count(value)
bag = Bag()
for value in DATA:
    bag.add(value)
count = bag.count(3)
bag.remove(3)
remaining = bag.items[:]
bag.items.clear()
print(count,remaining)`,'Bag 允許重複元素、不要求順序。介面描述加入、移除與計數，底層可由陣列或鏈結串列實作。');
extra('postfix','後序運算式求值','Postfix Evaluation',6,'["3","2","4","*","+"]',`stack = []
for token in DATA:
    if token not in ['+','-','*','/']:
        stack.append(float(token))
        continue
    b = stack.pop()
    a = stack.pop()
    if token == '+': result = a+b
    elif token == '-': result = a-b
    elif token == '*': result = a*b
    else: result = a/b
    stack.append(result)
if len(stack) != 1: raise ValueError('運算式格式錯誤')
print(stack[0])`,'遇到運算子 (Operator) 就取出右運算元與左運算元，運算後把結果推回堆疊。');
extra('twoqueues','以兩個堆疊實作佇列','Queue Using Stacks',7,'[1,2,3,4]',`incoming, outgoing = [], []
for value in DATA:
    incoming.append(value)
served = []
while incoming or outgoing:
    if not outgoing:
        while incoming:
            outgoing.append(incoming.pop())
    served.append(outgoing.pop())
print(served)`,'把輸入堆疊倒入輸出堆疊會反轉次序，讓最先加入的元素最先取出；對應教材 LeetCode 232。');
export const chapters=[
{key:1,title:'資料結構與演算法導論',en:'Introduction to DSA',file:'ch01_DSA_introduction.md',topics:['資料組織與演算法的角色','邏輯與實體資料結構','集合與串列的樂透比對','線性搜尋與二分搜尋比較','演算法特性與設計模式'],examples:['lottery','linear','binary']},
{key:2,title:'演算法效能與大 O',en:'Big O Notation',file:'ch02_big_O_notation.md',topics:['效能分析 (Profiling) 與漸近分析','計算操作次數與成長率','最壞情況、常數與非主導項','不同輸入規模與複雜度','O、Ω、Θ 與搜尋案例'],examples:['complexity','linear','binary']},
{key:3,title:'陣列',en:'Arrays',file:'ch03_physical_DS_array.md',topics:['循序儲存與連續記憶體','參照陣列與緊密陣列 (Compact Array)','索引存取與位址計算','靜態陣列、擴容與 Python list','陣列應用與練習'],examples:['arrayops','array']},
{key:4,title:'鏈結串列',en:'Linked Lists',file:'ch04_physical_DS_linked_list.md',topics:['鏈結儲存與陣列比較','節點、頭端與尾端','單向鏈結串列的插入、搜尋、刪除','雙向鏈結串列 (Doubly Linked List)','操作成本與應用'],examples:['linkedops','doubly','linked']},
{key:5,title:'抽象資料型別',en:'Abstract Data Types',file:'ch05_abstract_data_type.md',topics:['資料抽象與模組化 (Modularity)','ADT、資料結構與實作三層關係','Bag 的新增、移除、計數與查詢','以串列或鏈結串列實作 Bag','猜牌遊戲與介面設計'],examples:['bag']},
{key:6,title:'堆疊',en:'Stacks',file:'ch06_stacks.md',topics:['後進先出 (LIFO)、push 與 pop','以串列或單向鏈結串列實作','中序與後序表示法','中序轉後序與運算式求值','瀏覽紀錄、復原與呼叫堆疊'],examples:['stack','postfix']},
{key:7,title:'佇列',en:'Queues',file:'ch07_queues.md',topics:['先進先出 (FIFO)','入列 (Enqueue) 與出列 (Dequeue)','以串列或單向鏈結串列實作','以堆疊實作佇列','訊息、網路與作業系統應用'],examples:['queue','twoqueues']},
{key:8,title:'優先佇列與堆積',en:'Priority Queue & Heap',file:'ch08_priority_queue_and_heap.md',topics:['優先順序與堆積性質','插入與向上調整 (Bubble Up)','取出與向下調整 (Sift Down)','建堆 (Heapify) 與第 K 大元素']},
{key:9,title:'一般樹',en:'General Trees',file:'ch09_general_trees.md',topics:['父子節點、深度與高度','新增、刪除與搜尋','前序、後序與層序走訪','N 元樹前序走訪']},
{key:10,title:'二元樹',en:'Binary Trees',file:'ch10_binary_trees.md',topics:['二元樹四種走訪與高度','計數與搜尋','BST 插入、刪除、搜尋與極值','霍夫曼編碼 (Huffman Coding)']},
{key:11,title:'圖',en:'Graphs',file:'ch11_graphs.md',topics:['節點與邊的新增、刪除','相鄰矩陣與相鄰串列','BFS 與 DFS','Kruskal 與互斥集合 (Union Find)','Dijkstra 最短路徑']},
{key:12,title:'排序',en:'Sorting',file:'ch12_sorting.md',topics:['氣泡、選擇與插入排序','合併與快速排序','堆積與基數排序','排序流程與成本比較']},
{key:13,title:'搜尋',en:'Searching',file:'ch13_searching.md',topics:['線性、二分與內插搜尋','雜湊函數 (Hash Function)','鏈結法與線性探測','二次探測與雙重雜湊']}
];
export const chapterFor = key => chapters.find(ch => ch.key === key);
