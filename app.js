const STORAGE_KEY = "priyanka_prep_hub_v1";

const DSA_PHASES = [
  {
    id: "dsa-p0",
    title: "Phase 0: Core C++ STL & Foundations",
    badge: "Do First",
    prereq: "Prerequisite: None — unlocks every playlist below.",
    conceptHtml: `
      <p><b>Why first?</b> Problem playlists assume you already know C++ STL containers and complexity limits.</p>
      <ul>
        <li><b>10^8 ops/sec rule:</b> N &le; 10<sup>5</sup> needs O(N log N) or O(N); N &le; 20 means recursion/bitmask.</li>
        <li><b>STL:</b> <code>vector</code>, <code>unordered_map</code>, <code>map</code>, <code>set</code>, <code>stack</code>, <code>queue</code>, <code>deque</code>, <code>priority_queue</code>.</li>
      </ul>`,
    items: [
      {
        id: "p0-1",
        title: "Time & Space Complexity + Constraints Rule",
        note: "Understand O(1), O(log N), O(N), O(N log N) vs N limits",
        learnHtml: `<p><b>Hinglish:</b> C++ 1 second mein ~10<sup>8</sup> operations karta hai. Question ke constraint <code>N</code> ko dekh ke pehle hi pata chal jaata hai kaunsa algorithm lagega:</p>
        <ul>
          <li><code>N &le; 20</code> &rarr; Recursion / Backtracking / Bitmask (<code>2^N</code>)</li>
          <li><code>N &le; 1000</code> &rarr; <code>O(N^2)</code> nested loops / 2D DP</li>
          <li><code>N &le; 10^5</code> &rarr; <code>O(N log N)</code> (Sorting, Binary Search, Heap, Tree/Graph) ya <code>O(N)</code></li>
          <li><code>N &le; 10^9</code> &rarr; <code>O(log N)</code> ya <code>O(1)</code> Math</li>
        </ul>`
      },
      {
        id: "p0-2",
        title: "C++ STL: vector, sort, lower_bound, upper_bound, pair",
        note: "Dynamic arrays, custom sorting & binary search helpers",
        learnHtml: `<p><b>Kya seekhna hai:</b> Dynamic array (<code>vector</code>), ascending/descending sort, aur sorted array mein binary search bina loop likhe.</p>
        <pre>vector&lt;int&gt; a = {5, 1, 4, 4, 9};
sort(a.begin(), a.end()); // {1, 4, 4, 5, 9}
int idx1 = lower_bound(a.begin(), a.end(), 4) - a.begin(); // first &gt;= 4 (idx 1)
int idx2 = upper_bound(a.begin(), a.end(), 4) - a.begin(); // first &gt; 4  (idx 3)
pair&lt;int, int&gt; p = {10, 20};
auto [x, y] = p; // structured binding</pre>`
      },
      {
        id: "p0-3",
        title: "C++ STL: unordered_map vs map, unordered_set vs set",
        note: "O(1) avg frequency map vs O(log N) sorted keys",
        learnHtml: `<p><b>Hinglish:</b> Frequency count ya Two Sum ke liye <code>unordered_map</code> (fast O(1)). Jab keys sorted chahiye ya <code>lower_bound</code> lagana ho toh <code>map</code>/<code>set</code> (O(log N)).</p>
        <pre>unordered_map&lt;int, int&gt; freq;
for (int x : nums) freq[x]++;
if (freq.count(target)) { /* key exists */ }

set&lt;int&gt; s = {10, 20, 30};
auto it = s.lower_bound(15); // points to 20</pre>`
      },
      {
        id: "p0-4",
        title: "C++ STL: stack, queue, deque, priority_queue (min & max heap)",
        note: "LIFO, FIFO, both-ends deque, and heaps for Dijkstra/Top-K",
        learnHtml: `<p><b>Hinglish:</b> <code>priority_queue</code> default mein <b>Max-Heap</b> hota hai (sabse bada top pe). Dijkstra aur Kth-Largest ke liye <b>Min-Heap</b> chahiye hota hai.</p>
        <pre>priority_queue&lt;int&gt; maxH; // largest on top
priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt; minH; // smallest on top
deque&lt;int&gt; dq; // push_front, push_back, pop_front, pop_back (Sliding Window Max &amp; 0-1 BFS)</pre>`
      },
      {
        id: "p0-5",
        title: "Prefix Sum & Hashing Pattern",
        note: "Subarray Sum = K using prefix map (O(N))",
        learnHtml: `<p><b>Hinglish:</b> Range <code>[l..r]</code> ka sum O(1) mein nikalne ke liye <code>pref[r] - pref[l-1]</code>. Agar negative numbers bhi hain toh Sliding Window fail hota hai — tab <b>Prefix Sum + Map</b> chalta hai!</p>
        <pre>unordered_map&lt;int, int&gt; mp;
mp[0] = 1; // empty prefix
int sum = 0, ans = 0;
for (int x : nums) {
  sum += x;
  if (mp.count(sum - k)) ans += mp[sum - k];
  mp[sum]++;
}</pre>`
      },
      {
        id: "p0-6",
        title: "Recursion & Backtracking Pattern",
        note: "Base case + pick/not-pick + undo choice (pop_back)",
        learnHtml: `<p><b>Hinglish:</b> Har element ke paas 2 choice: <b>lo (pick)</b> ya <b>mat lo (skip)</b>. Call ke baad state wapas purani jaisi karna (<code>pop_back()</code>) hi Backtracking hai. DP se pehle yeh aana zaroori hai!</p>
        <pre>void subsets(int i, vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; cur) {
  if (i == a.size()) { /* save cur */ return; }
  cur.push_back(a[i]);      // pick
  subsets(i + 1, a, cur);
  cur.pop_back();           // undo (backtrack)
  subsets(i + 1, a, cur);   // skip
}</pre>`
      },
      {
        id: "p0-7",
        title: "Linked List, Stack & Queue Basics",
        note: "Slow/fast pointer, reverse LL, Next Greater Element (Monotonic Stack)",
        learnHtml: `<p><b>3 Must-Know Patterns:</b> (1) Slow/Fast pointer for middle &amp; cycle detection, (2) 3-pointer Linked List reverse (<code>prev, curr, nxt</code>), (3) Monotonic Stack for Next Greater Element.</p>
        <pre>// Next Greater Element to Right (O(N))
stack&lt;int&gt; st;
vector&lt;int&gt; nge(n, -1);
for (int i = n - 1; i &gt;= 0; i--) {
  while (!st.empty() &amp;&amp; st.top() &lt;= a[i]) st.pop();
  if (!st.empty()) nge[i] = st.top();
  st.push(a[i]);
}</pre>`
      },
      {
        id: "p0-8",
        title: "Bit Manipulation & Math (for Codeforces)",
        note: "XOR (^), bit shifts, gcd, & Sieve of Eratosthenes",
        learnHtml: `<p><b>Hinglish:</b> <code>a ^ a = 0</code> aur <code>a ^ 0 = a</code> (duplicate hatane ka best trick). Bit check: <code>(x &gt;&gt; i) &amp; 1</code>. Fast prime table: Sieve <code>O(N log log N)</code>.</p>
        <pre>int g = std::gcd(a, b);
long long l = 1LL * a / g * b; // LCM without overflow
// Check ith bit set: if ((n &gt;&gt; i) &amp; 1)</pre>`
      }
    ]
  },
  {
    id: "dsa-p1",
    title: "Phase 1: Sliding Window (codestorywithMIK)",
    badge: "13 Core Lectures",
    prereq: "Requires: Phase 0 (unordered_map, deque)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-J2Ivo9YdY7bRDstPPTVGvN",
    playlistLabel: "Open MIK Sliding Window Playlist (53 videos)",
    conceptHtml: `
      <p><b>Hinglish:</b> Do pointers <code>i</code> (left) aur <code>j</code> (right). Fixed window mein <code>j - i + 1 == k</code> hote hi answer nikalo aur <code>i++</code>. Variable window mein jab tak condition toote, <code>i++</code> shrink karo.</p>`,
    items: [
      { id: "sw-1", title: "Lec 1: Count Occurrences of Anagrams", note: "Fixed window + frequency map" },
      { id: "sw-2", title: "Lec 2: Find All Anagrams in a String (LC 438)", note: "Fixed window drill" },
      { id: "sw-3", title: "Lec 3: Minimum Size Subarray Sum (LC 209)", note: "Variable window i, j" },
      { id: "sw-4", title: "Lec 4: First negative integer in every window of size k", note: "Queue in fixed window" },
      { id: "sw-5", title: "Lec 5: Minimum Window Substring (LC 76)", note: "Google classic hard variable window" },
      { id: "sw-8", title: "Lec 8: Max Vowels in Substring of Given Length (LC 1456)", note: "Speed drill" },
      { id: "sw-10", title: "Lec 10: Longest Subarray of 1's After Deleting 1 Element (LC 1493)", note: "At-most-1-zero window" },
      { id: "sw-12", title: "Lec 12: Sliding Window Maximum (LC 239)", note: "Monotonic Deque (Google classic)" },
      { id: "sw-15", title: "Lec 15: Binary Subarrays With Sum (LC 930)", note: "atMost(k) - atMost(k-1) trick" },
      { id: "sw-16", title: "Lec 16: Subarray Product Less Than K (LC 713)", note: "MIK Khandani sliding window template" },
      { id: "sw-19", title: "Lec 19–20: Subarrays with K Different Integers (LC 992)", note: "Master atMost(K) - atMost(K-1)" },
      { id: "sw-27", title: "Lec 27: Permutation in String (LC 567)", note: "OA classic" },
      { id: "sw-36", title: "Lec 36 & 44: Substrings Containing abc (LC 1358) & Fruit Into Baskets (LC 904)", note: "Final drill" }
    ]
  },
  {
    id: "dsa-p2",
    title: "Phase 2: Binary Search & BS on Answer (codestorywithMIK)",
    badge: "14 Core Lectures",
    prereq: "Requires: Phase 0 (arrays, sorting)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-LkgtrEF7eyyYWJM3m5tVQY",
    playlistLabel: "Open MIK Binary Search Playlist (51 videos)",
    conceptHtml: `
      <p><b>Hinglish:</b> Agar answer ek sorted range mein hai (e.g. speed 1 se maxPile), toh seedha <code>mid</code> speed maan ke check karo <code>canDo(mid)</code>. Agar true hai toh aur chhota try karo!</p>`,
    items: [
      { id: "bs-12", title: "Lec 12: Binary Search Recursive + Iterative (LC 704)", note: "Clean template" },
      { id: "bs-1", title: "Lec 1: First & Last Position in Sorted Array (LC 34)", note: "Lower/Upper bound (Amazon)" },
      { id: "bs-2", title: "Lec 2: Find Minimum in Rotated Sorted Array (LC 153)", note: "Sorted half elimination" },
      { id: "bs-6", title: "Lec 6: Search in Rotated Sorted Array (LC 33)", note: "Top interview Q" },
      { id: "bs-7", title: "Lec 7: Search in Rotated Sorted Array II (LC 81)", note: "With duplicates" },
      { id: "bs-3", title: "Lec 3: Search a 2D Matrix (LC 74)", note: "2D to 1D mapping" },
      { id: "bs-4", title: "Lec 4: Single Element in a Sorted Array (LC 540)", note: "Index parity trick" },
      { id: "bs-18", title: "Lec 18: Peak Index in a Mountain Array (LC 852)", note: "Mountain BS" },
      { id: "bs-11", title: "Lec 11: Koko Eating Bananas (LC 875)", note: "Must-know: BS on Answer!" },
      { id: "bs-10", title: "Lec 10: Minimum Time to Complete Trips (LC 2187)", note: "BS on Answer" },
      { id: "bs-19", title: "Lec 19: Minimum Speed to Arrive on Time (LC 1870)", note: "OA classic" },
      { id: "bs-29", title: "Lec 29: Minimum Days to Make m Bouquets (LC 1482)", note: "BS on Answer" },
      { id: "bs-30", title: "Lec 30: Magnetic Force Between Two Balls (LC 1552)", note: "Same as Aggressive Cows" },
      { id: "bs-22", title: "Lec 22: Median of Two Sorted Arrays (LC 4)", note: "Hard classic" }
    ]
  },
  {
    id: "dsa-p3",
    title: "Phase 3: Binary Trees & BST (codestorywithMIK)",
    badge: "15 Core + BST",
    prereq: "Requires: Phase 0 (Recursion, queue)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-K23LhcamOcDlTBisiNJy5E",
    playlistLabel: "Open MIK Binary Tree Playlist (58 videos)",
    conceptHtml: `
      <p><b>Concept First:</b> DFS (Preorder Root-L-R, Inorder L-Root-R sorted in BST, Postorder L-R-Root) vs BFS Level-Order using <code>queue&lt;TreeNode*&gt;</code>.</p>`,
    items: [
      { id: "tr-19", title: "Lec 19 & 33: Preorder & Morris Inorder Traversal (LC 94)", note: "O(1) space traversal" },
      { id: "tr-1", title: "Lec 1–2: Binary Tree Right Side View (BFS + DFS, LC 199)", note: "Amazon classic" },
      { id: "tr-20", title: "Lec 20 & 22: Same Tree (LC 100) & Symmetric Tree (LC 101)", note: "Recursion warmup" },
      { id: "tr-40", title: "Lec 40: Diameter of Binary Tree (LC 543)", note: "Height + global max" },
      { id: "tr-18", title: "Lec 18: Binary Tree Maximum Path Sum (LC 124)", note: "Google/Amazon Hard" },
      { id: "tr-4", title: "Lec 4: Lowest Common Ancestor (LC 236)", note: "Top 5 Tree question" },
      { id: "tr-11", title: "Lec 11–12: Path Sum I & II (LC 112, 113)", note: "Backtracking on trees" },
      { id: "tr-3", title: "Lec 3 & 24: Construct Tree from Pre+In (LC 105) & In+Post (LC 106)", note: "Index splitting" },
      { id: "tr-5", title: "Lec 5: Check Completeness of Binary Tree (LC 958)", note: "BFS null check" },
      { id: "tr-26", title: "Lec 26: Maximum Width of Binary Tree (LC 662)", note: "Index normalization trick" },
      { id: "tr-29", title: "Lec 29: All Nodes Distance K in Binary Tree (LC 863)", note: "Parent map + BFS (leads into Graphs!)" },
      { id: "tr-34", title: "Lec 34–35: Time for Binary Tree to Be Infected (LC 2385)", note: "BFS & 1-pass DFS" },
      { id: "tr-46", title: "Lec 46: Step-By-Step Directions Node to Node (LC 2096)", note: "LCA + path" },
      { id: "tr-bst", title: "Bonus: BST Playlist (5 videos)", note: "Validate BST, Kth smallest, LCA in BST", url: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-JpV83mP-tNpMz3xsDiE-u1" }
    ]
  },
  {
    id: "dsa-p4",
    title: "Phase 4: Graphs — Concepts & Qns (codestorywithMIK)",
    badge: "28 Core Lectures",
    prereq: "Requires: Phase 3 (BFS/DFS intuition) + Phase 0 (queue, priority_queue)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-LZB9jYzbbZchk277H5CbdY",
    playlistLabel: "Open MIK Graph Concepts Playlist (50 videos)",
    conceptHtml: `
      <p><b>Why MIK's Graph playlist?</b> Starts from Lec 1 ("Graph will no more be a Nightmare") and builds step-by-step: DFS/BFS -> Cycles -> Topo Sort -> DSU -> Dijkstra -> Bellman/Floyd -> MST -> Multi-Source & 0-1 BFS.</p>`,
    items: [
      { id: "gr-1", title: "Lec 1–2: Graph Intro & Representations (Adj List / Matrix)", note: "Start here!" },
      { id: "gr-3", title: "Lec 3: DFS & BFS in Graphs", note: "Visited array + traversal" },
      { id: "gr-4", title: "Lec 4–5: Detect Cycle in Undirected Graph (DFS + BFS)", note: "Track parent!" },
      { id: "gr-6", title: "Lec 6: Detect Cycle in Directed Graph (DFS)", note: "inRecursion array!" },
      { id: "gr-7", title: "Lec 7–9: Topological Sort (DFS), Kahn's Algo (BFS), Directed Cycle (BFS)", note: "Indegree array" },
      { id: "gr-10", title: "Lec 10–11: Number of Provinces (DFS + BFS)", note: "Connected components" },
      { id: "gr-12", title: "Lec 12–13: Course Schedule I & II (LC 207, 210)", note: "Topo sort in real interviews" },
      { id: "gr-16", title: "Lec 16–17: Is Graph Bipartite? (DFS + BFS)", note: "2-coloring" },
      { id: "gr-18", title: "Lec 18–19 & 39: Disjoint Set Union (DSU) — Rank, Size & Path Compression", note: "Must-know template" },
      { id: "gr-20", title: "Lec 20–22: Cycle using DSU, Satisfiability (LC 990), Network Connected (LC 1319)", note: "DSU applications" },
      { id: "gr-24", title: "Lec 24–27: Dijkstra's Algorithm (Code + Why Priority Queue, not Queue)", note: "Shortest path" },
      { id: "gr-28", title: "Lec 28: Network Delay Time (LC 743)", note: "Google classic" },
      { id: "gr-29", title: "Lec 29–30: Shortest Path Binary Matrix (LC 1091) & Min Effort (LC 1631)", note: "2D Grid Dijkstra" },
      { id: "gr-31", title: "Lec 31–32: Bellman-Ford & Floyd-Warshall", note: "Negative weights & all-pairs" },
      { id: "gr-46", title: "Lec 46–48: Multi-Source BFS + Rotting Oranges (LC 994) + Highest Peak (LC 1765)", note: "Push all sources at t=0" },
      { id: "gr-49", title: "Lec 49–50: 0-1 BFS (deque trick) & Safe Walk Grid (LC 3286)", note: "0-weight front, 1-weight back" },
      { id: "gr-33", title: "Lec 33–37: MST — Prim's + Kruskal's + Min Cost Connect Points (LC 1584)", note: "Spanning trees" },
      { id: "gr-38", title: "Lec 38: Strongly Connected Components (Kosaraju's Algo)", note: "Amazon advanced" }
    ]
  },
  {
    id: "dsa-p5",
    title: "Phase 5: Dynamic Programming — Concepts & Qns (codestorywithMIK)",
    badge: "26 Core Lectures",
    prereq: "Requires: Phase 0 (Recursion & Backtracking)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-JhFpkhgrAwZRtukO0SkwAt",
    playlistLabel: "Open MIK DP Concepts Playlist (45 videos)",
    conceptHtml: `
      <p><b>Hinglish Formula:</b> Pehle plain <b>Recursion</b> likho -> <code>dp</code> array lagao (<b>Memoization</b>) -> loop mein badlo (<b>Bottom-Up</b>). Har pattern mein yahi 3 steps follow karo!</p>`,
    items: [
      { id: "dp-1", title: "Lec 1–3: DP Roadmap + Fibonacci (LC 509) + Climbing Stairs (LC 70)", note: "Recursion -> Memo -> Bottom Up" },
      { id: "dp-4", title: "Lec 4–8: House Robber I & II (LC 198, 213)", note: "Pick / Skip + Circular trick" },
      { id: "dp-11", title: "Lec 11–12 & 17: Longest Increasing Subsequence (LIS, LC 300)", note: "DP + O(N log N) Patience Sorting" },
      { id: "dp-13", title: "Lec 13–14 & 18: Pair Chain (LC 646), String Chain (LC 1048), Divisible Subset (LC 368)", note: "LIS variants" },
      { id: "dp-19", title: "Lec 19–21: Print LCS & Shortest Common Supersequence (LC 1092)", note: "DP on Strings" },
      { id: "dp-22", title: "Lec 22: Edit Distance (LC 72)", note: "Top DP interview classic" },
      { id: "dp-23", title: "Lec 23–26: Palindromic Substrings (LC 647), LPS (LC 5, 516), Min Insertions (LC 1312)", note: "Palindrome DP blueprint" },
      { id: "dp-27", title: "Lec 27–28: Palindrome Partitioning I & II (LC 131, 132)", note: "Front partitioning" },
      { id: "dp-29", title: "Lec 29–32: DP on Grids Intro + Unique Paths I & II (LC 62, 63)", note: "2D grid DP" },
      { id: "dp-34", title: "Lec 34: Dungeon Game (LC 174)", note: "Reverse grid DP" },
      { id: "dp-36", title: "Lec 36–40: Knapsack Intro + 0/1 Knapsack (Memo -> Bottom Up -> Space Opt)", note: "Core knapsack" },
      { id: "dp-41", title: "Lec 41–45: Subset Sum -> Partition Equal Subset Sum (LC 416) -> Target Sum (LC 494)", note: "Must-know variants" }
    ]
  },
  {
    id: "dsa-p6",
    title: "Phase 6: Codeforces CP-31 Routine (TLE Eliminators)",
    badge: "1 Problem / Day",
    prereq: "Requires: Phase 0 (C++ STL, Math, Bits). Try 25 mins before watching video.",
    conceptHtml: `<p>Start at your current rating tier (800 or 900) and finish 31 problems before moving up.</p>`,
    items: [
      { id: "cf-800", title: "CP-31: 800 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZLDpszcEU9e7gpimdZwe1B_" },
      { id: "cf-900", title: "CP-31: 900 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZJ_ISNA7Ym6-76GUpw9O11R" },
      { id: "cf-1000", title: "CP-31: 1000 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZK5yv-kZFkSROuRfDlkZ9Sj" },
      { id: "cf-1100", title: "CP-31: 1100 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZIpZs9Oq8tkuzc-_blEjCr1" },
      { id: "cf-1200", title: "CP-31: 1200 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZK3SIn1r2g3M8PPrpLmABXP" },
      { id: "cf-1300", title: "CP-31: 1300 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZIKUv4QPuh_U3V5d_DUy9t8" },
      { id: "cf-1400", title: "CP-31: 1400 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZK7pGc07zviX68-Dho57nw2" }
    ]
  }
];

const FULLSTACK_PHASES = [
  {
    id: "fs-py",
    title: "Python Fast-Track (For C++ & JS/TS Devs · ~4 hrs)",
    badge: "No Long Course Needed",
    prereq: "You already know C++ & JS/TS — learn Python syntax + pytest + FastAPI by hand.",
    conceptHtml: `
      <p><b>C++ / JS &rarr; Python Quick Map:</b></p>
      <ul>
        <li><code>vector</code> &rarr; <code>list</code> (<code>[x*2 for x in nums if x > 0]</code>) · <code>unordered_map</code> &rarr; <code>dict</code> (<code>d.get(k, 0)</code>) · <code>unordered_set</code> &rarr; <code>set</code></li>
        <li><code>f"hi {name}"</code> = JS template literal <code>\`hi \${name}\`</code> · <code>None</code> = <code>null</code> · <code>True/False</code> capitalized</li>
      </ul>
      <pre>from pathlib import Path
import json

def count_words(path: str) -&gt; dict[str, int]:
    text = Path(path).read_text(encoding="utf-8")
    counts: dict[str, int] = {}
    for w in text.split():
        counts[w] = counts.get(w, 0) + 1
    return counts</pre>`,
    items: [
      { id: "py-1", title: "Core Syntax: list, dict, set, comprehensions, slicing, f-strings & with open()", note: "~1 hr — write 20 lines in Python without AI" },
      { id: "py-2", title: "Functions, Type Hints (str | None), try/except, pathlib.Path & json", note: "~45 min — read & trace darnit PRs line-by-line" },
      { id: "py-3", title: "Tooling & Tests: uv / venv + pytest (assert, tmp_path, @pytest.mark.parametrize)", note: "~45 min — write 3 unit tests by hand" },
      { id: "py-4", title: "APIs: httpx / requests + FastAPI (@app.get, Pydantic BaseModel)", note: "~1 hr — build 1 GET + 1 POST endpoint" },
      { id: "py-5", title: "Hands-On Ownership: Solve 5 Easy LeetCode problems in Python without AI + explain pilot.py", note: "Builds muscle memory for live interviews & LFX calls" }
    ]
  },
  {
    id: "fs-w1",
    title: "Week 1: HTTP, CORS, Node.js, Express & Auth",
    badge: "Piyush Garg",
    prereq: "3-Box Note Rule: 1-line Hinglish meaning + 5-line snippet + 2 interview 'Why?' bullets.",
    playlistUrl: "https://www.youtube.com/playlist?list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo",
    playlistLabel: "Open Piyush Garg — Master NodeJS (48 videos)",
    conceptHtml: `
      <p><b>Hinglish:</b> Node.js single-threaded hai — slow DB/file kaam background ko deta hai (Event Loop). Middleware <code>(req, res, next)</code> guards hote hain. CORS browser lagata hai, Postman nahi.</p>
      <pre>app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.post("/api/notes", requireAuth, (req, res) => {
  const parsed = noteSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  res.status(201).json({ note: parsed.data });
});</pre>`,
    items: [
      { id: "fs-1", title: "HTTP Methods (GET/POST/PUT/PATCH/DELETE), Status Codes (200,201,400,401,403,404,429,500) & CORS", note: "Know 401 vs 403!" },
      { id: "fs-2", title: "Node.js Event Loop & Non-blocking I/O (Piyush Garg Lec 1–10)", note: "Why heavy CPU loops block Node" },
      { id: "fs-3", title: "Express Routing, Middleware (req, res, next) & Centralized Error Handler", note: "4-arg error middleware (err, req, res, next)" },
      { id: "fs-4", title: "Zod Input Validation & MVC / Service Architecture", note: "routes -> controllers -> services -> db" },
      { id: "fs-5", title: "Build Mini Project Part 1: Notes REST API with JWT + bcrypt + Zod", note: "Code yourself without copying" }
    ]
  },
  {
    id: "fs-w2",
    title: "Week 2: SQL, PostgreSQL & Docker",
    badge: "Apna College + MPrashant + Piyush Garg",
    prereq: "Requires: Week 1 (Express API ready to connect to a real DB)",
    conceptHtml: `
      <p><b>Hinglish:</b> Hamesha <code>$1, $2</code> parameterized queries use karo (SQL injection rokne ke liye) aur <code>pg.Pool</code> use karo. Index reads fast karta hai (O(log N)), writes thoda slow. Transactions (<code>BEGIN / COMMIT / ROLLBACK</code>) atomicity dete hain.</p>
      <pre>const { rows } = await pool.query(
  "SELECT id, title FROM notes WHERE id = $1 AND user_id = $2",
  [noteId, req.user.id] // Prevents SQLi + IDOR!
);</pre>`,
    items: [
      { id: "fs-6", title: "Apna College — SQL Complete Course (3h16m)", url: "https://www.youtube.com/watch?v=hlGoQC332VM", note: "Keys, Joins, GROUP BY, HAVING, Subqueries" },
      { id: "fs-7", title: "MPrashant — Master PostgreSQL (Joins, Indexes, Transactions)", url: "https://www.youtube.com/watch?v=cnzka7kF5Zk", note: "4h47m Hindi" },
      { id: "fs-8", title: "SQLBolt Interactive Practice", url: "https://sqlbolt.com/", note: "Finish all short lessons in 2–3 hrs" },
      { id: "fs-9", title: "Piyush Garg — Docker Part 1 (1h11m) & Part 2 (36m)", url: "https://www.youtube.com/watch?v=31k6AtW-b3Y", note: "Part 2: https://www.youtube.com/watch?v=xPT8mXa-sJg" },
      { id: "fs-10", title: "Build Mini Project Part 2: Move Notes API to PostgreSQL + Docker Compose", note: "Dockerfile + Postgres container + pg.Pool" }
    ]
  },
  {
    id: "fs-w3",
    title: "Week 3: Security (IDOR/SSRF), Redis Caching & FastAPI",
    badge: "Mohit Decodes + Piyush Garg",
    prereq: "Requires: Week 1–2 (Node + Postgres + Docker)",
    conceptHtml: `
      <p><b>Cache-Aside Pattern:</b> Pehle Redis check -> miss toh Postgres -> <code>SETEX</code> with TTL -> return. Write/update pe <code>DEL key</code> (invalidation). <b>IDOR:</b> Ownership check <code>AND user_id = $2</code>. <b>SSRF:</b> Block private IPs before fetching user URLs.</p>`,
    items: [
      { id: "fs-11", title: "Auth Security: bcrypt, Access + Refresh Token Rotation, HttpOnly Cookies", note: "XSS vs CSRF" },
      { id: "fs-12", title: "Redis Cache-Aside + Distributed Rate Limiting", note: "429 Too Many Requests" },
      { id: "fs-13", title: "WebSockets, Streams & Clustering (Remaining Piyush Garg Master NodeJS)", url: "https://www.youtube.com/playlist?list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo" },
      { id: "fs-14", title: "Mohit Decodes — FastAPI Full Course 2026 (5h53m, Hindi)", url: "https://www.youtube.com/watch?v=fxRCoEUmq8s", note: "Pydantic, CRUD, Auth, Pytest" },
      { id: "fs-15", title: "Build Mini Project Part 3: Add Redis Cache + Rate Limiter + API Tests", note: "Vitest / Pytest" }
    ]
  },
  {
    id: "fs-w4",
    title: "Week 4: React, Redux Toolkit & YC Startup Pillars",
    badge: "CodeWithHarry + Piyush Garg",
    prereq: "Requires: Week 1–3 (Live backend API ready for frontend)",
    conceptHtml: `
      <p><b>YC Full-Stack Extras:</b> TypeScript + Next.js, Prisma/Drizzle cursor pagination, BullMQ + Redis background queues, S3/R2 presigned URLs, HMAC webhooks, Gemini/OpenAI SSE streaming, GitHub Actions CI.</p>`,
    items: [
      { id: "fs-16", title: "CodeWithHarry — React One Shot (2h12m, Hindi)", url: "https://www.youtube.com/watch?v=RGKi6LSPDLU", note: "Components, useState, useEffect + cleanup, keys" },
      { id: "fs-17", title: "React Official Interactive Guide", url: "https://react.dev/learn", note: "Describing UI, Managing State, Escape Hatches" },
      { id: "fs-18", title: "Piyush Garg — React Redux Toolkit (28m)", url: "https://www.youtube.com/watch?v=fxT54eRIsc4", note: "Store, Slice, useSelector, useDispatch" },
      { id: "fs-19", title: "YC Extras: BullMQ Queues, S3 Presigned URLs, SSE AI Streaming, CI/CD", note: "Build into 1 deployed project" },
      { id: "fs-20", title: "Hussein Nasser — Backend Engineering (Deep Dive)", url: "https://www.youtube.com/playlist?list=PLQnljOFTspQUNnO4p00ua_C5mKTfldiYT", note: "Watch 1 video/day for interview depth" }
    ]
  }
];

const AI_ENGINEER_PHASES = [
  {
    id: "ai-fund",
    title: "Part 1: AI Fundamentals Decoded in 5 Minutes (codestorywithMIK)",
    badge: "13 Short Videos",
    prereq: "Watch First: Short 5-15 min conceptual videos before writing any AI code.",
    playlistUrl: "https://www.youtube.com/playlist?list=PLUqOqHuQynYk",
    playlistLabel: "Open AI Fundamentals Playlist (13 videos)",
    conceptHtml: `<p><b>Hinglish:</b> Interview mein sabse zyada yahi poochte hain — Tokens, Embeddings, Vector DB, RAG, Attention (Q/K/V), Temperature &amp; Hallucinations.</p>`,
    items: [
      { id: "ai-f1", title: "Lec 1-3: How LLMs Work, Tokens & Embeddings", note: "What tokens & cosine similarity mean" },
      { id: "ai-f2", title: "Lec 4-5: Vector Databases & What is RAG?", note: "Giving LLMs your private docs/data" },
      { id: "ai-f3", title: "Lec 6-9: Transformers, Q/K/V Self-Attention & Context Windows", note: "Why long contexts get slow" },
      { id: "ai-f4", title: "Lec 10-13: Parameters, Fine-Tuning, Hallucinations & LangChain/LangGraph", note: "When to prompt vs RAG vs fine-tune" }
    ]
  },
  {
    id: "ai-proj1",
    title: "Part 2: Python + Ollama Agent & Tool Calling (codestorywithMIK)",
    badge: "Lec 1-12",
    prereq: "Requires: Part 1 + Python basics. Runs 100% free locally using Ollama!",
    playlistUrl: "https://www.youtube.com/playlist?list=PLGSKQmIKK2zQ",
    playlistLabel: "Open Build Real AI Projects Playlist (22 videos)",
    conceptHtml: `<p><b>Hinglish:</b> Local <b>Ollama</b> (<code>qwen3:4b</code>) pe OpenAI-style API se agent banana: conversation memory, system prompt, tool/function calling, multi-tool chaining, aur ChatGPT-style word-by-word streaming.</p>`,
    items: [
      { id: "ai-p1", title: "Lec 1-3: Roadmap, VS Code + Python + Ollama Setup & First Assistant", note: "Local LLM with OpenAI client style" },
      { id: "ai-p2", title: "Lec 4-6: Chat Loop, Conversation Memory & System Prompt", note: "Context window management" },
      { id: "ai-p3", title: "Lec 7-9: Tool Calling, Weather API Tool & Chained Multi-Tool Agents", note: "Core AI Engineer interview pattern" },
      { id: "ai-p4", title: "Lec 10-12: Debug Logging, Word-by-Word Streaming & Ctrl+C Handling", note: "Real-time CLI/API UX" }
    ]
  },
  {
    id: "ai-proj2",
    title: "Part 3: RAG from Scratch, ChromaDB, Persistent Memory & FastMCP",
    badge: "Lec 13-22",
    prereq: "Apply these inside DepPulse instead of just cloning ai-agent-ollama!",
    conceptHtml: `<p><b>Hinglish:</b> Pehle pure Python mein embeddings + cosine similarity + chunking se RAG banao, phir <b>ChromaDB</b> use karo, aur end mein apna <b>FastMCP Server &amp; Client</b> banao.</p>`,
    items: [
      { id: "ai-p5", title: "Lec 13-16: RAG from Scratch (Embeddings, Cosine Similarity, Chunking, Tool)", note: "Build vector search without magic frameworks" },
      { id: "ai-p6", title: "Lec 17-18: ChromaDB Vector Store & Persistent Save/Resume Chat Memory", note: "Production RAG basics" },
      { id: "ai-p7", title: "Lec 19-22: What is MCP? Build FastMCP Server (with RAG) + MCP Client", note: "Model Context Protocol in Python" }
    ]
  }
];

const ENCRYPTED_PERSONAL_TODO = {
  "salt": "ymEr7ZSzm8PV63JER1MXlA==",
  "iv": "J+EbmZRUODgRi0YY",
  "ct": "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"
};

const ENCRYPTED_BUILDER_TODO = {"salt":"hQYjeeB3eBW0I3JDNvJyxQ==","iv":"mdCz3yPMOiPh1c50","ct":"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"};

let unlockedPrivatePhases = null;
let unlockedBuilderData = null;
let activeBuilderTab = "deppulse";

const INTERVIEW_AND_DEADLINES = [
  {
    id: "qa-top8",
    title: "Top 8 Backend Interview Questions (Click to Check Off Practice)",
    badge: "Interview Ready",
    conceptHtml: `
      <ol>
        <li><b>401 vs 403?</b> 401 = unauthenticated (who are you?); 403 = authenticated, but forbidden (no permission).</li>
        <li><b>Revoke stateless JWT?</b> Short Access Token (15m) + DB/Redis-stored Refresh Token rotation + Redis blocklist for urgent revokes.</li>
        <li><b>Slow DB debug?</b> Run <code>EXPLAIN ANALYZE</code>, add missing B-Tree indexes, replace N+1 loops with <code>JOIN</code>, cache hot reads in Redis.</li>
        <li><b>Why bcrypt over SHA-256?</b> SHA-256 is too fast on GPUs; bcrypt/argon2 are intentionally slow + salted.</li>
        <li><b>Prevent double seat/ticket booking at 10k req/s?</b> DB transaction + <code>SELECT ... FOR UPDATE</code> or atomic conditional <code>UPDATE ... WHERE booked = false</code>.</li>
        <li><b>Cache invalidation?</b> Delete/update Redis key (<code>DEL key</code>) when Postgres updates, plus set TTL.</li>
        <li><b>Multi-core Node.js?</b> Run one process per core via PM2 / <code>cluster</code> behind Nginx, or Worker Threads for CPU tasks.</li>
        <li><b>React useEffect infinite loop?</b> Calling <code>setState</code> inside <code>useEffect</code> when that state (or an unstable object) is in the dependency array.</li>
      </ol>`,
    items: [
      { id: "qa-1", title: "Practice explaining 401 vs 403 & JWT Refresh Rotation out loud" },
      { id: "qa-2", title: "Practice explaining SQL Injection ($1), N+1 (JOIN), & Indexes (EXPLAIN ANALYZE)" },
      { id: "qa-3", title: "Practice explaining IDOR + SSRF fixes from your resume" },
      { id: "qa-4", title: "Practice 2-min pitch for your OpenSSF PRs (darnit, gittuf/visualizer, wg-bear)" }
    ]
  }
];

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let checkedState = loadState();
const THEME_KEY = "priyanka_prep_theme_v2";
const PINNED_KEY = "priyanka_prep_pinned_v1";
let hideDone = false;

function loadPinned() {
  try {
    return JSON.parse(localStorage.getItem(PINNED_KEY) || "[]");
  } catch {
    return [];
  }
}
let pinnedIds = loadPinned();

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}

