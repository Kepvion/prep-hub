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
  },
  {
    id: "fs-bughunt",
    title: "Bonus Track: Bug Hunting Starter — PortSwigger (2–3 hrs/week)",
    badge: "Free Labs → First VDP",
    prereq: "Pair with Week 3 + SSRF-Lab! Don't chase live paid bounties yet — build valid methodology first.",
    conceptHtml: `
      <p><b>Hinglish:</b> Live Bugcrowd/HackerOne pe seedha mat koodna (duplicates &amp; 0 payout se burnout hoga). Pehle <b>PortSwigger</b> ke sirf <b>3 High-ROI topics</b> (IDOR, SSRF, XSS) karo, phir <b>Hacktivity</b> ke real reports padho aur ek quiet <b>VDP</b> pe pehla valid report file karo.</p>`,
    items: [
      { id: "bh-1", title: "Track 1: Access Control & IDOR (PortSwigger Labs)", url: "https://portswigger.net/web-security/access-control", note: "Horizontal/vertical privilege escalation & ownership checks" },
      { id: "bh-2", title: "Track 2: SSRF — Server-Side Request Forgery (PortSwigger Labs)", url: "https://portswigger.net/web-security/ssrf", note: "Pairs directly with your 6-day SSRF-Lab project!" },
      { id: "bh-3", title: "Track 3: XSS — Cross-Site Scripting (PortSwigger Labs)", url: "https://portswigger.net/web-security/cross-site-scripting", note: "Reflected, Stored & DOM XSS (pairs with DOMPurify in InsightDocs)" },
      { id: "bh-4", title: "Read 10 Real Disclosed Reports (HackerOne Hacktivity)", url: "https://hackerone.com/hacktivity/overview", note: "Notice PoC structure, root cause & why triagers accepted it" },
      { id: "bh-5", title: "Submit Your First Valid Report on a VDP (Non-Crowded)", url: "https://bugcrowd.com/engagements?category=vdp", note: "Build methodology + valid ratio before paid bounty programs" }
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

const ENCRYPTED_BUILDER_TODO = {"salt":"6EKshmM8F6wK0BChGKCQzQ==","iv":"skqcKoYgky56nc3N","ct":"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"};

let unlockedPrivatePhases = null;
let unlockedBuilderData = null;
let activeBuilderTab = "deppulse";

const ROADMAP_2027_PHASES = [
  {
    id: "rm-projects",
    title: "Your 4 DIY Projects (Build Every Line Yourself)",
    badge: "33 Build Days",
    prereq: "3 full-stack/security projects live in the Project Builder Vault (🔒); AI Agent lives here + AI Engineer tab.",
    items: [
      { id: "rm-p1", title: "DepPulse (10 days) — Full-Stack Supply-Chain Security", note: "Express/TS → OSV + Scorecard → Postgres/Docker → Redis → BullMQ + SSE → AI summary → React UI → 60s demo" },
      { id: "rm-p2", title: "SSRF-Lab (6 days) — AppSec & Bug Hunting Lab", note: "Vulnerable fetch → DNS IP-blocklist → redirect hop checks → React split-screen → bypass tests → 45s demo" },
      { id: "rm-p3", title: "Portfolio (6 days) — Personal Developer Site", note: "Light/paper design → hero/proof strip → hover projects → OpenSSF case studies → deploy + OG + Sponsors" },
      { id: "rm-p4", title: "AI Agent — Python + Ollama (11 days)", url: "./AI-AGENT-ROADMAP.md", note: "qwen3:4b local agent → Tool Calling → RAG from scratch → ChromaDB → FastMCP Server & Client" }
    ]
  },
  {
    id: "rm-jan",
    title: "Jan 2027 — Immediate Deadlines & Travel-Safe Start",
    badge: "High Priority",
    items: [
      { id: "rm-d1", title: "Jan 1–4: Keep 3 Core Streaks Alive (LC Daily + 1 GitHub Commit + 2027 Binder)", note: "Biweekly #199 on Sat Jan 2 at 8:00 PM IST · Train to college Jan 3–4" },
      { id: "rm-d2", title: "Jan 5, 2027: Physical Registration + Submit Codess Cafe Mentorship Cohort", note: "⚠️ Hard deadline Jan 5! Check FFE Assessment email & OpenSSF darnit PRs (#1460, #1461, #1443)" },
      { id: "rm-d3", title: "Jan 6–27: Watch CNCF LFX 2027 Term 1 Projects Drop", note: "Pick 1–2 orgs early & read maintainer review comments" },
      { id: "rm-d4", title: "Jan 20, 2027: GHCI 2027 Day 1 (Bangalore, if attending)", note: "Optional conference pass" },
      { id: "rm-d5", title: "Jan 21, 2027: CERN Summer Student Programme 2027 Deadline", note: "⚠️ Submit application cleanly before deadline!" }
    ]
  },
  {
    id: "rm-feb-may",
    title: "Feb – May 2027 — Paid Open Source & Bug Hunting Launch",
    badge: "Mentorships + AppSec",
    items: [
      { id: "rm-d6", title: "Feb 3–16, 2027: CNCF LFX Term 1 — Submit Applications", note: "Focus on clean contributions + focused proposals" },
      { id: "rm-d7", title: "Early Feb 2027: Summer of Bitcoin + Outreachy May 2027 Initial App", note: "Outreachy window is only ~1 week!" },
      { id: "rm-d8", title: "Feb 18 – Mar 14, 2027: GSoC 2027 Orgs Drop → Start Targeted PRs", note: "Submit final GSoC proposals Mar 15–30, 2027" },
      { id: "rm-d9", title: "Feb–Mar (2–3 hrs/week): Start PortSwigger Bug Hunting Starter", note: "IDOR → SSRF (with SSRF-Lab) → XSS → Hacktivity → 1st VDP report" },
      { id: "rm-d10", title: "Mar/Apr – ~May 10, 2027: C4GT DMP 2027 Projects & Application", note: "Review projects early & prepare proposal" }
    ]
  }
];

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
  { id: "dr-5", title: "Instagram (@justwithpri): Check scheduled reels & reply to comments", note: "Keep scheduled queue stocked with captions + 5 tags" },
  { id: "dr-6", title: "2027 Binder: Fill Sleep, Expenses, LC, Memories & today's To-Do ticks", note: "Takes 1 minute before sleeping" }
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
  const allItems = [...DAILY_LEARNING_DAYS, ...DSA_PHASES, ...FULLSTACK_PHASES, ...AI_ENGINEER_PHASES, ...ROADMAP_2027_PHASES, ...INTERVIEW_AND_DEADLINES]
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
  const pool = [...DAILY_LEARNING_DAYS, ...DSA_PHASES, ...FULLSTACK_PHASES, ...AI_ENGINEER_PHASES, ...ROADMAP_2027_PHASES, ...INTERVIEW_AND_DEADLINES];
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

function renderGatedDays(containerId, days, query = "") {
  const root = document.getElementById(containerId);
  if (!root) return;
  root.innerHTML = "";
  const q = query.trim().toLowerCase();

  days.forEach((dayObj, idx) => {
    const prevDay = idx > 0 ? days[idx - 1] : null;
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

    const statusBadge = isCompleted ? "✅ Completed" : isUnlocked ? "🔓 Unlocked" : "🔒 Locked";
    let html = `
      <div class="phase-head">
        <h2 class="phase-title">${dayObj.title}</h2>
        <span class="badge">${doneInDay}/${dayObj.items.length} &middot; ${statusBadge}</span>
      </div>
      <div class="phase-mini-bar"><div class="phase-mini-fill" style="width:${dayPct}%"></div></div>
    `;
    if (dayObj.prereq) html += `<p class="prereq">${dayObj.prereq}</p>`;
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
        if (cb.checked && nowComplete && idx + 1 < days.length) {
          showToast(`🎉 Day ${dayObj.day} complete! Day ${dayObj.day + 1} unlocked!`);
        } else if (cb.checked) {
          showToast("+10 XP! Built by you 🚀");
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
  renderPhases("tab-roadmap", ROADMAP_2027_PHASES, query);
  renderPhases("tab-interview", INTERVIEW_AND_DEADLINES, query);
  if (unlockedPrivatePhases) {
    renderPhases("tab-private", unlockedPrivatePhases, query);
  } else if (unlockedBuilderData) {
    const privRoot = document.getElementById("tab-private");
    privRoot.innerHTML = "";
    const bar = document.createElement("div");
    bar.className = "subtabs";
    [["deppulse", "DepPulse (10d)"], ["ssrflab", "SSRF-Lab (6d)"], ["portfolio", "Portfolio (6d)"]].forEach(([key, label]) => {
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
    renderGatedDays("builder-list-wrap", unlockedBuilderData[activeBuilderTab], query);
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