const DAILY_ROUTINE_KEY = "priyanka_prep_daily_v1";

const DAILY_ROUTINE_ITEMS = [
  { id: "dr-1", title: "DSA + CP: Solve 2 LeetCode (C++) + 1 Codeforces problem", note: "Keep daily streak alive before anything else" },
  { id: "dr-2", title: "OpenSSF / GitHub: Check PR reviews, comments & new issues (darnit, gittuf, wg-bear)", note: "Reply calmly & push fixes cleanly with DCO (-s)" },
  { id: "dr-3", title: "X / Twitter (@Kepvion): Check trending + post & 5-10 smart replies", note: "No external links in main tweet; put links in reply" },
  { id: "dr-4", title: "LinkedIn (P Jaiswal): Check notifications/applications & engage on 3-5 posts", note: "Track recruiter views & reply to comments" },
  { id: "dr-5", title: "Instagram (@justwithpri): Check scheduled reels & reply to comments", note: "Keep scheduled queue stocked with captions + 5 tags" }
];

const DAILY_LEARNING_DAYS = [
  {
    id: "day-1",
    day: 1,
    title: "Day 1: C++ STL + Two Pointers + REST/Express Basics",
    badge: "Unlocked",
    items: [
      { id: "d1-1", title: "DSA: Time/Space Complexity + C++ STL (vector, unordered_map, set, priority_queue)", note: "Master 10^8 ops/sec rule & lower_bound/upper_bound" },
      { id: "d1-2", title: "Code: Solve 2 Two-Pointer / Array problems in C++", note: "e.g., Two Sum II, Container With Most Water" },
      { id: "d1-3", title: "Backend: HTTP status codes (401 vs 403, 429) + Express REST middleware", note: "Understand req/res lifecycle & input validation" },
      { id: "d1-4", title: "Build: Init project repo & clean README with architecture diagram", note: "Set up TypeScript + ESLint + .env.example" }
    ]
  },
  {
    id: "day-2",
    day: 2,
    title: "Day 2: Sliding Window + Binary Search + PostgreSQL & SQLi",
    badge: "Gate: Day 1",
    items: [
      { id: "d2-1", title: "DSA: Sliding Window (fixed + variable) + Binary Search on Answer", note: "Master template for monotonic predicate checks" },
      { id: "d2-2", title: "Code: Solve 2 Sliding Window + 1 Binary Search problem in C++", note: "e.g., Longest Substring Without Repeating Characters, Koko Eating Bananas" },
      { id: "d2-3", title: "DB: PostgreSQL JOINs, B-Tree indexes, EXPLAIN ANALYZE & N+1 fix", note: "Always use parameterized queries ($1) to prevent SQLi" },
      { id: "d2-4", title: "Build: Connect Postgres + Redis cache-aside (TTL + DEL on write)", note: "Measure before/after query latency" }
    ]
  },
  {
    id: "day-3",
    day: 3,
    title: "Day 3: Prefix Sum/Hashing + Stacks + Auth (JWT + bcrypt + RBAC)",
    badge: "Gate: Day 2",
    items: [
      { id: "d3-1", title: "DSA: Prefix Sum + HashMap patterns + Monotonic Stack", note: "Subarray Sum Equals K, Next Greater Element" },
      { id: "d3-2", title: "Code: Solve 2 Stack/HashMap problems in C++", note: "Valid Parentheses, Daily Temperatures" },
      { id: "d3-3", title: "Auth: Short-lived JWT Access (15m) + DB/Redis Refresh Rotation + bcrypt", note: "Know why SHA-256 is unsafe for passwords" },
      { id: "d3-4", title: "Build: Implement Auth + RBAC middleware + rate limiting", note: "Test 401 vs 403 responses" }
    ]
  },
  {
    id: "day-4",
    day: 4,
    title: "Day 4: Linked Lists + Recursion/Backtracking + BullMQ & SSE",
    badge: "Gate: Day 3",
    items: [
      { id: "d4-1", title: "DSA: Fast/Slow pointers + Reverse Linked List + Backtracking tree", note: "Subsets, Permutations, Combination Sum" },
      { id: "d4-2", title: "Code: Solve 2 Linked List / Backtracking problems in C++", note: "Cycle Detection, LRU Cache design" },
      { id: "d4-3", title: "Async: BullMQ + Redis worker queues + Server-Sent Events (SSE)", note: "Stream live job progress to frontend without polling" },
      { id: "d4-4", title: "Build: Wire async scan worker + SSE endpoint", note: "Verify reconnect & error handling" }
    ]
  },
  {
    id: "day-5",
    day: 5,
    title: "Day 5: Trees (DFS/BFS/BST) + Docker & Multi-Stage Builds",
    badge: "Gate: Day 4",
    items: [
      { id: "d5-1", title: "DSA: Binary Tree DFS (pre/in/post), BFS level-order, LCA & BST", note: "Height, diameter, validate BST" },
      { id: "d5-2", title: "Code: Solve 3 Tree problems in C++", note: "Level Order, LCA, Max Path Sum" },
      { id: "d5-3", title: "DevOps: Dockerfile multi-stage builds + docker-compose (App + Postgres + Redis)", note: "Keep images slim and non-root" },
      { id: "d5-4", title: "Build: Dockerize full stack locally with healthchecks", note: "Verify one-command startup" }
    ]
  },
  {
    id: "day-6",
    day: 6,
    title: "Day 6: Graphs Part 1 (BFS/DFS/Topo) + React/TS/Tailwind UI",
    badge: "Gate: Day 5",
    items: [
      { id: "d6-1", title: "DSA: Graph representations + BFS/DFS + Cycle detection + Kahn's Topo Sort", note: "Course Schedule I & II, Number of Islands" },
      { id: "d6-2", title: "Code: Solve 3 Graph traversal/Topo problems in C++", note: "Rotting Oranges, Course Schedule II" },
      { id: "d6-3", title: "Frontend: React + TypeScript state patterns, useEffect pitfalls & Tailwind", note: "Avoid infinite re-render dependency bugs" },
      { id: "d6-4", title: "Build: Build clean light/paper dashboard UI with hover previews", note: "Responsive + fast + accessible" }
    ]
  },
  {
    id: "day-7",
    day: 7,
    title: "Day 7: Graphs Part 2 (Dijkstra/DSU) + AppSec (IDOR, SSRF, Concurrency)",
    badge: "Gate: Day 6",
    items: [
      { id: "d7-1", title: "DSA: Dijkstra (min-heap) + Disjoint Set Union (Path Compression + Rank)", note: "Network Delay Time, Redundant Connection" },
      { id: "d7-2", title: "Code: Solve 2 Shortest Path / DSU problems in C++", note: "Cheapest Flights Within K Stops, Accounts Merge" },
      { id: "d7-3", title: "AppSec: Prevent IDOR (ownership check), SSRF (IP blocklist/DNS check), double-booking (SELECT FOR UPDATE)", note: "Practice 2-min pitch on RelayGuard + OpenSSF PRs" }
    ]
  },
  {
    id: "day-8",
    day: 8,
    title: "Day 8: Dynamic Programming Part 1 (1D/2D) + Next.js App Router",
    badge: "Gate: Day 7",
    items: [
      { id: "d8-1", title: "DSA: Memoization -> Tabulation -> Space Optimization (1D & Grid DP)", note: "Climbing Stairs, House Robber, Unique Paths" },
      { id: "d8-2", title: "Code: Solve 3 1D/Grid DP problems in C++", note: "Coin Change, Minimum Path Sum" },
      { id: "d8-3", title: "Next.js: App Router Server vs Client Components + SSR + Metadata", note: "Understand hydration & SEO/OG images" }
    ]
  },
  {
    id: "day-9",
    day: 9,
    title: "Day 9: Dynamic Programming Part 2 + AI SDK & Structured Outputs",
    badge: "Gate: Day 8",
    items: [
      { id: "d9-1", title: "DSA: 0/1 Knapsack, LCS, Edit Distance & LIS (Binary Search O(N log N))", note: "Partition Equal Subset Sum, Longest Common Subsequence" },
      { id: "d9-2", title: "Code: Solve 2 Subsequence/Knapsack DP problems in C++", note: "Target Sum, Longest Increasing Subsequence" },
      { id: "d9-3", title: "AI Eng: LLM API structured JSON schema output + streaming + prompt-injection defense", note: "Summarize scan findings safely in plain English" }
    ]
  },
  {
    id: "day-10",
    day: 10,
    title: "Day 10: Heaps + Tries + RAG & Embeddings",
    badge: "Gate: Day 9",
    items: [
      { id: "d10-1", title: "DSA: Top-K / Two-Heaps Median + Trie (Prefix Tree)", note: "Top K Frequent Elements, Implement Trie" },
      { id: "d10-2", title: "Code: Solve 2 Heap/Trie problems in C++", note: "Merge K Sorted Lists, Word Search II" },
      { id: "d10-3", title: "AI Eng: Chunking, embeddings, cosine similarity & citation-grounded RAG", note: "Compare pgvector vs managed File Search" }
    ]
  },
  {
    id: "day-11",
    day: 11,
    title: "Day 11: Greedy + Intervals + Bit Manipulation + Full-Stack Deploy",
    badge: "Gate: Day 10",
    items: [
      { id: "d11-1", title: "DSA: Merge Intervals, Jump Game, Gas Station + XOR Bit tricks", note: "Single Number, Counting Bits" },
      { id: "d11-2", title: "Code: Solve 2 Interval/Greedy + 1 Bit problem in C++", note: "Non-overlapping Intervals, Insert Interval" },
      { id: "d11-3", title: "Ship: Deploy full-stack app + verify live URL, logs & latency metrics", note: "Record exact metrics (e.g. Redis cache speedup)" }
    ]
  },
  {
    id: "day-12",
    day: 12,
    title: "Day 12: CP Range Queries + Demo Videos & Security Polish",
    badge: "Gate: Day 11",
    items: [
      { id: "d12-1", title: "CP: Segment Tree / Fenwick Tree basics + Codeforces 1200-1400 practice", note: "Range sum/min queries in O(log N)" },
      { id: "d12-2", title: "Demo: Record 60s screen-recording videos for top projects", note: "Show problem -> live demo -> stack -> metric" },
      { id: "d12-3", title: "README: Add hero banner + 1-command/live-demo instructions", note: "Make every repo clickable for X & LinkedIn" }
    ]
  },
  {
    id: "day-13",
    day: 13,
    title: "Day 13: Light/Paper Portfolio + GitHub Sponsors + Profile Sync",
    badge: "Gate: Day 12",
    items: [
      { id: "d13-1", title: "Portfolio: Clean light/paper layout with project hover previews & case studies", note: "Feature Google/Flipkart disclosures + OpenSSF PRs + Live Apps" },
      { id: "d13-2", title: "GitHub: Enable GitHub Sponsors + add .github/FUNDING.yml to repos", note: "Verify bio, pinned repos & READMEs" },
      { id: "d13-3", title: "LinkedIn: Add Education, formal Projects & Skills sections", note: "Keep headline & Featured links crisp" }
    ]
  },
  {
    id: "day-14",
    day: 14,
    title: "Day 14: Mock Interview + Top 8 Backend Q&A + Launch Post",
    badge: "Gate: Day 13",
    items: [
      { id: "d14-1", title: "DSA Timed Mock: Solve 1 Easy + 2 Mediums in 60 mins (C++)", note: "Think out loud & test edge cases" },
      { id: "d14-2", title: "Backend Mock: Answer all Top 8 Backend Interview Q&As out loud", note: "401/403, JWT, EXPLAIN ANALYZE, bcrypt, double-booking, Redis, PM2, useEffect" },
      { id: "d14-3", title: "Launch: Post demo video on X & LinkedIn (links in reply/comment) + apply to 5 target roles", note: "Share real metrics & lessons learned" }
    ]
  }
];

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadDailyRoutine() {
  try {
    const raw = JSON.parse(localStorage.getItem(DAILY_ROUTINE_KEY) || "{}");
    const today = getTodayKey();
    if (raw.date !== today) {
      return { date: today, checked: {}, streakDates: Array.isArray(raw.streakDates) ? raw.streakDates : [] };
    }
    return { date: today, checked: raw.checked || {}, streakDates: Array.isArray(raw.streakDates) ? raw.streakDates : [] };
  } catch {
    return { date: getTodayKey(), checked: {}, streakDates: [] };
  }
}

function saveDailyRoutine(state) {
  localStorage.setItem(DAILY_ROUTINE_KEY, JSON.stringify(state));
}

function updateProgress() {
  const allItems = [...DAILY_LEARNING_DAYS, ...DSA_PHASES, ...FULLSTACK_PHASES, ...AI_ENGINEER_PHASES, ...INTERVIEW_AND_DEADLINES]
    .flatMap((p) => p.items);
  const doneCount = allItems.filter((item) => checkedState[item.id]).length;
  const total = allItems.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  document.getElementById("progress-label").textContent = `${doneCount} / ${total} completed`;
  document.getElementById("progress-pct").textContent = `${pct}%`;
  document.getElementById("progress-fill").style.width = `${pct}%`;

  const xp = doneCount * 10;
  const lvl = Math.floor(xp / 100) + 1;
  document.getElementById("xp-badge").textContent = `${xp} XP · Lv ${lvl}`;
}

function renderPinnedFocus() {
  const box = document.getElementById("pinned-focus");
  const pool = [...DAILY_LEARNING_DAYS, ...DSA_PHASES, ...FULLSTACK_PHASES, ...AI_ENGINEER_PHASES, ...INTERVIEW_AND_DEADLINES];
  if (unlockedPrivatePhases) pool.push(...unlockedPrivatePhases);
  if (unlockedBuilderData) {
    Object.values(unlockedBuilderData).forEach((arr) => pool.push(...arr));
  }
  const allById = new Map(pool.flatMap((p) => p.items).map((i) => [i.id, i]));
  const items = pinnedIds.map((id) => allById.get(id)).filter(Boolean);
  if (items.length === 0) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  box.classList.remove("hidden");
  box.innerHTML = `<div class="pinned-head"><h3>🎯 Right Now Focus (${items.length}/3)</h3><button id="clear-pins" class="btn-mini" type="button">Clear</button></div>`;
  const ul = document.createElement("ul");
  ul.className = "item-list";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = `item${checkedState[item.id] ? " done" : ""}`;
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = Boolean(checkedState[item.id]);
    cb.addEventListener("change", () => {
      checkedState[item.id] = cb.checked;
      saveState(checkedState);
      if (cb.checked) showToast("+10 XP! Nice focus 🔥");
      renderAll(document.getElementById("search-input").value);
    });
    const body = document.createElement("div");
    body.className = "item-body";
    body.innerHTML = `<div class="item-title">${item.title}</div>`;
    const unpin = document.createElement("button");
    unpin.className = "pin-btn pinned";
    unpin.type = "button";
    unpin.textContent = "✕";
    unpin.addEventListener("click", () => {
      pinnedIds = pinnedIds.filter((x) => x !== item.id);
      localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedIds));
      renderAll(document.getElementById("search-input").value);
    });
    li.append(cb, body, unpin);
    ul.appendChild(li);
  });
  box.appendChild(ul);
  document.getElementById("clear-pins").addEventListener("click", () => {
    pinnedIds = [];
    localStorage.setItem(PINNED_KEY, "[]");
    renderAll(document.getElementById("search-input").value);
  });
}

function renderPhases(containerId, phases, query = "") {
  const root = document.getElementById(containerId);
  root.innerHTML = "";
  const q = query.trim().toLowerCase();

  phases.forEach((phase) => {
    const matchingItems = phase.items.filter((item) => {
      if (hideDone && checkedState[item.id]) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q)) ||
        phase.title.toLowerCase().includes(q)
      );
    });
    if (matchingItems.length === 0) return;

    const card = document.createElement("article");
    card.className = "phase-card";

    const doneInPhase = phase.items.filter((i) => checkedState[i.id]).length;
    const phasePct = phase.items.length ? Math.round((doneInPhase / phase.items.length) * 100) : 0;

    let html = `
      <div class="phase-head">
        <h2 class="phase-title">${phase.title}</h2>
        <span class="badge">${doneInPhase}/${phase.items.length} &middot; ${phase.badge}</span>
      </div>
      <div class="phase-mini-bar"><div class="phase-mini-fill" style="width:${phasePct}%"></div></div>
    `;
    if (phase.prereq) html += `<p class="prereq">${phase.prereq}</p>`;
    if (phase.playlistUrl) {
      html += `<a class="playlist-link" href="${phase.playlistUrl}" target="_blank" rel="noopener noreferrer">${phase.playlistLabel} &rarr;</a>`;
    }
    if (phase.conceptHtml) {
      html += `<details class="concept-box"><summary>Concept &amp; Notes (Hinglish + Demo)</summary>${phase.conceptHtml}</details>`;
    }
    card.innerHTML = html;

    const ul = document.createElement("ul");
    ul.className = "item-list";

    matchingItems.forEach((item) => {
      const li = document.createElement("li");
      li.className = `item${checkedState[item.id] ? " done" : ""}`;

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(checkedState[item.id]);
      cb.addEventListener("change", () => {
        checkedState[item.id] = cb.checked;
        saveState(checkedState);
        if (cb.checked) showToast("+10 XP! Keep going 🚀");
        renderAll(document.getElementById("search-input").value);
      });

      const body = document.createElement("div");
      body.className = "item-body";

      const title = document.createElement("div");
      title.className = "item-title";
      title.textContent = item.title;
      if (item.url) {
        const a = document.createElement("a");
        a.className = "item-link";
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "[Open]";
        title.appendChild(a);
      }
      body.appendChild(title);

      if (item.note) {
        const note = document.createElement("div");
        note.className = "item-note";
        note.textContent = item.note;
        body.appendChild(note);
      }

      if (item.learnHtml) {
        const det = document.createElement("details");
        det.className = "item-learn";
        det.innerHTML = `<summary>Learn Concept &amp; C++ Code</summary>${item.learnHtml}`;
        body.appendChild(det);
      }

      const isPinned = pinnedIds.includes(item.id);
      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = `pin-btn${isPinned ? " pinned" : ""}`;
      pinBtn.title = isPinned ? "Unpin from Focus" : "Pin to Right Now Focus (max 3)";
      pinBtn.textContent = "🎯";
      pinBtn.addEventListener("click", () => {
        if (pinnedIds.includes(item.id)) {
          pinnedIds = pinnedIds.filter((x) => x !== item.id);
        } else {
          if (pinnedIds.length >= 3) {
            showToast("Max 3 focus tasks! Unpin one first.");
            return;
          }
          pinnedIds = [...pinnedIds, item.id];
          showToast("Pinned to Right Now Focus 🎯");
        }
        localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedIds));
        renderAll(document.getElementById("search-input").value);
      });

      li.appendChild(cb);
      li.appendChild(body);
      li.appendChild(pinBtn);
      ul.appendChild(li);
    });

    card.appendChild(ul);
    root.appendChild(card);
  });
}

function renderDailyPlan(query = "") {
  const root = document.getElementById("tab-daily");
  if (!root) return;
  root.innerHTML = "";
  const q = query.trim().toLowerCase();

  // 1. Daily Routine Card (resets automatically every day)
  const routineState = loadDailyRoutine();
  const routineDone = DAILY_ROUTINE_ITEMS.filter((i) => routineState.checked[i.id]).length;
  const routinePct = Math.round((routineDone / DAILY_ROUTINE_ITEMS.length) * 100);
  const streakCount = routineState.streakDates.length;

  const matchingRoutine = DAILY_ROUTINE_ITEMS.filter((item) => {
    if (hideDone && routineState.checked[item.id]) return false;
    if (!q) return true;
    return item.title.toLowerCase().includes(q) || (item.note && item.note.toLowerCase().includes(q)) || "daily routine".includes(q);
  });

  if (matchingRoutine.length > 0) {
    const rCard = document.createElement("article");
    rCard.className = "phase-card daily-routine-card";
    rCard.innerHTML = `
      <div class="phase-head">
        <h2 class="phase-title">Today's Daily Routine (${routineState.date})</h2>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="streak-pill">🔥 ${streakCount} day${streakCount === 1 ? "" : "s"} streak</span>
          <span class="badge">${routineDone}/${DAILY_ROUTINE_ITEMS.length} · Resets Daily</span>
        </div>
      </div>
      <div class="phase-mini-bar"><div class="phase-mini-fill" style="width:${routinePct}%"></div></div>
      <p class="prereq">Do these every day — checkboxes automatically reset tomorrow.</p>
    `;
    const ul = document.createElement("ul");
    ul.className = "item-list";
    matchingRoutine.forEach((item) => {
      const li = document.createElement("li");
      li.className = `item${routineState.checked[item.id] ? " done" : ""}`;
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(routineState.checked[item.id]);
      cb.addEventListener("change", () => {
        const cur = loadDailyRoutine();
        cur.checked[item.id] = cb.checked;
        const allDone = DAILY_ROUTINE_ITEMS.every((x) => cur.checked[x.id]);
        if (allDone && !cur.streakDates.includes(cur.date)) {
          cur.streakDates.push(cur.date);
          showToast("🔥 All daily habits done! Streak +1!");
        } else if (cb.checked) {
          showToast("Daily habit checked ✅");
        }
        saveDailyRoutine(cur);
        renderAll(document.getElementById("search-input").value);
      });
      const body = document.createElement("div");
      body.className = "item-body";
      body.innerHTML = `<div class="item-title">${item.title}</div>` + (item.note ? `<div class="item-note">${item.note}</div>` : "");
      li.append(cb, body);
      ul.appendChild(li);
    });
    rCard.appendChild(ul);
    root.appendChild(rCard);
  }

  // 2. Sequential Gated Days (Day 1 -> Day 14)
  DAILY_LEARNING_DAYS.forEach((dayObj, idx) => {
    const prevDay = idx > 0 ? DAILY_LEARNING_DAYS[idx - 1] : null;
    const prevDone = prevDay ? prevDay.items.filter((i) => checkedState[i.id]).length : 0;
    const isUnlocked = !prevDay || prevDone === prevDay.items.length;

    const doneInDay = dayObj.items.filter((i) => checkedState[i.id]).length;
    const isCompleted = doneInDay === dayObj.items.length;
    const dayPct = Math.round((doneInDay / dayObj.items.length) * 100);

    const matchingItems = dayObj.items.filter((item) => {
      if (hideDone && checkedState[item.id]) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || (item.note && item.note.toLowerCase().includes(q)) || dayObj.title.toLowerCase().includes(q);
    });
    if (matchingItems.length === 0) return;

    const card = document.createElement("article");
    card.className = `phase-card day-card${isUnlocked ? "" : " locked"}${isCompleted ? " completed-day" : ""}`;

    const statusBadge = isCompleted ? "✅ Completed" : isUnlocked ? "🔓 Unlocked" : `🔒 Locked`;
    let html = `
      <div class="phase-head">
        <h2 class="phase-title">${dayObj.title}</h2>
        <span class="badge">${doneInDay}/${dayObj.items.length} &middot; ${statusBadge}</span>
      </div>
      <div class="phase-mini-bar"><div class="phase-mini-fill" style="width:${dayPct}%"></div></div>
    `;
    if (!isUnlocked && prevDay) {
      html += `<div class="day-lock-banner">🔒 Complete Day ${prevDay.day} (${prevDone}/${prevDay.items.length} done) to unlock Day ${dayObj.day}</div>`;
    }
    card.innerHTML = html;

    const ul = document.createElement("ul");
    ul.className = "item-list";
    matchingItems.forEach((item) => {
      const li = document.createElement("li");
      li.className = `item${checkedState[item.id] ? " done" : ""}`;
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(checkedState[item.id]);
      cb.disabled = !isUnlocked;
      cb.addEventListener("change", () => {
        if (!isUnlocked) return;
        checkedState[item.id] = cb.checked;
        saveState(checkedState);
        const nowComplete = dayObj.items.every((x) => checkedState[x.id]);
        if (cb.checked && nowComplete && idx + 1 < DAILY_LEARNING_DAYS.length) {
          showToast(`🎉 Day ${dayObj.day} complete! Day ${dayObj.day + 1} unlocked!`);
        } else if (cb.checked) {
          showToast("+10 XP! Keep going 🚀");
        }
        renderAll(document.getElementById("search-input").value);
      });

      const body = document.createElement("div");
      body.className = "item-body";
      body.innerHTML = `<div class="item-title">${item.title}</div>` + (item.note ? `<div class="item-note">${item.note}</div>` : "");

      const isPinned = pinnedIds.includes(item.id);
      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = `pin-btn${isPinned ? " pinned" : ""}`;
      pinBtn.title = isPinned ? "Unpin from Focus" : "Pin to Right Now Focus (max 3)";
      pinBtn.textContent = "🎯";
      pinBtn.disabled = !isUnlocked;
      pinBtn.addEventListener("click", () => {
        if (pinnedIds.includes(item.id)) {
          pinnedIds = pinnedIds.filter((x) => x !== item.id);
        } else {
          if (pinnedIds.length >= 3) {
            showToast("Max 3 focus tasks! Unpin one first.");
            return;
          }
          pinnedIds = [...pinnedIds, item.id];
          showToast("Pinned to Right Now Focus 🎯");
        }
        localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedIds));
        renderAll(document.getElementById("search-input").value);
      });

      li.append(cb, body, pinBtn);
      ul.appendChild(li);
    });

    card.appendChild(ul);
    root.appendChild(card);
  });
}

function renderAll(query = "") {
  renderPinnedFocus();
  renderDailyPlan(query);
  renderPhases("tab-dsa", DSA_PHASES, query);
  renderPhases("tab-fullstack", FULLSTACK_PHASES, query);
  renderPhases("tab-ai", AI_ENGINEER_PHASES, query);
  renderPhases("tab-interview", INTERVIEW_AND_DEADLINES, query);
  if (unlockedPrivatePhases) {
    renderPhases("tab-private", unlockedPrivatePhases, query);
  } else if (unlockedBuilderData) {
    const privRoot = document.getElementById("tab-private");
    privRoot.innerHTML = "";
    const bar = document.createElement("div");
    bar.className = "subtabs";
    [["deppulse", "DepPulse"], ["ssrflab", "SSRF-Lab"], ["portfolio", "Portfolio"]].forEach(([key, label]) => {
      const b = document.createElement("button");
      b.className = "subtab" + (activeBuilderTab === key ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", () => {
        activeBuilderTab = key;
        renderAll(document.getElementById("search-input").value);
      });
      bar.appendChild(b);
    });
    const listWrap = document.createElement("div");
    listWrap.id = "builder-list-wrap";
    privRoot.appendChild(bar);
    privRoot.appendChild(listWrap);
    renderPhases("builder-list-wrap", unlockedBuilderData[activeBuilderTab], query);
  } else {
    document.getElementById("tab-private").innerHTML = "";
  }
  updateProgress();
}

function b64ToBytes(b64) {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

async function decryptPayload(blob, pin) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]);
  const aesKey = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: b64ToBytes(blob.salt), iterations: 100000, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plainBuf = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64ToBytes(blob.iv) },
    aesKey,
    b64ToBytes(blob.ct)
  );
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

const pinModal = document.getElementById("pin-modal");
const pinInput = document.getElementById("pin-input");
const pinError = document.getElementById("pin-error");
const vaultBtn = document.getElementById("vault-btn");

vaultBtn.addEventListener("click", () => {
  if (unlockedPrivatePhases || unlockedBuilderData) {
    unlockedPrivatePhases = null;
    unlockedBuilderData = null;
    vaultBtn.textContent = "🔒";
    document.querySelector('.tab[data-tab="dsa"]').click();
    renderAll(document.getElementById("search-input").value);
    return;
  }
  pinInput.value = "";
  pinError.textContent = "";
  pinModal.classList.remove("hidden");
  pinInput.focus();
});

document.getElementById("pin-cancel").addEventListener("click", () => {
  pinModal.classList.add("hidden");
});

async function tryUnlock() {
  const pin = pinInput.value.trim();
  unlockedPrivatePhases = null;
  unlockedBuilderData = null;
  try {
    unlockedPrivatePhases = await decryptPayload(ENCRYPTED_PERSONAL_TODO, pin);
  } catch {
    try {
      unlockedBuilderData = await decryptPayload(ENCRYPTED_BUILDER_TODO, pin);
    } catch {
      pinError.textContent = "Incorrect PIN";
      return;
    }
  }
  pinModal.classList.add("hidden");
  vaultBtn.textContent = "🔓 Lock";
  document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  document.getElementById("tab-private").classList.add("active");
  renderAll(document.getElementById("search-input").value);
}

document.getElementById("pin-unlock").addEventListener("click", tryUnlock);
pinInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") tryUnlock();
});

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  renderAll(e.target.value);
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Reset all checkboxes?")) return;
  checkedState = {};
  saveState(checkedState);
  renderAll(document.getElementById("search-input").value);
});

// Theme switcher
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  document.querySelectorAll(".theme-dot").forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === theme);
  });
}
applyTheme(localStorage.getItem(THEME_KEY) || "notion");
document.querySelectorAll(".theme-dot").forEach((b) => {
  b.addEventListener("click", () => applyTheme(b.dataset.theme));
});

// Hide Done toggle
const hideDoneBtn = document.getElementById("hide-done-btn");
hideDoneBtn.addEventListener("click", () => {
  hideDone = !hideDone;
  hideDoneBtn.classList.toggle("active-toggle", hideDone);
  hideDoneBtn.textContent = hideDone ? "Show All" : "Hide Done";
  renderAll(document.getElementById("search-input").value);
});

// Pomodoro Focus Timer
const PRESETS = [
  { label: "25m", mode: "FOCUS", secs: 25 * 60 },
  { label: "50m", mode: "DEEP", secs: 50 * 60 },
  { label: "5m", mode: "BREAK", secs: 5 * 60 },
];
let presetIdx = 0;
let remainingSecs = PRESETS[0].secs;
let timerInterval = null;

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {}
}

function updateTimerUI() {
  const m = String(Math.floor(remainingSecs / 60)).padStart(2, "0");
  const s = String(remainingSecs % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `${m}:${s}`;
  document.getElementById("timer-mode").textContent = PRESETS[presetIdx].mode;
  document.getElementById("timer-preset").textContent = PRESETS[presetIdx].label;
  document.getElementById("timer-toggle").textContent = timerInterval ? "Pause" : "Start";
}

document.getElementById("timer-toggle").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  } else {
    timerInterval = setInterval(() => {
      if (remainingSecs > 0) {
        remainingSecs -= 1;
        updateTimerUI();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        playChime();
        showToast(`${PRESETS[presetIdx].mode} session complete! 🎉`);
        updateTimerUI();
      }
    }, 1000);
  }
  updateTimerUI();
});

document.getElementById("timer-preset").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  presetIdx = (presetIdx + 1) % PRESETS.length;
  remainingSecs = PRESETS[presetIdx].secs;
  updateTimerUI();
});

document.getElementById("timer-reset").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  remainingSecs = PRESETS[presetIdx].secs;
  updateTimerUI();
});

updateTimerUI();
renderAll();
